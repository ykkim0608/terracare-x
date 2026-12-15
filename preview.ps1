# Local-only static preview. No installation or build required.
param([int]$Port = 8000)
$types = @{'.html'='text/html; charset=utf-8';'.css'='text/css';'.ttf'='font/ttf';'.js'='text/javascript';'.json'='application/json';'.png'='image/png';'.svg'='image/svg+xml';'.jpg'='image/jpeg';'.jpeg'='image/jpeg';'.webp'='image/webp';'.pptx'='application/vnd.openxmlformats-officedocument.presentationml.presentation';'.pdf'='application/pdf';'.mp4'='video/mp4'}
$server = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback,$Port)
$server.Start()
Write-Host "Preview at http://127.0.0.1:$Port/ - Ctrl+C to stop"
try {
    while ($true) {
        if (!$server.Pending()) { Start-Sleep -Milliseconds 30; continue }
        $client = $server.AcceptTcpClient()
        try {
            $client.ReceiveTimeout = 1500
            $stream = $client.GetStream()
            $reader = [IO.StreamReader]::new($stream)
            $line = $reader.ReadLine()
            if ($line -notmatch '^(?:GET|HEAD) /([^ ?]*)(?:\?[^ ]*)? HTTP/') { continue }
            $file = [Uri]::UnescapeDataString($Matches[1])
            while ($reader.ReadLine()) {}
            if (!$file) { $file = 'index.html' }
            if ($file -notmatch '^(?:[a-z0-9-]+\.html|(?:assets|data|tools)/[\w ./-]+)$' -or $file.Contains('..')) { $file = 'missing' }
            $path = Join-Path $PSScriptRoot $file
            $mime = $types[[IO.Path]::GetExtension($file)]
            $status = '200 OK'
            if (!$mime -or !(Test-Path -LiteralPath $path -PathType Leaf)) {
                $path = Join-Path $PSScriptRoot '404.html'
                $mime = $types['.html']
                $status = '404 Not Found'
            }
            $bytes = [IO.File]::ReadAllBytes($path)
            $head = [Text.Encoding]::ASCII.GetBytes("HTTP/1.1 $status`r`nContent-Type: $mime`r`nContent-Length: $($bytes.Length)`r`nConnection: close`r`n`r`n")
            $stream.Write($head,0,$head.Length)
            if ($line.StartsWith('GET ')) { $stream.Write($bytes,0,$bytes.Length) }
        } catch { Write-Verbose $_ } finally { $client.Close() }
    }
} finally { $server.Stop() }

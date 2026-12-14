# TERRACARE X

A Bethlehem, New York conservation initiative founded by Melissa Cheon. Twelve English pages cover wildlife protection, One Health, community campaigns, welfare education, research, honors, an archive and field journal. Features include a Google My Maps embed, category filters, native sharing and copy link, responsive navigation and an original leaf and paw logo.

## Local preview
Open PowerShell in this folder and run the following command. Stop with Ctrl+C.

    powershell -NoProfile -ExecutionPolicy Bypass -File .\preview.ps1

Open http://127.0.0.1:8000/ in a browser. Alternatively run python -m http.server 8000 --bind 127.0.0.1 with Python 3 installed. Direct file previews cannot reliably fetch JSON.

## Files and updates
Root HTML holds page copy. assets/css controls layout. assets/js/main.js renders the shared shell and collections. Edit assets/js/config.js for URLs and account settings. data contains UTF-8 JSON. Replace assets/images/deer.png with an approved wide banner or update the CSS paths, caption and footer credit. Add approved photos with descriptive alt text. See [content guide](docs/WEBSITE_CONTENT_GUIDE.md) for data fields and privacy checks.

## Deployment
In GitHub Desktop create or add a repository with index.html at its root, commit on main and publish. In GitHub Pages choose Deploy from a branch, main and / (root). See [publishing instructions](docs/GITHUB_PAGES_DEPLOYMENT.md).

## Limits
JavaScript is required for navigation, data, external link configuration and sharing. HTTPS or localhost enables modern clipboard and sharing features. Google controls map access and content. There is no data submission service, automatic petition synchronization or tracking. Wildlife study results, field photography, downloads, social links and the Android concept await verified materials. The preview utility is for local use only and is unnecessary for hosting.

## V1.1 research
Research links to research-biorhythm.html (international human study) and research-animal-biorhythm.html (proposal). Keep original files outside Git. See docs/WEBSITE_CONTENT_GUIDE.md for data/research.json release permissions. The English study overview, aggregate charts and diagrams work without the original files.

'use strict'

const byId=id=>document.getElementById(id)
function notice(text){document.getElementById('message').textContent=text}

async function startManager(){
  const [manifest,journal,species,awards]=await Promise.all(['photos','journal','species','awards'].map(name=>readData(name,'../')))
  if(!Array.isArray(manifest))throw Error('Invalid photo manifest')
  for(const row of journal)albums.journal[2][row.id]=row.title
  for(const row of species)if(!row.example)albums.archive[2][row.id]=row.title
  const license=awards.license
  if(!(license.verified&&license.date&&license.status==='License Issued'))delete albums['animal-welfare'][2].license
  for(const group of Object.keys(albums.awards[2])){
    if(!awards.entries.some(x=>x.group===group&&x.verified===true&&x.title&&x.issuer&&x.date&&x.type))delete albums.awards[2][group]
  }
  const page=byId('page'),activity=byId('activity'),picker=byId('picker'),cards=byId('cards'),drop=byId('drop')
  const params=new URLSearchParams(location.search)
  const pending=new Map()
  const savedPreviews=new Map()
  let snapshot=JSON.stringify(manifest),dirty=false,replacing=null,busy=false
  function changed(){
    dirty=true
    byId('permission').checked=false
    byId('downloads').replaceChildren()
    notice('Unsaved changes · Save or export before leaving.')
  }
  window.onbeforeunload=e=>{if(dirty||busy){e.preventDefault();e.returnValue=true}}
  function lock(value){
    busy=value
    byId('editor').inert=value
  }
  function group(){
    return manifest.filter(p=>p.page===page.value&&p.activity===activity.value).sort((a,b)=>a.order-b.order)
  }
  function configure(id){
    activity.replaceChildren()
    for(const [key,name] of Object.entries(albums[page.value][2]))activity.add(new Option(name,key))
    if(id&&Object.hasOwn(albums[page.value][2],id))activity.value=id
    byId('visit').href='../'+page.value+'.html'
    byId('choose').disabled=!activity.value
    render()
  }
  function pick(record){
    replacing=record
    picker.multiple=!record
    picker.value=''
    picker.click()
  }
  function render(){
    cards.replaceChildren()
    const list=group()
    if(!activity.value)cards.append(element('p','Add a verified credential before attaching an image.'))
    list.forEach((p,i)=>{
      const card=element('article')
      card.className='entry'
      const img=element('img')
      img.src=pending.get(p.path)?.url||savedPreviews.get(p.path)||'../'+p.path
      img.alt=p.alt||'Photo preview'
      const modeLabel=element('label','Image Display Mode')
      const mode=element('select')
      for(const [value,label] of Object.entries(displayModes))mode.add(new Option(label,value))
      mode.value=photoMode(p)
      img.dataset.mode=mode.value
      mode.onchange=()=>{
        p.displayMode=mode.value
        img.dataset.mode=mode.value
        changed()
      }
      modeLabel.append(mode)
      card.append(img,modeLabel)
      for(const [key,label] of Object.entries({title:'Photo title',date:'Activity date',caption:'Caption',alt:'Alternative text (required)',credit:'Photographer / credit'})){
        const field=element('label',label)
        const input=element(key==='caption'?'textarea':'input')
        if(key==='date')input.type='date'
        input.value=p[key]||''
        input.oninput=()=>{p[key]=input.value;changed()}
        field.append(input)
        card.append(field)
      }
      const bar=element('div')
      function button(label,fn,disabled=false){
        const b=element('button',label)
        b.disabled=disabled
        b.onclick=fn
        bar.append(b)
      }
      function reorder(to){
        list.splice(i,1)
        list.splice(to,0,p)
        list.forEach((row,j)=>row.order=j+1)
        changed();render()
      }
      bar.append(element('strong','#'+(i+1)+' '))
      button(p.cover?'✓ Cover':'Set cover',()=>{list.forEach(x=>x.cover=x===p);changed();render()},p.cover)
      button('↑ Earlier',()=>reorder(i-1),i===0)
      button('↓ Later',()=>reorder(i+1),i===list.length-1)
      button('Replace',()=>pick(p))
      button('Remove',()=>{
        if(!confirm('Remove from gallery? The original image file will remain on disk.'))return
        release(p.path)
        manifest.splice(manifest.indexOf(p),1)
        const rest=group()
        if(p.cover&&rest.length)rest[0].cover=true
        rest.forEach((x,j)=>x.order=j+1)
        changed();render()
      })
      card.append(bar);cards.append(card)
    })
  }
  function release(path){
    if(pending.has(path))URL.revokeObjectURL(pending.get(path).url)
    pending.delete(path)
  }
  async function add(files,replace){
    if(busy||!activity.value||!files.length)return
    lock(true)
    try{
      for(const file of files){
        if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('Please choose JPEG, PNG or WebP.')
        const image=await createImageBitmap(file,{imageOrientation:'from-image'})
        const record=replace||{page:page.value,activity:activity.value}
        const displayMode=photoMode(record,file.name)
        const documentCopy=displayMode!=='cover'||documentImage(record,file.name)
        const maxEdge=documentCopy?4096:1800
        const scale=Math.min(1,maxEdge/Math.max(image.width,image.height))
        const canvas=element('canvas')
        canvas.width=Math.max(1,Math.round(image.width*scale))
        canvas.height=Math.max(1,Math.round(image.height*scale))
        const ctx=canvas.getContext('2d')
        ctx.fillStyle='white'
        ctx.fillRect(0,0,canvas.width,canvas.height)
        ctx.drawImage(image,0,0,canvas.width,canvas.height)
        image.close()
        const blob=await new Promise(resolve=>canvas.toBlob(resolve,documentCopy?'image/png':'image/jpeg',.86))
        if(!blob)throw Error('The browser could not encode this photo.')
        const id=crypto.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
        const path='assets/images/'+(activity.value==='hero'?'hero':albums[page.value][1])+'/'+id+(documentCopy?'.png':'.jpg')
        pending.set(path,{blob,url:URL.createObjectURL(blob)})
        if(replace){
          release(replace.path)
          replace.path=path
          delete replace.qrBounds
          replace.displayMode=displayMode
          replace.alt=''
        }else{
          const n=group().length
          manifest.push({id,displayMode,page:page.value,activity:activity.value,path,title:'',date:'',caption:'',alt:'',credit:'',order:n+1,cover:n===0})
        }
        changed()
      }
    }catch(e){notice('Import stopped. '+e.message+' Review the current selection.')}
    finally{lock(false);render()}
  }
  function validate(){
    const invalid=manifest.find(p=>!p.alt?.trim())
    if(invalid){
      page.value=invalid.page;configure(invalid.activity)
      throw Error('Add alternative text for each photo.')
    }
    if(!byId('permission').checked)throw Error('Confirm publication permission and privacy first.')
    if(!dirty)throw Error('There are no changes to save.')
  }
  async function save(){
    try{
      validate()
      lock(true)
      const root=await window.showDirectoryPicker({mode:'readwrite'})
      const json=await verifyFolder(root,snapshot)
      if(!confirm('Save to '+root.name+'? This updates data/photos.json and adds '+pending.size+' new images. Old images stay on disk.'))return
      await saveFiles(root,json,pending,manifest,snapshot)
      snapshot=JSON.stringify(manifest)
      dirty=false
      for(const [path,item] of pending)savedPreviews.set(path,item.url)
      pending.clear()
      render()
      notice('Saved and verified in '+(root.name||'selected directory')+'. Refresh the local website and review GitHub Desktop.')
    }catch(e){notice(e.name==='AbortError'?'Save canceled.':e.message+' Save not confirmed. Check files before retrying or export.')}
    finally{lock(false)}
  }
  function exportFiles(){
    try{
      validate()
      const box=byId('downloads')
      box.replaceChildren(element('p','Download every file below. Ask Codex to copy each image to its displayed path in the project, then replace data/photos.json. Review the changes before committing.'))
      function link(path,url){
        const a=element('a','Download → '+path)
        a.download=path.split('/').pop()
        a.href=url
        box.append(a)
      }
      for(const [path,item] of pending)link(path,item.url)
      link('data/photos.json',URL.createObjectURL(new Blob([serialize(manifest)],{type:'application/json'})))
      notice('Export links ready. No project files have been saved.')
      box.scrollIntoView()
    }catch(e){notice(e.message)}
  }
  for(const [key,[name]] of Object.entries(albums))page.add(new Option(name,key))
  if(Object.hasOwn(albums,params.get('page')))page.value=params.get('page')
  page.onchange=()=>configure()
  activity.onchange=render
  byId('choose').onclick=()=>pick(null)
  picker.onchange=()=>add([...picker.files],replacing)
  drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')}
  drop.ondragleave=()=>drop.classList.remove('over')
  drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');add([...e.dataTransfer.files],null)}
  byId('save').onclick=save
  byId('export').onclick=exportFiles
  byId('save').disabled=!window.showDirectoryPicker
  configure(params.get('activity'))
  byId('editor').hidden=false
  notice(window.showDirectoryPicker?'Local editing · Only save approved public photos.':'Use Export files in this browser, or open in desktop Chrome or Edge for folder access.')
}

function serialize(data){return JSON.stringify(data,null,2)+'\n'}
async function readManifest(handle){
  return JSON.stringify(JSON.parse(await (await handle.getFile()).text()))
}
async function verifyFolder(root,snapshot){
  const index=await (await root.getFileHandle('index.html')).getFile()
  if(!(await index.text()).includes('TERRACARE X'))throw Error('Select the TERRACARE X project root.')
  const assets=await root.getDirectoryHandle('assets')
  await assets.getDirectoryHandle('images')
  await (await assets.getDirectoryHandle('js')).getFileHandle('photos.js')
  const json=await (await root.getDirectoryHandle('data')).getFileHandle('photos.json')
  if(await readManifest(json)!==snapshot)throw Error('Different project or newer gallery data. Reload before editing.')
  return json
}
async function writeFile(handle,content){
  const stream=await handle.createWritable()
  try{await stream.write(content);await stream.close()}
  catch(e){await stream.abort().catch(()=>{});throw e}
}
async function saveFiles(root,json,pending,manifest,snapshot){
  for(const [path,item] of pending){
    let dir=root
    const parts=path.split('/')
    const name=parts.pop()
    for(const part of parts)dir=await dir.getDirectoryHandle(part,{create:true})
    try{
      const existing=await (await dir.getFileHandle(name)).getFile()
      if(item.written&&existing.size===item.blob.size)continue
      throw Error('An image already exists. Replace the selection to generate another name.')
    }catch(e){if(e.name!=='NotFoundError')throw e}
    const file=await dir.getFileHandle(name,{create:true})
    await writeFile(file,item.blob)
    if((await file.getFile()).size!==item.blob.size)throw Error('Incomplete image write.')
    item.written=true
  }
  if(await readManifest(json)!==snapshot)throw Error('The gallery changed during saving.')
  await writeFile(json,serialize(manifest))
  if(await readManifest(json)!==JSON.stringify(manifest))throw Error('Could not verify saved gallery.')
}
if(localPhotos && window.top===window.self)startManager().catch(e=>notice(e.message))

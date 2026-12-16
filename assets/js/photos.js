// Shared activity catalog. The manager reads this same file locally.
const localPhotos=['localhost','127.0.0.1','[::1]'].includes(location.hostname) && /^https?:$/.test(location.protocol)
const albums={
  index:['Home','home',{hero:'Main hero',projects:'Featured projects',research:'Research preview',community:'Community activities'}],
  about:['About','about',{portrait:'Founder portrait',activities:'Animal activities',journey:'Local wildlife action',origin:'Humane Hero Camp',curiosity:'Scientific curiosity',growth:'Looking ahead'}],
  'wildlife-protection':['Wildlife Protection','wildlife',{sightings:'Wildlife sightings',roadside:'Roadside observations',signs:'Existing warning signs',proposal:'Proposed sign locations',field:'Field investigation',
    mapping:'Wildlife Neighbors Map',sketches:'Reflector sketches',prototypes:'Reflector prototypes',
    clubTalk:'School club presentations',siteReview:'Reflector field investigations',candidates:'Candidate sites',
    installations:'Approved installations',engagement:'Reflector community engagement',
    screens:'App screenshots',development:'App development',testing:'Prototype testing',
    promotion:'App promotional materials',qr:'App QR distribution materials',appOutreach:'App distribution and outreach',
    outreach:'Community advocacy'}],
  campaigns:['Campaigns','campaigns',{petition:'Tethering petition photos',petitionPosters:'Petition posters',petitionMaterials:'Petition promotional materials',petitionOutreach:'Petition outreach',materials:'Educational resource development',schoolClub:'School club activities',educationOutreach:'Emergency education outreach',printing:'Printing and preparation',cardActivity:'Card activities',guideActivity:'Guide activities',distribution:'Distribution',posters:'Campaign posters',community:'Community engagement'}],
  archive:['Silent Species Archive','wildlife',{wildlife:'Wildlife photography',habitats:'Habitat photography'}],
  'animal-welfare':['Animal Welfare','volunteering',{shelter:'Mohawk Hudson Humane Society',camp:'Humane Hero Camp',intensive:'Veterinary Intensive',fourh:'4-H Veterinary Science',birding:'NYSYBC',rivers:'Five Rivers',club:'Animal Advocacy',rehab:'Wildlife rehabilitation study',training:'Rehabilitation training',license:'Issued license · redacted'}],
  research:['Research','research',{human:'Human research cover',animal:'Animal welfare perspective',habitat:'Wildlife Neighbors Mapping'}],
  'research-biorhythm':['BioRhythm','research',{prototype:'Raspberry Pi prototype',equipment:'Sensors',setup:'Research setup',process:'Experiment process',presentation:'Presentation',activities:'Research activities'}],
  awards:['Honors & Credentials','awards',{awards:'Research & conservation awards',licenses:'Licenses & certifications',recognitions:'Relevant recognitions'}],
  journal:['Field Journal','journal',{}],
  'get-involved':['Get Involved','community',{resources:'Educational resources',community:'Community activities'}]
}
async function readData(name,prefix=''){
  const res=await fetch(prefix+'data/'+name+'.json',{cache:'no-store'})
  if(!res.ok)throw Error('Cannot load '+name)
  return res.json()
}
function photoText(p){
  return [p.title,p.caption,p.date,p.credit].filter(Boolean).join(' · ')
}
function element(tag,text){
  const el=document.createElement(tag)
  if(text)el.textContent=text
  return el
}
const photoPage=location.pathname.split('/').pop().replace('.html','')||'index'
if(Object.hasOwn(albums,photoPage))initPhotos()
async function initPhotos(){
  function control(activity,label){
    const a=element('a',label)
    a.href='tools/photo-manager.html?page='+photoPage+'&activity='+encodeURIComponent(activity)
    a.className='photo-control'
    return a
  }
  if(localPhotos&&photoPage==='index')document.querySelector('.hero').after(control('hero','Choose Photos · Home hero'))
  if(localPhotos)document.querySelector('footer').firstElementChild.append(control('','Local Photo Manager'))
  let records,license
  try{
    records=await readData('photos')
    if(photoPage==='animal-welfare')license=(await readData('awards')).license
  }catch{return}
  const dialog=element('dialog')
  dialog.className='lightbox'
  dialog.setAttribute('aria-label','Photo viewer')
  const full=element('img'),caption=element('p')
  let group=[],pos=0
  function move(delta){
    pos=(pos+delta+group.length)%group.length
    const p=group[pos]
    full.src=p.path
    full.alt=p.alt
    caption.textContent=(pos+1)+' / '+group.length+'   '+photoText(p)
  }
  for(const [name,fn] of [['Close',()=>dialog.close()],['← Previous',()=>move(-1)],['Next →',()=>move(1)]]){
    const b=element('button',name)
    b.onclick=fn
    dialog.append(b)
  }
  dialog.append(full,caption)
  dialog.onkeydown=e=>{
    if(e.key==='ArrowLeft')move(-1)
    if(e.key==='ArrowRight')move(1)
  }
  document.body.append(dialog)
  function mount(){
    for(const slot of document.querySelectorAll('[data-gallery]:not([data-ready])')){
      slot.dataset.ready='yes'
      const id=slot.dataset.gallery
      const page=slot.dataset.source||photoPage
      if(page==='archive'&&slot.parentElement.querySelector('small')?.textContent.includes('Suggested subject'))continue
      if(slot.dataset.eligible==='false'||(license&&id==='license'&&!(license.verified&&license.date&&license.status==='License Issued')))continue
      const list=records.filter(p=>p.page===page&&p.activity===id).sort((a,b)=>Number(b.cover)-Number(a.cover)||a.order-b.order)
      if(list.length){
        if(id==='portrait')slot.parentElement.classList.add('with-portrait')
        slot.replaceChildren()
        const grid=element('div')
        grid.className='album'
        list.forEach((p,i)=>{
          const figure=element('figure'),b=element('button'),img=element('img')
          img.src=p.path
          img.alt=p.alt
          img.loading=id==='hero'?'eager':'lazy'
          b.setAttribute('aria-label','Enlarge '+p.alt)
          b.append(img)
          b.onclick=()=>{group=list;pos=i;move(0);dialog.showModal()}
          figure.append(b)
          if(photoText(p))figure.append(element('figcaption',photoText(p)))
          grid.append(figure)
        })
        slot.append(grid)
        if(id==='hero')slot.closest('.hero').classList.add('real-hero')
      }
      if(localPhotos&&!slot.dataset.source&&id!=='hero'&&!slot.closest('#advocacy')){
        slot.append(control(id,'Choose Photos · '+(albums[page][2][id]||slot.previousElementSibling?.textContent||id)))
      }
    }
  }
  mount()
  new MutationObserver(mount).observe(document.querySelector('main'),{childList:true,subtree:true})
}

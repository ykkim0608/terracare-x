// Only approved, public assets belong in the repository.
if (location.pathname.includes('/research-')) {
  document.querySelectorAll('a[href="research.html"]').forEach(a=>{
    if(a.closest('nav, footer')) a.setAttribute('aria-current','location')
  })
}
async function researchMaterials(){
  const response = await fetch('data/research.json')
  if(!response.ok) return
  const {release, contributions} = await response.json()
  if(release.prototype === true){
    const image = new Image()
    image.alt = 'Raspberry Pi 4 connected to three sensors on breadboards'
    image.onload = ()=>{
      document.querySelectorAll('[data-prototype]').forEach(slot=>{
        const figure = document.createElement('figure')
        const caption = document.createElement('figcaption')
        caption.textContent = 'BioRhythm collaborative research team — actual hardware prototype.'
        figure.append(image.cloneNode(), caption)
        slot.replaceChildren(figure)
      })
    }
    image.src = 'assets/images/research/biorhythm-prototype.jpg'
  }
  if(typeof contributions==='string' && contributions.trim() && document.querySelector('.study #results')){
    const section=document.createElement('section')
    section.innerHTML='<h2>My Research Contributions</h2>'
    section.append(contributions)
    document.querySelector('.study .content section').append(section)
  }
  const files={
    paper:['biorhythm-research-paper.pdf','Read Research Paper','Download PDF'],
    presentation:['biorhythm-ksef-2027-presentation.pptx','View Research Presentation','Download Presentation']
  }
  for(const slot of document.querySelectorAll('[data-file]')){
    const key=slot.dataset.file
    if(release[key]!==true) continue
    const [file,view,download]=files[key]
    const url='assets/documents/research/'+file
    const check=await fetch(url,{method:'HEAD',cache:'no-store'})
    if(!check.ok || check.headers.get('Content-Type')?.includes('text/html')) continue
    slot.replaceChildren()
    for(const label of [view, download]){
      const link=document.createElement('a')
      link.href=url
      link.className='btn'
      link.textContent=label
      if(label===download) link.download=file
      else {link.target='_blank';link.rel='noopener noreferrer'}
      slot.append(link)
    }
  }
}
researchMaterials().catch(()=>console.warn('Research materials remain unavailable.'))

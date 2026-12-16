// Only reviewed public files belong in the repository, regardless of flags.
async function resourceLinks(){
  const config=await readData('resources')
  for(const slot of document.querySelectorAll('[data-resource]')){
    const key=slot.dataset.resource
    const entry=config[key]
    if(entry?.publicationApproved!==true || entry.safetyReviewed!==true)continue
    const path='assets/documents/wildlife/'+key
    const label=key==='card'?'Card':'Guide'
    const pdf=path+'.pdf'
    const response=await fetch(pdf,{method:'HEAD',cache:'no-store'})
    if(!response.ok || !response.headers.get('content-type')?.includes('application/pdf'))continue
    const view=element('a','View '+label+' ↗')
    view.href=pdf
    view.target='_blank'
    view.rel='noopener noreferrer'
    const download=element('a','Download PDF')
    download.href=pdf
    download.download='wildlife-'+key+'.pdf'
    slot.replaceChildren(view,' · ',download)
    if(entry.previewApproved===true){
      const img=new Image()
      img.alt='Wildlife Emergency '+(key==='card'?'Awareness Card':'Response Guide cover')
      img.onload=()=>view.prepend(img)
      img.src=path+'.png'
    }
  }
}
resourceLinks().catch(()=>console.warn('Wildlife resources remain unavailable.'))

const $ = selector => document.querySelector(selector)
const pages = {
  index:'Home', about:'About', 'wildlife-protection':'Wildlife Protection',
  campaigns:'Campaigns', archive:'Silent Species Archive', 'animal-welfare':'Animal Welfare',
  research:'Research', awards:'Honors & Credentials', journal:'Field Journal','get-involved':'Get Involved'
}
const current = location.pathname.split('/').pop() || 'index.html'
const links = Object.entries(pages).map(([path,name]) =>
  `<a href="${path}.html" ${current===path+'.html'?'aria-current="page"':''}>${name}</a>`)
const logo = `<a class="brand" href="index.html"><img src="assets/icons/logo.svg" width="46" height="46" alt="">${site.name.replace(/ X$/, ' <b>X</b>')}</a>`
$('header').innerHTML = `<a class="skip" href="#main">Skip to content</a>${logo}
<button id="menu" aria-expanded="false" aria-controls="nav">☰ Menu</button>
<nav id="nav">${links.slice(0,4).join('')}<details><summary>Explore</summary><div>${links.slice(4,8).join('')}</div></details>${links.slice(8).join('')}</nav>`
$('footer').innerHTML = `<div>${logo}<p>Student-led conservation in Bethlehem, NY<br>Founded by ${site.founder}</p>
<em>Wildlife illustrations generated with AI</em></div><div>${links.slice(0,5).join('')}</div><div>${links.slice(5).join('')}
${['instagram','youtube'].filter(k=>site[k]).map(k=>'<a data-link="'+k+'">'+(k==='instagram'?'Instagram ↗':'YouTube ↗')+'</a>').join('')}</div>`
if ($('[data-founder]')) $('[data-founder]').textContent=site.founder
const menu=$('#menu'), nav=$('#nav'), more=$('nav details')
function toggle(open){
  menu.setAttribute('aria-expanded',open)
  nav.classList.toggle('open',open)
  if(!open) more.open=false
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{
  if(!more.contains(e.target)) more.open=false
  if(!e.target.closest('header')) toggle(false)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(more.open){ more.open=false; $('nav summary').focus() }
    else if(nav.classList.contains('open')){toggle(false);menu.focus()}
  }
})
if($('#report') && site.form) $('#report').innerHTML='<a class="btn" data-link="form">Open observation form ↗</a>'
document.querySelectorAll('[data-link]').forEach(el=>{
  const url=site[el.dataset.link] || el.dataset.link
  if(el.tagName==='IFRAME') el.src=url
  else {el.href=url; el.target='_blank'; el.rel='noopener noreferrer'}
})
if($('#share')){
  const url=new URL('index.html',location.href).href
  const message=text=>$('#status').textContent=text
  $('#copy').onclick=async()=>{
    try{await navigator.clipboard.writeText(url);message('Link copied.')}
    catch{message('Copy this link: '+url)}
  }
  $('#share').onclick=async()=>{
    if(!navigator.share){
      $('#status').innerHTML='<a href="mailto:?subject=TERRACARE%20X&body='+encodeURIComponent(url)+'">Share by email</a>'
      return
    }
    try{await navigator.share({title:site.name,url})}
    catch(e){if(e.name!=='AbortError') message('Share this link: '+url)}
  }
}

// Records are maintained locally. Escape text before adding markup.
const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
async function load(id,file,render){
  const box=$('#'+id)
  if(!box)return
  try{
    const res=await fetch('data/'+file+'.json')
    if(!res.ok)throw Error()
    render(box,await res.json())
  }catch{box.textContent='Records temporarily unavailable. Please try again using the hosted site.'}
}
const verifiedCount=n=>Number.isSafeInteger(n)&&n>=0
load('impact','impact',(box,data)=>{
  const counts=Object.entries(data).filter(([,n])=>verifiedCount(n))
  if(!counts.length)return
  box.hidden=false
  box.className='grid'
  box.innerHTML=counts.map(([label,n])=>`<article><b>${esc(label)}</b><br>${esc(n)}</article>`).join('')
})
load('signs','observations',(box,data)=>{
  const signs=data.filter(x=>x.type==='sign')
  if(signs.length) box.innerHTML=signs.map(s=>`<article><h3>${esc(s.location)}</h3>${[s.date,s.signType,s.condition].map(esc).join(' · ')}</article>`).join('')
})
load('petition-count','campaigns',(box,{reach})=>{
  if(reach?.verifiedOn && verifiedCount(reach.verifiedSignatures)){
    box.textContent=reach.verifiedSignatures.toLocaleString('en-US')+' Petition Signatures ↗'
  }
})
load('campaign','campaigns',(box,{status,reach})=>{
  document.getElementById('petition-status').textContent=status
  if(!reach?.verifiedOn)return
  const date=new Date(reach.verifiedOn+'T00:00:00Z')
  if(!Number.isFinite(date.getTime()))return
  const metrics=[[reach.verifiedSignatures,'Verified Signatures'],[reach.views,'Petition Views'],[reach.shares,'Shares']]
    .filter(([n])=>verifiedCount(n))
    .map(([n,label])=>'<div><strong>'+n.toLocaleString('en-US')+'</strong>'+label+'</div>')
  if(!metrics.length)return
  box.innerHTML=metrics.join('')
})
const credentialGroups={awards:'Research & Conservation Awards',licenses:'Licenses & Certifications',recognitions:'Relevant Recognitions'}
for(const target of ['license','awards'])load(target,'awards',(box,{license,entries})=>{
  const issued=license.status==='License Issued' && license.verified===true && !!license.date
  if(target==='license'){
    box.textContent='Status · '+(license.status==='License Issued'&&!issued?'Pending verification':license.status)
    const completed={'Exam Passed':2,'Interview Completed':3,'Application Submitted':4}[license.status] || (issued?5:0)
    box.nextElementSibling.querySelectorAll('li').forEach((li,i)=>{if(i<completed)li.prepend('✓ ')})
    return
  }
  if(issued)entries.push({...license,group:'licenses',title:'New York State Wildlife Rehabilitator License',issuer:'NYSDEC',type:'License',description:'Wildlife rehabilitation license issued by New York State.'})
  box.innerHTML=Object.entries(credentialGroups).map(([group,title])=>{
    const records=entries.filter(x=>x.group===group&&x.verified===true&&x.title&&x.issuer&&x.date&&x.type)
    return '<h2>'+title+'</h2>'+(records.map(x=>`<article><small>${esc(x.date)} · ${esc(x.type)}</small><h3>${esc(x.title)}</h3><b>${esc(x.issuer)}</b><p>${esc(x.description)}</p>${x.url?.startsWith('https://')?'<a target="_blank" rel="noopener noreferrer" href="'+esc(x.url)+'">Official reference ↗</a>':''}</article>`).join('')||'<p>No verified entries yet.</p>')+'<div data-gallery="'+group+'" data-eligible="'+!!records.length+'"></div>'+ (group==='licenses'&&issued?'<div data-gallery="license" data-source="animal-welfare"></div>':'')
  }).join('')
})
for(const id of ['species','journal'])load(id,id,(box,data)=>{
  const archive=id==='species'
  const categories=archive?['Birds','Mammals','Other Wildlife','Habitats']:[...new Set(data.map(x=>x.category))]
  box.className=archive?'grid gallery':'timeline'
  function display(category){
    document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===category))
    box.innerHTML=data.filter(x=>category==='All'||x.category===category).map(x=>{
      const fields=archive?{habitat:'Habitat',behavior:'Behavior',weather:'Weather',threats:'Potential threats',notes:'Field notes'}:{observed:'What I Observed',learned:'What I Learned',questions:'Questions for Further Exploration'}
      const notes=Object.entries(fields).map(([key,label])=>`<p><b>${label}</b><br>${esc(x[key]||'Awaiting Melissa’s notes')}</p>`).join('')
      return `<article>      <small>${x.example?'Suggested subject · Example':esc(x.date||'Date pending')+' · '+esc(x.category)}</small>
      <h3>${esc(x.title)}</h3><i>${esc(x.scientific||x.location)}</i><div data-gallery="${esc(x.id)}"></div>
      <p>${esc(archive?x.location:x.description)}</p>
      ${x.example?'':`<details><summary>Field notes</summary>${notes}
      ${(x.videos||[]).map(v=>'<video controls preload="none" src="'+esc(v)+'"></video>').join('')}</details>`}</article>`
    }).join('')||'<p>No records in this category yet.</p>'
  }
  for(const c of ['All',...categories]){
    const b=document.createElement('button')
    b.textContent=c
    b.onclick=()=>display(c)
    $('#filters').append(b)
  }
  display('All')
})
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}
  }))
  document.querySelectorAll('section').forEach(s=>observer.observe(s))
}

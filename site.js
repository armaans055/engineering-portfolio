const home=document.querySelector('main')
const pages=[...document.querySelectorAll('article')]
const dialog=document.querySelector('dialog')
function showPage(){
 const page=pages.find(p=>'#'+p.id===location.hash)
 if(dialog.open)dialog.close()
 home.hidden=!!page
 pages.forEach(p=>p.hidden=p!==page)
 document.title=(page?page.querySelector('h1').textContent+' / ':'')+'Armaan Sandhu'
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',showPage)
document.querySelectorAll('figure a').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault()
 const image=a.querySelector('img')
 const full=dialog.querySelector('img')
 full.src=image.src
 full.alt=image.alt
 dialog.showModal()
}))
dialog.addEventListener('click',()=>dialog.close())
showPage()
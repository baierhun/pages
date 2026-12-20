const slides=document.querySelectorAll('article');
const [back,next]=document.querySelectorAll('button');
let index=0;
function show(i){
  index=Math.min(slides.length-1,Math.max(i,0));
  slides.forEach((el,j)=>el.hidden=j!==index);
  document.querySelector('output').textContent=(index+1)+' / '+slides.length;
  back.disabled=index===0;
  next.disabled=index===slides.length-1;
}
back.onclick=()=>show(index-1);
next.onclick=()=>show(index+1);
document.onkeydown=e=>{
  if(e.key==='ArrowRight')show(index+1);
  if(e.key==='ArrowLeft')show(index-1);
};
show(0);

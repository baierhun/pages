const $ = s => document.querySelector(s);
function add(parent,tag,label='',style=''){
  const el=document.createElement(tag);
  el.textContent=label;
  el.className=style;
  parent.append(el);
  return el;
}
function theme(el,[,,ink,wash]){
  el.style.setProperty('--ink',ink);
  el.style.setProperty('--wash',wash);
}
if($('#grid')){
  for(const course of courses){
    const [title,folder,,,symbol]=course;
    const card=add($('#grid'),'a','','card');
    card.href=folder+'/index.html';
    theme(card,course);
    add(card,'b',symbol);
    add(add(card,'span',title),'i','↗');
  }
}else{
  const course=courses.find(c=>location.pathname.split('/').at(-2)===c[1]);
  
  $('h1').textContent=course[0];
  const local=location.protocol==='file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
  let timer;
  function notice(message){
    $('#status').textContent=message;
    clearTimeout(timer);
    timer=setTimeout(()=>$('#status').textContent='',3500);
  }
  async function copy(url,embed){
    if(local){notice('Open the published course page to copy its public URL.');return}
    const frame=document.createElement('iframe');
    frame.src=url.href;
    frame.title=url.textContent;
    frame.width='100%';
    frame.height='850';
    const value=embed?frame.outerHTML:url.href;
    try{await navigator.clipboard.writeText(value);notice(embed?'Canvas iframe copied':'Link copied')}
    catch{prompt('Copy this text',value)}
  }
  let expanded=true;
  function render(){
    const q=$('input').value.toLowerCase().trim();
    $('#units').replaceChildren();
    for(const [unit,items] of Object.entries(units)){
      const rows=items.filter(([name])=>(unit+' '+name).toLowerCase().includes(q));
      if(!rows.length)continue;
      const group=add($('#units'),'details');
      group.open=expanded;
      add(add(group,'summary',unit),'small',rows.length+(rows.length===1?' item':' items'));
      for(const [name,path,type] of rows){
        const row=add(group,'div','','row');
        if(type==='missing'){add(row,'span',name+' · File missing');continue}
        add(row,'small',type||name.match(/slides|project|activity|syllabus|rubric|practice|assignment|notes/i)?.[0]||'Resource');
        const a=add(row,'a',name);
        a.href=path;
        add(row,'button','Copy link').onclick=()=>copy(a,false);
        add(row,'button','Canvas embed').onclick=()=>copy(a,true);
      }
    }
    if(!$('#units').children.length)add($('#units'),'p','No matching resources.');
    $('#toggle').textContent=expanded?'Collapse all':'Expand all';
  }
  $('input').oninput=()=>{expanded=true;render()};
  $('#toggle').onclick=()=>{expanded=!expanded;render()};
  render();
}

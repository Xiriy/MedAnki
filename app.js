const el = id => document.getElementById(id);
const sample = [
  'Anatomy: Study of body structure',
  'Physiology: Study of body function',
  'Histology: Study of tissues',
  'Cytology: Study of cells'
].join('\n');
let cards = [], edited = false, original = '', report = '';
function resize(box) {
  box.style.height = 'auto';
  box.style.height = box.scrollHeight + 2 + 'px';
}
function update() {
  const n = el('source').value.trim().split(/\s+/).filter(Boolean).length;
  el('count').textContent = n + (n===1?' word':' words');
  el('total').textContent = cards.length;
  el('status').textContent = el('source').value !== original ?
    'Notes changed. Generate again to update the preview.' : report;
  el('download').disabled = el('study').disabled = !cards.length;
}
function draw() {
  const list = el('list');
  list.replaceChildren();
  if (!cards.length) list.textContent = 'Generate cards from your notes or add a card manually.';
  cards.forEach((card,i)=>{
    const row = el('card').content.firstElementChild.cloneNode(true);
    row.querySelector('.number').textContent = i+1;
    const remove = row.querySelector('button');
    remove.setAttribute('aria-label','Remove card '+(i+1));
    remove.onclick = ()=>{ cards.splice(i,1); edited=true; draw(); };
    list.append(row);
    row.querySelectorAll('textarea').forEach((box,j)=>{
      const key = j?'back':'front';
      box.value=card[key];
      box.setAttribute('aria-label',key+' '+(i+1));
      box.oninput=()=>{card[key]=box.value; edited=true; resize(box);};
      resize(box);
    });
  });
  update();
}
function generate(text) {
  if (edited && !confirm('Replace your edited cards with a new preview?')) return;
  const result = parseNotes(text);
  original=el('source').value=text;
  cards=result.cards;
  report=[
    result.skipped.length ? 'Check skipped lines '+result.skipped.join(', ')+'.' : '',
    result.duplicates ? 'Repeated cards omitted: '+result.duplicates+'.' : ''
  ].filter(Boolean).join(' ');
  edited=false;
  draw();
  el('list').scrollTop=0;
}
el('source').oninput=update;
el('generate').onclick=()=>generate(el('source').value);
el('sample').onclick=()=>{
  if (!el('source').value || el('source').value===sample || confirm('Replace your notes with the example?')) generate(sample);
};
el('clear').onclick=()=>{
  if (el('source').value!==sample && el('source').value && !confirm('Clear notes and preview?')) return;
  generate('');
  el('source').focus();
};
el('file').onchange=async e=>{
  const file=e.target.files[0];
  e.target.value='';
  if (!file) return;
  if (!/\.(txt|md)$/i.test(file.name) || file.size>500000) return alert('Choose a .txt or .md file up to 500 KB.');
  try {
    const text=await file.text();
    if (!el('source').value || el('source').value===sample || confirm('Replace the current notes?')) generate(text);
  } catch {alert('Could not read this file. Try pasting its text.');}
};
el('add').onclick=()=>{
  cards.push({front:'',back:''}); edited=true; draw();
  el('list').lastElementChild.querySelector('textarea').focus();
};
function valid() {
  const bad = [...el('list').querySelectorAll('textarea')].find(b=>!b.value.trim());
  if (bad) {alert('Fill in both sides or remove the incomplete card.');bad.focus();return false;}
  return el('source').value===original || confirm('The notes changed. Continue with the current preview?');
}
el('download').onclick=()=>{
  if (!valid()) return;
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([ankiText(cards)],{type:'text/plain;charset=utf-8'}));
  link.download='MedAnki.txt';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
};
function openModal(study) {
  el('instructions').hidden=study;
  el('session').hidden=!study;
  el('modal').showModal();
}
el('help').onclick=el('formats').onclick=()=>openModal(false);
let index, back;
function show(i, reverse=false) {
  index=i; back=reverse;
  el('position').textContent='CARD '+(i+1)+' OF '+cards.length;
  el('face').textContent=back?'Back':'Front';
  el('question').textContent=cards[i][back?'back':'front'];
  el('prev').disabled=!i;
  el('next').textContent=i===cards.length-1?'Finish ✓':'Next →';
}
el('study').onclick=()=>{if(valid()){show(0);openModal(true);}};
el('flip').onclick=()=>show(index,!back);
el('prev').onclick=()=>show(index-1);
el('next').onclick=()=>index===cards.length-1?el('modal').close():show(index+1);
window.onresize=()=>document.querySelectorAll('article textarea').forEach(resize);
generate(sample);

'use strict';
const $=s=>document.querySelector(s);
function norm(t){return (t||'').toString().replace(/[ً-ٰٟـ]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').toLowerCase().replace(/[^a-z0-9ء-ي]+/g,' ').trim();}
let cat='الكل';
const cats=['الكل',...new Set(CONDITIONS.map(c=>c.cat))];
function renderChips(){
  $('#chips').innerHTML=cats.map(c=>`<button class="chip${c===cat?' on':''}" data-cat="${c}">${c}</button>`).join('');
  document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;renderChips();renderGrid();});
}
function matches(c,q){
  if(cat!=='الكل'&&c.cat!==cat)return false;
  if(!q)return true;
  const hay=norm(c.title+' '+c.cat+' '+(c.syn||'')+' '+c.what);
  return q.split(' ').every(w=>hay.includes(w));
}
function renderGrid(){
  const q=norm($('#q').value);
  const list=CONDITIONS.filter(c=>matches(c,q));
  $('#count').textContent=list.length+' حالة'+(cat!=='الكل'?' في قسم '+cat:'');
  $('#empty').classList.toggle('hidden',list.length>0);
  $('#grid').innerHTML=list.map(c=>`<button class="card" data-id="${c.id}"><div class="ic">${c.icon}</div><div class="t">${c.title}</div><div class="c">${c.cat}</div><div class="s">${c.short}</div></button>`).join('');
  document.querySelectorAll('.card').forEach(b=>b.onclick=()=>openDetail(b.dataset.id));
}
function li(arr){return arr.map(x=>`<li>${x}</li>`).join('');}
function openDetail(id){
  const c=CONDITIONS.find(x=>x.id===id); if(!c)return;
  $('#home').classList.add('hidden');
  const d=$('#detail'); d.classList.remove('hidden');
  d.innerHTML=`
    <button class="back" id="back">→ رجوع</button>
    <h2>${c.icon} ${c.title}</h2>
    <div class="cat">${c.cat}</div>
    <div class="sec"><h3>شو هي باختصار؟</h3><p style="margin:0">${c.what}</p></div>
    <div class="sec do"><h3>✅ شو تعمل بالبيت</h3><ol>${li(c.do)}</ol></div>
    <div class="sec avoid"><h3>🚫 شو تتجنب</h3><ul>${li(c.avoid)}</ul></div>
    <div class="sec meds"><h3>💊 أدوية شائعة بلا وصفة</h3><p style="margin:0">${c.meds}</p></div>
    <div class="sec danger"><h3>🚨 راجع طبيباً أو طوارئ فوراً إذا…</h3><ul>${li(c.danger)}</ul></div>
    <button class="back" id="back2">→ رجوع لكل الحالات</button>`;
  const go=()=>{d.classList.add('hidden');$('#home').classList.remove('hidden');window.scrollTo(0,0);};
  $('#back').onclick=go; $('#back2').onclick=go;
  window.scrollTo(0,0);
}
$('#q').addEventListener('input',renderGrid);
renderChips(); renderGrid();
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{});}

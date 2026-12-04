const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('nav');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label','Open navigation')}});
addEventListener('scroll',()=>document.querySelector('header').classList.toggle('scrolled',scrollY>10),{passive:true});
const filters=[...document.querySelectorAll('[data-filter]')];
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(f=>{f.classList.toggle('active',f===b);f.setAttribute('aria-pressed',String(f===b))});document.querySelectorAll('[data-category]').forEach(row=>row.hidden=b.dataset.filter!=='all'&&row.dataset.category!==b.dataset.filter)}));
const checks=[...document.querySelectorAll('[data-check]')],key='radiance-visit-checklist';
function updateChecklist(){const progress=document.querySelector('.check-progress');if(progress)progress.textContent=checks.filter(c=>c.checked).length+' of '+checks.length+' ready'}
try{const saved=JSON.parse(localStorage.getItem(key)||'[]');checks.forEach(c=>c.checked=Array.isArray(saved)&&saved.includes(c.dataset.check))}catch{}
checks.forEach(c=>c.addEventListener('change',()=>{try{localStorage.setItem(key,JSON.stringify(checks.filter(c=>c.checked).map(c=>c.dataset.check)))}catch{}updateChecklist()}));
document.querySelector('.reset-checklist')?.addEventListener('click',()=>{checks.forEach(c=>c.checked=false);try{localStorage.removeItem(key)}catch{}updateChecklist()});updateChecklist();

document.addEventListener('DOMContentLoaded',()=>{
 const steps=[...document.querySelectorAll('.step')],progress=document.getElementById('progress'),counter=document.getElementById('counter');let current=0;
 function show(n){current=Math.max(0,Math.min(steps.length-1,n));steps.forEach((s,i)=>s.classList.toggle('active',i===current));progress.style.width=((current+1)/steps.length*100)+'%';counter.innerHTML=String(current+1).padStart(2,'0')+' <i>/ 10</i>';window.scrollTo({top:0,behavior:'smooth'});}
 document.querySelectorAll('.next').forEach(b=>b.addEventListener('click',()=>{if(b.id==='restart'){show(0)}else show(current+1)}));
 document.querySelectorAll('.thought').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.thought').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');document.getElementById('thought-result').textContent=b.dataset.thought;}));
 document.querySelectorAll('.gift').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.gift').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');document.getElementById('gift-result').textContent=b.dataset.gift;}));
 const open=document.getElementById('open-letter');open.addEventListener('click',()=>{document.getElementById('envelope').classList.add('open');const letter=document.getElementById('letter');letter.classList.add('show');open.textContent='Letter opened ♡';open.disabled=true;letter.scrollIntoView({behavior:'smooth',block:'center'});});
 // Keep navigation intentionally linear: each screen is revealed only after the previous one.
 show(0);
});
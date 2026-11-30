const header=document.querySelector('.global-header');
const menu=document.querySelector('.menu');
const nav=document.querySelector('#nav');
addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>20),{passive:true});
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.addEventListener('click',e=>{if(e.target.matches('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduced||!('IntersectionObserver'in window)){document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'))}else{const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}
document.querySelector('#make-note').addEventListener('click',async()=>{const note='人生の祝賀会について相談したいこと\n\n・会いたい人\n・過ごしたい場所\n・伝えたいこと\n・人数や費用について';const status=document.querySelector('#status');try{await navigator.clipboard.writeText(note);status.textContent='相談用のメモをコピーしました。'}catch{status.textContent='相談メモ：会いたい人／場所／伝えたいこと／人数や費用'}});

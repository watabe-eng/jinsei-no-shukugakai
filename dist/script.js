const header=document.querySelector('.global-header');
const menu=document.querySelector('.menu');
const nav=document.querySelector('#nav');
addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>20),{passive:true});
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.addEventListener('click',e=>{if(e.target.matches('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced&&window.Lenis){window.siteSmoothScroll=new Lenis({autoRaf:true,anchors:{offset:-80}});document.documentElement.dataset.smoothScroll='lenis'}else{document.documentElement.dataset.smoothScroll=reduced?'reduced':'native'}
if(reduced||!('IntersectionObserver'in window)){document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'))}else{const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}
document.querySelector('#consult-start').addEventListener('click',()=>{document.querySelector('#status').textContent='申込フォームは現在準備中です。公開までしばらくお待ちください。'});

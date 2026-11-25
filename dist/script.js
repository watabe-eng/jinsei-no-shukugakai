const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#global-nav');

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.querySelector('.visually-hidden').textContent = open ? 'メニューを開く' : 'メニューを閉じる';
  nav.classList.toggle('is-open', !open);
});

nav.addEventListener('click', event => {
  if (event.target.matches('a')) {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.querySelector('.visually-hidden').textContent = 'メニューを開く';
  }
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion || !('IntersectionObserver' in window)) {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

const copyButton = document.querySelector('#copy-note');
const status = document.querySelector('#contact-status');
copyButton.addEventListener('click', async () => {
  const selected = [...document.querySelectorAll('.consultation-card input:checked')].map(input => `・${input.value}`);
  if (!selected.length) {
    status.textContent = '相談したいことを一つ以上選んでください。';
    return;
  }
  const note = `生前葬について相談したいこと\n\n${selected.join('\n')}`;
  try {
    await navigator.clipboard.writeText(note);
    status.textContent = '相談用のメモをコピーしました。';
    copyButton.textContent = 'コピーしました';
  } catch {
    status.textContent = note.replaceAll('\n', '　');
  }
});

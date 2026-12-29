const toggle = document.querySelector('#toggle');
const menu = document.querySelector('#menu');
const mobile = matchMedia('(max-width: 760px)');

// CSS runs the first pass, even when JavaScript is unavailable.
const hero = document.querySelector('.hero');
const replay = hero.querySelector('.replay');
replay.hidden = false;
replay.addEventListener('click', () => {
  hero.classList.remove('designing');
  void hero.offsetWidth; // Commit the resting state before restarting the sequence.
  hero.classList.add('designing');
});

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.hidden = mobile.matches && !open;
}

function resetMenu() {
  toggle.hidden = !mobile.matches;
  setMenu(false);
}

resetMenu();
mobile.addEventListener('change', resetMenu);
toggle.addEventListener('click', () => setMenu(menu.hidden));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});

for (const preview of document.querySelectorAll('.preview')) {
  const controls = preview.querySelector('.switch');
  if (!controls) continue;
  const buttons = controls.querySelectorAll('button');
  const images = preview.querySelectorAll('img');
  controls.hidden = false;
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      buttons.forEach((item, i) => {
        item.setAttribute('aria-pressed', String(index === i));
        if (i === index) images[i].loading = 'eager';
        images[i].hidden = index !== i;
      });
    });
  });
}

// One reveal per element. All content is readable without motion or JavaScript.
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
if (motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      target.classList.add('drawing');
      target.addEventListener('animationend', event => {
        if (event.target === target && !event.pseudoElement) target.classList.remove('drawing');
      });
    }
  }, {rootMargin: '0px 0px -5% 0px'});
  document.querySelectorAll('.strip, h2, .preview, article h3, .flow, .dark li, .about img, .about p, details, .contact, .foot')
    .forEach(element => observer.observe(element));
}

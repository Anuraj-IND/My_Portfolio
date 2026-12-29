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

// Keep links to the original technical sections working.
if (['#education', '#skills', '#experience'].includes(location.hash)) {
  location.replace('engineering.html' + location.hash);
}

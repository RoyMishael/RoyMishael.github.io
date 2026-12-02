// The Work link in the masthead glides down to the work index on a click or tap. A click from the keyboard, Enter on
// the link, has detail 0 and keeps the browser's instant jump, and with reduced motion base.css never turns the glide
// on. The class comes off when the scroll ends, so every other jump, the skip link's included, stays instant.
const root = document.documentElement;
const link = document.querySelector('.top a[href="#work"]');

const settle = () => root.classList.remove('is-gliding');

link?.addEventListener('click', (event) => {
  if (event.detail === 0) return;
  root.classList.add('is-gliding');
  window.addEventListener('scrollend', settle, { once: true });
  window.setTimeout(settle, 1500);
});

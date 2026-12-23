// Starts the block animations as they scroll into view. Without it the site still works, just still.
document.documentElement.classList.add('js');
const seen = (els, amount, fn) => {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); }
  }), { threshold: amount });
  els.forEach(el => io.observe(el));
};
seen(document.querySelectorAll('.ic, .sign'), 0.35, el => {
  el.classList.add('in');
  setTimeout(() => el.classList.add('done'), 1500); // so the entrance never replays after a hover
});
setTimeout(() => document.querySelector('.hello')?.classList.remove('hello'), 1500);

const scene = document.getElementById('scene'), flip = document.getElementById('flip');
if (scene) {
  const show = word => {
    scene.classList.toggle('word', word);
    scene.setAttribute('aria-label', word ? 'The iDEAS logo' : 'The letters of the iDEAS logo rearranged as a landscape: a hill, a tree, a wave, the sun and a field');
    flip.firstElementChild.textContent = word ? 'Put to work' : 'Back to letters';
  };
  let used = false;
  flip.hidden = false;
  flip.onclick = () => { used = true; show(!scene.classList.contains('word')); };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    show(true);
    seen([scene], 0.6, () => setTimeout(() => used || show(false), 900));
  }
}

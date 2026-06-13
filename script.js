const track = document.getElementById('track');
const cards = track.children;
let idx = 0;

function getVisible() {
  return window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 3 : 5;
}

function update() {
  const vis = getVisible();
  const cardW = track.parentElement.offsetWidth / vis;
  track.style.transform = 'translateX(-' + (idx * cardW) + 'px)';
}

document.getElementById('nextBtn').addEventListener('click', () => {
  const vis = getVisible();
  if (idx < cards.length - vis) { idx++; update(); }
});
document.getElementById('prevBtn').addEventListener('click', () => {
  if (idx > 0) { idx--; update(); }
});
window.addEventListener('resize', update);
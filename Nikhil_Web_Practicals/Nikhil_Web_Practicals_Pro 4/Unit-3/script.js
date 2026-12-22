// Gentle 3D tilt that follows the mouse
const card = document.getElementById('card');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  card.addEventListener('mousemove', function (e) {
    const box = card.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => card.style.transform = '');
}

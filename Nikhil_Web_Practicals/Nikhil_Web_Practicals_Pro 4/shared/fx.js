// Floating connected dots in the original blue, lavender and peach
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.body.appendChild(Object.assign(document.createElement('canvas'), { id: 'net' }));
  const g = c.getContext('2d');
  const colors = ['#5fb8c6', '#a78bda', '#ff9a6c'];
  const mouse = { x: -999, y: -999 };
  let dots = [];
  function size() {
    c.width = innerWidth; c.height = innerHeight;
    dots = Array.from({ length: Math.min(70, Math.floor(innerWidth / 18)) }, (_, i) => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      vx: (Math.random() - .5) * .6, vy: (Math.random() - .5) * .6, color: colors[i % 3] }));
  }
  function line(a, b, max) {
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > max) return;
    g.globalAlpha = (1 - d / max) * .5;
    g.strokeStyle = a.color;
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
  }
  function draw() {
    g.clearRect(0, 0, c.width, c.height);
    dots.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > c.width) p.vx *= -1;
      if (p.y < 0 || p.y > c.height) p.vy *= -1;
      g.globalAlpha = .8; g.fillStyle = p.color;
      g.beginPath(); g.arc(p.x, p.y, 2.5, 0, 7); g.fill();
      for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 120);
      line(p, mouse, 170);
    });
    requestAnimationFrame(draw);
  }
  addEventListener('resize', size);
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  size(); draw();
})();

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Build an element safely: text is never treated as HTML
function make(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function fill(id, items, build) {
  document.getElementById(id).replaceChildren(...items.map(build));
}

function card(badge, title, sub, text, extra) {
  const el = make('article', '', 'card reveal ' + extra);
  el.append(make('span', badge, 'badge'), make('h3', title), make('p', sub, 'sub'), make('p', text));
  return el;
}

function render(data) {
  document.querySelectorAll('[data-field]').forEach(el => el.textContent = data[el.dataset.field]);
  document.getElementById('role').textContent = data.role;
  fill('leadership', data.leadership, s => make('li', s));
  fill('eduList', data.education, e => card(e.year, e.degree, e.institution, e.score, ''));
  fill('projectList', data.projects, p => card(p.badge, p.title, p.tech, p.description, 'tilt'));
  fill('skillList', data.skills, s => make('li', s, 'reveal'));
}

// Scroll reveal, 3D tilt and typing effect
function animate() {
  const watcher = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      watcher.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => watcher.observe(el));
  if (calm) return;

  document.querySelectorAll('.tilt').forEach(box => {
    box.addEventListener('mousemove', e => {
      const r = box.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      box.style.transform = `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-6px)`;
    });
    box.addEventListener('mouseleave', () => box.style.transform = '');
  });

  const role = document.getElementById('role');
  const text = role.textContent;
  let i = 0;
  role.textContent = '';
  const typing = setInterval(() => {
    role.textContent = text.slice(0, ++i);
    if (i >= text.length) clearInterval(typing);
  }, 40);
}

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('progress').style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
});

// Click (or press Enter on) a project card to read about it
const details = {
  'BASE-07 Waterguard System': 'A dashboard concept for watching water quality in real time and supporting purification. It is meant for rural and mining-affected areas, and was my Smart India Hackathon entry.',
  'Univo': 'A web app concept that puts campus updates, services and canteen menus in one place, so students can find what they need quickly.'
};

// Extra content shown below the short description
const more = {
  'BASE-07 Waterguard System': { points: [
    'It is a live water monitoring system for the mining areas of Jharkhand.',
    'People can raise their own complaints via WhatsApp.',
    'The numbers of all responsible committee members are available on the dashboard.',
    'Data for the last seven days is available for the selected field.'
  ] },
  'Univo': { text: 'Univo is planned as a single starting point for everyday campus life. A student can check new announcements, find where a service is and whom to contact, and look at canteen menus before walking over. The directory keeps this information organised and easy to search, which is especially helpful for first-year students who are still getting to know the campus.' }
};

function projectPopups() {
  const box = make('dialog');
  const title = make('h3');
  const tech = make('p', '', 'sub');
  const text = make('p');
  const extra = make('div');
  const close = make('button', 'Close', 'btn');
  close.addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) { box.close(); } });
  const inner = make('div');
  inner.append(title, tech, text, extra, close);
  box.append(inner);
  document.body.append(box);

  document.querySelectorAll('#projectList .card').forEach(el => {
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    const open = () => {
      title.textContent = el.querySelector('h3').textContent;
      tech.textContent = el.querySelector('.sub').textContent;
      text.textContent = details[title.textContent] || el.querySelector('p:last-of-type').textContent;
      const info = more[title.textContent] || {};
      const list = make('ul');
      list.append(...(info.points || []).map(p => make('li', p)));
      extra.replaceChildren(...(info.text ? [make('p', info.text)] : []), ...(info.points ? [list] : []));
      box.showModal();
    };
    el.addEventListener('click', open);
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
}

// Load student.json; if the file is opened directly from disk, the HTML copy is kept
fetch('student.json')
  .then(response => response.ok ? response.json() : Promise.reject(response.status))
  .then(render)
  .catch(() => console.log('Using the built-in copy of the details'))
  .finally(() => { animate(); projectPopups(); });

// Sample dates: change these to your real event dates
const about = {
  'Coding Challenge': 'Solve programming problems against the clock. It tests your logic, problem-solving and ability to write clean, working code. Beginners are welcome.',
  'Web Design': 'Design and build a web page on a given theme. Creativity, clear layout, ease of use and how well it works on different screens all matter.',
  'Startup Pitch': 'Present your business idea: the problem, your solution, who it helps and how it could grow. Then answer questions from the panel.',
  'Robotics': 'Build a robot that can complete a set task. It brings together design, electronics and programming, and rewards teamwork and careful testing.'
};
const events = [
  { name: 'Coding Challenge', icon: '💻', opens: '2026-12-20T09:00', closes: '2027-01-10T17:00' },
  { name: 'Web Design',       icon: '🎨', opens: '2026-12-28T10:00', closes: '2027-01-12T17:00' },
  { name: 'Startup Pitch',    icon: '🚀', opens: '2027-01-02T11:00', closes: '2027-01-15T17:00' },
  { name: 'Robotics',         icon: '🤖', opens: '2027-01-05T09:30', closes: '2027-01-18T17:00' }
];
const $ = id => document.getElementById(id);
const form = $('regForm'), select = $('category');
const nice = d => new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
let chosen = null;

const cards = events.map(ev => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'event';
  b.innerHTML = `<b>${ev.icon} ${ev.name}</b><small>Opens ${nice(ev.opens)}</small><small>Closes ${nice(ev.closes)}</small>`;
  b.onclick = () => open(ev.name);
  $('events').append(b);
  select.add(new Option(ev.name, ev.name));
  return b;
});

function choose(name) {
  chosen = events.find(e => e.name === name) || null;
  select.value = chosen ? name : '';
  $('message').textContent = '';
  tick();
}

// Each event has its own screen (#event-0, #event-1 ...), so the Back button works
function open(name) {
  const i = events.findIndex(e => e.name === name);
  location.hash = i < 0 ? '' : 'event-' + i;
}

function show() {
  const ev = events[Number(location.hash.replace('#event-', ''))];
  const onEvent = location.hash.startsWith('#event-') && !!ev;
  $('detail').hidden = !onEvent;
  $('events').hidden = onEvent;
  if (!onEvent) form.reset(); // keep typed details when switching events
  if (onEvent) {
    $('eventName').textContent = `${ev.icon} ${ev.name}`;
    $('about').textContent = about[ev.name];
  }
  choose(onEvent ? ev.name : '');
  window.scrollTo(0, 0);
}

function status(ev) {
  const now = Date.now();
  if (now < new Date(ev.opens)) return { label: 'Registration opens in', end: ev.opens, open: false };
  if (now < new Date(ev.closes)) return { label: 'Registration is open. Time left to register', end: ev.closes, open: true };
  return { label: 'Registration closed', end: null, open: false };
}

function tick() {
  const s = chosen && status(chosen);
  $('submit').disabled = !s || !s.open;
  $('label').textContent = s ? `${chosen.name}: ${s.label}` : 'Select an event to see its countdown';
  let left = s && s.end ? Math.max(0, Math.floor((new Date(s.end) - Date.now()) / 1000)) : 0;
  const parts = [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];
  $('clock').innerHTML = ['Days', 'Hours', 'Mins', 'Secs']
    .map((u, i) => `<div><b>${String(parts[i]).padStart(2, '0')}</b><span>${u}</span></div>`).join('');
}

select.addEventListener('change', () => open(select.value));
form.addEventListener('submit', e => {
  e.preventDefault(); // demo only: no data is sent anywhere
  if (chosen && status(chosen).open)
    $('message').textContent = `Thank you, ${form.elements.name.value}! Your ${chosen.name} details passed validation.`;
});
form.addEventListener('reset', () => setTimeout(() => choose(chosen ? chosen.name : '')));
window.addEventListener('hashchange', show);
show();
setInterval(tick, 1000);

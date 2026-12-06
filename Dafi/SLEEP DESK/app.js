const $ = (s) => document.querySelector(s);

function updateClock() {
  const now = new Date();
  const h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');

  $('.clock-time').textContent = `${h % 12 || 12}:${m}`;
  $('.clock-period').textContent = h >= 12 ? 'PM' : 'AM';
}

updateClock();
setInterval(updateClock, 1000);

function renderCalendar() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();

  $('.calendar-month').textContent = now.toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric'
  });

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const labels = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  const cells = [
    ...labels.map((d) => `<span class="cal-head">${d}</span>`),
    ...Array(firstDay).fill('<span></span>'),
    ...Array.from({ length: totalDays }, (_, i) => {
      const day = i + 1;
      const cls = day === today ? 'cal-day today' : 'cal-day';
      return `<span class="${cls}">${day}</span>`;
    })
  ];

  $('.calendar-grid').innerHTML = cells.join('');
}

renderCalendar();

let duration = 25 * 60;
let remaining = duration;
let timerId = null;

function renderTimer() {
  const m = String(Math.floor(remaining / 60)).padStart(2, '0');
  const s = String(remaining % 60).padStart(2, '0');
  $('.timer-display').textContent = `${m}:${s}`;
}

function setTimer(minutes) {
  clearInterval(timerId);
  timerId = null;
  duration = minutes * 60;
  remaining = duration;
  $('.btn-toggle').textContent = 'Mulai';
  renderTimer();
}

document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => setTimer(Number(btn.dataset.minutes)));
});

$('.custom-minutes').addEventListener('change', (e) => {
  const val = Math.min(180, Math.max(1, Number(e.target.value) || 1));
  e.target.value = val;
  setTimer(val);
});

$('.btn-toggle').addEventListener('click', () => {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
    $('.btn-toggle').textContent = 'Mulai';
    return;
  }

  if (remaining === 0) remaining = duration;
  $('.btn-toggle').textContent = 'Jeda';
  // shortcut: setInterval bisa meleset jika tab tidur di latar belakang, ganti ke selisih Date.now() jika butuh presisi ketat
  timerId = setInterval(() => {
    remaining--;
    renderTimer();
    if (remaining <= 0) {
      clearInterval(timerId);
      timerId = null;
      $('.btn-toggle').textContent = 'Mulai';
    }
  }, 1000);
});

$('.btn-reset').addEventListener('click', () => setTimer(duration / 60));

// Core SPA navigation
const routes = Array.from(document.querySelectorAll('.route'));
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.getElementById('hamburger');

function navigate(routeId) {
  routes.forEach(r => r.classList.toggle('active', r.id === routeId));
  navLinks.forEach(b => b.classList.toggle('active', b.dataset.route === routeId));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.innerWidth < 760) navMenu.classList.remove('open');
}

navLinks.forEach(btn => btn.addEventListener('click', () => navigate(btn.dataset.route)));
hamburger.addEventListener('click', () => navMenu.classList.toggle('open'));

// Splash
const splash = document.getElementById('splash');
setTimeout(() => splash.style.display = 'none', 1300);

// Auth modal
const authModal = document.getElementById('authModal');
document.getElementById('loginBtn').addEventListener('click', () => authModal.classList.remove('hidden'));
document.getElementById('closeAuth').addEventListener('click', () => authModal.classList.add('hidden'));

// Tabs
document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(x => x.classList.remove('active'));
  t.classList.add('active');
  document.querySelector(`.panel#${t.dataset.tab}Form`)?.classList.add('active');
}));

// Role switch
let currentRole = 'parent';
document.querySelectorAll('.role-switch .chip').forEach(c => c.addEventListener('click', () => {
  document.querySelectorAll('.role-switch .chip').forEach(x => x.classList.remove('selected'));
  c.classList.add('selected');
  currentRole = c.dataset.role;
}));

// Dummy dashboard data
const upcomingEvents = [
  { date: 'Oct 02', title: 'Science Fair' },
  { date: 'Oct 10', title: 'Sports Day' },
  { date: 'Oct 22', title: 'Midterm Exams Begin' }
];
const notices = [
  { title: 'Holiday on Oct 5', urgent: false },
  { title: 'Fee payment reminder', urgent: true },
  { title: 'PTM scheduled Oct 18', urgent: false }
];
const attendanceStats = { present: 18, absent: 2, late: 1 };

function renderDashboard() {
  const evList = document.getElementById('upcomingEvents');
  evList.innerHTML = upcomingEvents.map(e => `<li><strong>${e.date}</strong> — ${e.title}</li>`).join('');
  const nList = document.getElementById('recentNotices');
  nList.innerHTML = notices.map(n => `<li>${n.title}${n.urgent ? ' 🔔' : ''}</li>`).join('');
  const stats = document.getElementById('attendanceSummary');
  stats.innerHTML = [`Present: ${attendanceStats.present}`, `Absent: ${attendanceStats.absent}`, `Late: ${attendanceStats.late}`]
    .map(s => `<div class="glass-card">${s}</div>`).join('');
}
renderDashboard();

// Attendance calendar generator
const calendarEl = document.getElementById('calendar');
function generateMonth(year, month) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startWeekday = first.getDay();
  calendarEl.innerHTML = '';
  for (let i = 0; i < startWeekday; i++) {
    const empty = document.createElement('div');
    calendarEl.appendChild(empty);
  }
  const statusCycle = ['present', 'absent', 'present', 'late'];
  for (let d = 1; d <= last.getDate(); d++) {
    const status = statusCycle[(d + 1) % statusCycle.length];
    const day = document.createElement('div');
    day.className = 'day';
    day.innerHTML = `<span class="date">${d}</span><span class="badge ${status}">${status[0].toUpperCase()}${status.slice(1)}</span>`;
    calendarEl.appendChild(day);
  }
  updateMonthlySummary();
}
function updateMonthlySummary() {
  const counts = { present: 0, absent: 0, late: 0 };
  calendarEl.querySelectorAll('.badge').forEach(b => counts[b.classList[1]]++);
  document.getElementById('monthlySummary').innerHTML = `
    <div class="stats">
      <div class="glass-card">Present: ${counts.present}</div>
      <div class="glass-card">Absent: ${counts.absent}</div>
      <div class="glass-card">Late: ${counts.late}</div>
    </div>`;
}
const now = new Date();
generateMonth(now.getFullYear(), now.getMonth());

// Grades
const grades = [
  { subject: 'Mathematics', grade: 92 },
  { subject: 'Science', grade: 88 },
  { subject: 'English', grade: 85 },
  { subject: 'History', grade: 79 },
  { subject: 'IT', grade: 95 }
];
document.getElementById('gradesList').innerHTML = grades.map(g => `<li><strong>${g.subject}</strong> — ${g.grade}%</li>`).join('');

// Chart.js
const ctx = document.getElementById('progressChart');
if (ctx) {
  // eslint-disable-next-line no-undef
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: grades.map(g => g.subject),
      datasets: [{
        label: 'Score %',
        data: grades.map(g => g.grade),
        borderColor: '#05c1a3',
        backgroundColor: 'rgba(5,193,163,0.15)',
        fill: true,
        tension: 0.35,
        pointRadius: 4
      }]
    },
    options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, max: 100 } } }
  });
}

// PDF Download
document.getElementById('downloadPdf').addEventListener('click', () => {
  // eslint-disable-next-line no-undef
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFont('helvetica', 'bold');
  doc.text('EduConnect - Report Card', 14, 16);
  doc.setFont('helvetica', 'normal');
  grades.forEach((g, i) => doc.text(`${i + 1}. ${g.subject}: ${g.grade}%`, 14, 30 + i * 10));
  doc.save('report-card.pdf');
});

// Notices & toast notifications
const toast = document.getElementById('toast');
function showToast(message) {
  toast.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}
setTimeout(() => showToast('Urgent: Fee payment reminder'), 2200);

// Events (simple monthly grid reused)
document.getElementById('eventsCalendar').innerHTML = '<div class="glass-card">Upcoming: Science Fair (Oct 02), Sports Day (Oct 10)</div>';

// Chat mock
const threadsEl = document.getElementById('chatThreads');
const messagesEl = document.getElementById('messages');
const chatForm = document.getElementById('chatForm');
const chatText = document.getElementById('chatText');

const threads = [
  { id: 1, name: 'Class 8A - Announcements' },
  { id: 2, name: 'Science Teacher' },
  { id: 3, name: 'PTA Group' }
];
let activeThread = 1;
const threadMessages = {
  1: [ { from: 'teacher', text: 'Welcome to term 2!' } ],
  2: [ { from: 'teacher', text: 'Lab assignment due Friday.' } ],
  3: [ { from: 'parent', text: 'Meeting at 6pm today.' } ]
};

function renderThreads() {
  threadsEl.innerHTML = threads.map(t => `<button data-id="${t.id}" class="btn ghost" style="width:100%; text-align:left; ${t.id===activeThread?'background:white':''}">${t.name}</button>`).join('');
  threadsEl.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { activeThread = Number(b.dataset.id); renderMessages(); renderThreads(); }));
}
function renderMessages() {
  const list = threadMessages[activeThread] || [];
  messagesEl.innerHTML = list.map(m => `<div class="msg ${m.from==='parent'?'me':''}">${m.text}</div>`).join('');
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
renderThreads();
renderMessages();

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = chatText.value.trim();
  if (!text) return;
  threadMessages[activeThread] = threadMessages[activeThread] || [];
  threadMessages[activeThread].push({ from: 'parent', text });
  chatText.value = '';
  renderMessages();
});

// Language selection (demo only)
document.getElementById('languageSelect').addEventListener('change', (e) => {
  showToast(`Language set to: ${e.target.options[e.target.selectedIndex].text}`);
});



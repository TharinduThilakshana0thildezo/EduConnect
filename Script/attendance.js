if (!Auth.isLoggedIn()) window.location.href = 'login.html';

const calendarEl = document.getElementById('calendar');
function generateMonth(year, month){
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startWeekday = first.getDay();
  calendarEl.innerHTML = '';
  for(let i=0;i<startWeekday;i++) calendarEl.appendChild(document.createElement('div'));
  const cycle = ['present','absent','present','late'];
  for(let d=1; d<=last.getDate(); d++){
    const status = cycle[(d+1)%cycle.length];
    const div = document.createElement('div');
    div.className = 'day';
    div.innerHTML = `<span class="date">${d}</span><span class="badge ${status}">${status}</span>`;
    calendarEl.appendChild(div);
  }
  updateMonthlySummary();
}
function updateMonthlySummary(){
  const counts = {present:0, absent:0, late:0};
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



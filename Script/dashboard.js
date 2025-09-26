if (!Auth.isLoggedIn()) window.location.href = 'login.html';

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

document.getElementById('upcomingEvents').innerHTML = upcomingEvents.map(e => `<li><strong>${e.date}</strong> — ${e.title}</li>`).join('');
document.getElementById('recentNotices').innerHTML = notices.map(n => `<li>${n.title}${n.urgent ? ' 🔔' : ''}</li>`).join('');
document.getElementById('attendanceSummary').innerHTML = [`Present: ${attendanceStats.present}`,`Absent: ${attendanceStats.absent}`,`Late: ${attendanceStats.late}`].map(s=>`<div class="glass-card">${s}</div>`).join('');

const toast = document.getElementById('toast');
function showToast(message){ toast.textContent=message; toast.classList.remove('hidden'); setTimeout(()=>toast.classList.add('hidden'),3000); }
setTimeout(()=>showToast('Urgent: Fee payment reminder'),2000);



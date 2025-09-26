if (!Auth.isLoggedIn()) window.location.href = 'login.html';

const notices = [
  { title: 'Holiday on Oct 5', urgent: false },
  { title: 'Fee payment reminder', urgent: true },
  { title: 'PTM scheduled Oct 18', urgent: false },
  { title: 'Exam timetable released', urgent: false }
];
document.getElementById('noticesList').innerHTML = notices.map(n => `<li>${n.title}${n.urgent ? ' 🔔' : ''}</li>`).join('');

const toast = document.getElementById('toast');
function showToast(message){ toast.textContent=message; toast.classList.remove('hidden'); setTimeout(()=>toast.classList.add('hidden'),3000); }
setTimeout(()=>showToast('New urgent notice received'), 1500);



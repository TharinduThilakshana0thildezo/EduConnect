if (!Auth.isLoggedIn()) window.location.href = 'login.html';

const grades = [
  { subject: 'Mathematics', grade: 92 },
  { subject: 'Science', grade: 88 },
  { subject: 'English', grade: 85 },
  { subject: 'History', grade: 79 },
  { subject: 'IT', grade: 95 }
];
document.getElementById('gradesList').innerHTML = grades.map(g => `<li><strong>${g.subject}</strong> — ${g.grade}%</li>`).join('');

const ctx = document.getElementById('progressChart');
// eslint-disable-next-line no-undef
new Chart(ctx, { type: 'line', data: { labels: grades.map(g=>g.subject), datasets: [{ label: 'Score %', data: grades.map(g=>g.grade), borderColor: '#05c1a3', backgroundColor:'rgba(5,193,163,0.15)', fill:true, tension:.35, pointRadius:4 }] }, options:{ plugins:{legend:{display:false}}, scales:{ y:{ beginAtZero:true, max:100 } } } });

document.getElementById('downloadPdf').addEventListener('click', () => {
  // eslint-disable-next-line no-undef
  const { jsPDF } = window.jspdf; const doc = new jsPDF();
  doc.setFont('helvetica','bold'); doc.text('EduConnect - Report Card', 14, 16);
  doc.setFont('helvetica','normal'); grades.forEach((g,i)=>doc.text(`${i+1}. ${g.subject}: ${g.grade}%`, 14, 30 + i*10));
  doc.save('report-card.pdf');
});



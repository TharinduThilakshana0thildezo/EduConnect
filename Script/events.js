if (!Auth.isLoggedIn()) window.location.href = 'login.html';

document.getElementById('eventsCalendar').innerHTML = `
  <div class="glass-card">
    <strong>Science Fair</strong> — Oct 02 <button class="chip action" onclick="this.textContent='RSVP’d'">RSVP</button>
  </div>
  <div class="glass-card">
    <strong>Sports Day</strong> — Oct 10 <button class="chip action" onclick="this.textContent='RSVP’d'">RSVP</button>
  </div>
  <div class="glass-card">
    <strong>Midterm Exams</strong> — Oct 22-28 <button class="chip action" onclick="this.textContent='RSVP’d'">RSVP</button>
  </div>`;



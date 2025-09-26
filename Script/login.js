// Role switch and tabs
let currentRole = 'parent';
document.querySelectorAll('.role-switch .chip').forEach(c => c.addEventListener('click', () => {
  document.querySelectorAll('.role-switch .chip').forEach(x => x.classList.remove('selected'));
  c.classList.add('selected');
  currentRole = c.dataset.role;
}));

document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(x => x.classList.remove('active'));
  t.classList.add('active');
  document.getElementById(`${t.dataset.tab}Form`).classList.add('active');
}));

// Login action → dashboard.html
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  // demo: accept anything
  Auth.login();
  sessionStorage.setItem('ec_role', currentRole);
  window.location.href = 'dashboard.html';
});



// Shared navbar, mobile toggle, active link, and simple auth state
(function(){
  const navMenu = document.querySelector('.nav-menu');
  const hamburger = document.getElementById('hamburger');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => navMenu.classList.toggle('open'));
  }
  // Mark active link by comparing pathname
  const links = document.querySelectorAll('.nav-link');
  links.forEach(l => {
    if (l.getAttribute('href') && location.pathname.endsWith(l.getAttribute('href'))) {
      l.classList.add('active');
    }
  });
  // Profile avatar top-right
  const right = document.querySelector('.nav-right');
  if (right && !document.getElementById('avatarLink')) {
    const a = document.createElement('a');
    a.id = 'avatarLink';
    a.href = 'profile.html';
    a.title = 'Profile';
    a.style.display = 'inline-flex';
    a.style.alignItems = 'center';
    a.style.gap = '8px';
    a.innerHTML = '<span style="width:34px;height:34px;border-radius:50%;background:white;display:inline-block;box-shadow:0 6px 16px rgba(0,0,0,.1);"></span>';
    right.prepend(a);
  }
})();

// Basic auth helpers (client-side demo)
const Auth = {
  isLoggedIn: () => localStorage.getItem('ec_auth') === '1',
  login: () => localStorage.setItem('ec_auth','1'),
  logout: () => localStorage.removeItem('ec_auth')
};



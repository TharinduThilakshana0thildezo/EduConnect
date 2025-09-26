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
  // Settings and Profile icons top-right
  const right = document.querySelector('.nav-right');
  if (right && !document.getElementById('settingsLink')) {
    // Settings icon
    const settingsLink = document.createElement('a');
    settingsLink.id = 'settingsLink';
    settingsLink.href = 'settings.html';
    settingsLink.title = 'Settings';
    settingsLink.style.display = 'inline-flex';
    settingsLink.style.alignItems = 'center';
    settingsLink.style.gap = '8px';
    settingsLink.style.marginRight = '8px';
    settingsLink.innerHTML = '<span style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,0.8);display:inline-block;box-shadow:0 6px 16px rgba(0,0,0,.1);color:#666;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:16px;transition:all 0.2s;">⚙️</span>';
    right.prepend(settingsLink);
    
    // Profile avatar
    const profileLink = document.createElement('a');
    profileLink.id = 'avatarLink';
    profileLink.href = 'profile.html';
    profileLink.title = 'Profile';
    profileLink.style.display = 'inline-flex';
    profileLink.style.alignItems = 'center';
    profileLink.style.gap = '8px';
    profileLink.style.marginRight = '8px';
    profileLink.innerHTML = '<span style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg, #05c1a3, #6fd3ff);display:inline-block;box-shadow:0 6px 16px rgba(0,0,0,.1);color:white;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:14px;">EC</span>';
    right.prepend(profileLink);
  }
})();

// Basic auth helpers (client-side demo)
const Auth = {
  isLoggedIn: () => localStorage.getItem('ec_auth') === '1',
  login: () => localStorage.setItem('ec_auth','1'),
  logout: () => localStorage.removeItem('ec_auth')
};



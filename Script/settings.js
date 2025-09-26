if (!Auth.isLoggedIn()) window.location.href = 'login.html';

// Settings functionality
function openPasswordModal() {
  document.getElementById('passwordModal').classList.remove('hidden');
}

function openEmailModal() {
  document.getElementById('emailModal').classList.remove('hidden');
}

function openPhoneModal() {
  document.getElementById('phoneModal').classList.remove('hidden');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.add('hidden');
}

function updatePassword() {
  showToast('Password updated successfully!');
  closeModal('passwordModal');
}

function updateEmail() {
  showToast('Email address updated successfully!');
  closeModal('emailModal');
}

function updatePhone() {
  showToast('Phone number updated successfully!');
  closeModal('phoneModal');
}

function saveSettings() {
  // Collect all settings
  const settings = {
    notifications: {
      grades: document.getElementById('gradesNotify').checked,
      absence: document.getElementById('absenceNotify').checked,
      events: document.getElementById('eventNotify').checked,
      messages: document.getElementById('messageNotify').checked,
      fees: document.getElementById('feeNotify').checked,
      exams: document.getElementById('examNotify').checked
    },
    language: document.getElementById('languageSelect').value,
    dateFormat: document.getElementById('dateFormat').value,
    timeFormat: document.getElementById('timeFormat').value,
    timezone: document.getElementById('timezone').value,
    privacy: {
      profileVisible: document.getElementById('profileVisible').checked,
      dataAnalytics: document.getElementById('dataAnalytics').checked,
      marketing: document.getElementById('marketing').checked,
      twoFactor: document.getElementById('twoFactor').checked
    },
    display: {
      darkMode: document.getElementById('darkMode').checked,
      compactView: document.getElementById('compactView').checked,
      animations: document.getElementById('animations').checked,
      fontSize: document.getElementById('fontSize').value,
      themeColor: document.getElementById('themeColor').value
    }
  };
  
  // Save to localStorage
  localStorage.setItem('ec_settings', JSON.stringify(settings));
  showToast('Settings saved successfully!');
}

function resetSettings() {
  if (confirm('Are you sure you want to reset all settings to default?')) {
    localStorage.removeItem('ec_settings');
    location.reload();
  }
}

function downloadData() {
  showToast('Data download started. You will receive an email shortly.');
}

function deleteAccount() {
  if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
    if (confirm('This will permanently delete all your data. Type "DELETE" to confirm.')) {
      showToast('Account deletion request submitted.');
    }
  }
}

function openHelp() {
  showToast('Opening Help Center...');
}

function contactSupport() {
  showToast('Redirecting to Support...');
}

function openFeedback() {
  showToast('Opening Feedback Form...');
}

// Load saved settings
function loadSettings() {
  const savedSettings = localStorage.getItem('ec_settings');
  if (savedSettings) {
    const settings = JSON.parse(savedSettings);
    
    // Load notification settings
    if (settings.notifications) {
      document.getElementById('gradesNotify').checked = settings.notifications.grades;
      document.getElementById('absenceNotify').checked = settings.notifications.absence;
      document.getElementById('eventNotify').checked = settings.notifications.events;
      document.getElementById('messageNotify').checked = settings.notifications.messages;
      document.getElementById('feeNotify').checked = settings.notifications.fees;
      document.getElementById('examNotify').checked = settings.notifications.exams;
    }
    
    // Load language and format settings
    if (settings.language) document.getElementById('languageSelect').value = settings.language;
    if (settings.dateFormat) document.getElementById('dateFormat').value = settings.dateFormat;
    if (settings.timeFormat) document.getElementById('timeFormat').value = settings.timeFormat;
    if (settings.timezone) document.getElementById('timezone').value = settings.timezone;
    
    // Load privacy settings
    if (settings.privacy) {
      document.getElementById('profileVisible').checked = settings.privacy.profileVisible;
      document.getElementById('dataAnalytics').checked = settings.privacy.dataAnalytics;
      document.getElementById('marketing').checked = settings.privacy.marketing;
      document.getElementById('twoFactor').checked = settings.privacy.twoFactor;
    }
    
    // Load display settings
    if (settings.display) {
      document.getElementById('darkMode').checked = settings.display.darkMode;
      document.getElementById('compactView').checked = settings.display.compactView;
      document.getElementById('animations').checked = settings.display.animations;
      document.getElementById('fontSize').value = settings.display.fontSize;
      document.getElementById('themeColor').value = settings.display.themeColor;
    }
  }
}

// Toast notification
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

// Initialize settings on page load
document.addEventListener('DOMContentLoaded', function() {
  loadSettings();
  
  // Add smooth animations
  const sections = document.querySelectorAll('.settings-section');
  sections.forEach((section, index) => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    setTimeout(() => {
      section.style.transition = 'all 0.6s ease';
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
    }, index * 100);
  });
});

// Close modals when clicking outside
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal')) {
    e.target.classList.add('hidden');
  }
});

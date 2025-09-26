if (!Auth.isLoggedIn()) window.location.href = 'login.html';

// Get user role from session storage
const userRole = sessionStorage.getItem('ec_role') || 'parent';

// Initialize profile based on role
function initializeProfile() {
  const parentSection = document.getElementById('parentSection');
  const teacherSection = document.getElementById('teacherSection');
  const userName = document.getElementById('userName');
  const userRoleElement = document.getElementById('userRole');
  
  if (userRole === 'teacher') {
    parentSection.style.display = 'none';
    teacherSection.style.display = 'block';
    userName.textContent = 'Dr. Sarah Johnson';
    userRoleElement.textContent = 'Mathematics Teacher - Grade 10';
  } else {
    parentSection.style.display = 'block';
    teacherSection.style.display = 'none';
    userName.textContent = 'John Doe';
    userRoleElement.textContent = 'Parent of Grade 8 Student';
  }
}

// Toggle edit mode for form sections
function toggleEdit(sectionId) {
  const section = document.getElementById(sectionId);
  const inputs = section.querySelectorAll('input, select, textarea');
  const isReadonly = inputs[0].hasAttribute('readonly');
  
  inputs.forEach(input => {
    if (isReadonly) {
      input.removeAttribute('readonly');
      input.removeAttribute('disabled');
      input.style.background = 'white';
    } else {
      input.setAttribute('readonly', 'true');
      input.style.background = 'rgba(255,255,255,0.5)';
    }
  });
  
  // Update button text
  const button = event.target;
  button.textContent = isReadonly ? '💾 Save' : '✏️ Edit';
  
  if (!isReadonly) {
    showToast('Changes saved successfully!');
  }
}

// Add new student
function addStudent() {
  const studentName = prompt('Enter student name:');
  const grade = prompt('Enter grade/class:');
  const admissionNumber = prompt('Enter admission number:');
  
  if (studentName && grade && admissionNumber) {
    const studentsList = document.getElementById('studentsList');
    const studentCard = document.createElement('div');
    studentCard.className = 'student-card';
    studentCard.innerHTML = `
      <div class="student-info">
        <h4>${studentName}</h4>
        <p>${grade} • Admission: #${admissionNumber}</p>
      </div>
      <button class="delete-btn" onclick="removeStudent(this)">🗑️</button>
    `;
    studentsList.appendChild(studentCard);
    showToast('Student added successfully!');
  }
}

// Remove student
function removeStudent(button) {
  if (confirm('Are you sure you want to remove this student?')) {
    button.parentElement.remove();
    showToast('Student removed successfully!');
  }
}

// Change password modal
function changePassword() {
  document.getElementById('passwordModal').classList.remove('hidden');
}

// Open notifications modal
function openNotifications() {
  document.getElementById('notificationModal').classList.remove('hidden');
}

// Open privacy settings
function openPrivacy() {
  showToast('Privacy settings coming soon!');
}

// Close modal
function closeModal(modalId) {
  document.getElementById(modalId).classList.add('hidden');
}

// Save profile changes
function saveProfile() {
  showToast('Profile saved successfully!');
  // Here you would typically send data to a server
}

// Avatar upload
document.getElementById('avatarInput').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById('profileAvatar').src = e.target.result;
      showToast('Profile picture updated!');
    };
    reader.readAsDataURL(file);
  }
});

// Toast notification
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

// Initialize profile on page load
document.addEventListener('DOMContentLoaded', function() {
  initializeProfile();
  
  // Add smooth animations
  const cards = document.querySelectorAll('.glass-card');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'all 0.6s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 100);
  });
});

// Close modals when clicking outside
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal')) {
    e.target.classList.add('hidden');
  }
});

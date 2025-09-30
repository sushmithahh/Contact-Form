/* Validation script */
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formMessage = document.getElementById('formMessage');
const submitBtn = document.getElementById('submitBtn');

function validateEmail(email) {
  // Simple, practical regex
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
}

function clearErrors() {
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  formMessage.innerHTML = '';
}

form.addEventListener('submit', function (e) {
  e.preventDefault(); // stop reload
  clearErrors();
  let valid = true;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  // Name validation
  if (!name) {
    nameError.textContent = 'Name is required.';
    valid = false;
  } else if (name.length < 2) {
    nameError.textContent = 'Name must be at least 2 characters.';
    valid = false;
  }

  // Email validation
  if (!email) {
    emailError.textContent = 'Email is required.';
    valid = false;
  } else if (!validateEmail(email)) {
    emailError.textContent = 'Invalid email format.';
    valid = false;
  }

  // Message validation
  if (!message) {
    messageError.textContent = 'Message is required.';
    valid = false;
  } else if (message.length < 10) {
    messageError.textContent = 'Message must be at least 10 characters.';
    valid = false;
  }

  // If invalid → show error summary
  if (!valid) {
    formMessage.innerHTML = '<div class="error">Please fix the errors above.</div>';
    return;
  }

  // Success
  submitBtn.disabled = true;
  formMessage.innerHTML =
    '<div class="success">Thanks ' + escapeHtml(name) + '! Your message was received (demo only).</div>';
  form.reset();

  // Re-enable after short delay
  setTimeout(() => {
    submitBtn.disabled = false;
    formMessage.innerHTML = '';
  }, 4000);
});

// Reset button handler
document.getElementById('resetBtn').addEventListener('click', function () {
  form.reset();
  clearErrors();
});

// Escape HTML (security)
function escapeHtml(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

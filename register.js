document.getElementById('register-form').addEventListener('submit', function(event) {
  event.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirm-password').value;
  const errorMessage = document.getElementById('error-message');

  if (password !== confirmPassword) {
    errorMessage.textContent = 'Passwords do not match.';
    errorMessage.style.display = 'block';
    return;
  }

  // Get existing users or initialize empty array
  let users = JSON.parse(localStorage.getItem('users')) || [];

  // Check if username already exists
  if (users.find(user => user.username === username)) {
    errorMessage.textContent = 'Username already exists.';
    errorMessage.style.display = 'block';
    return;
  }

  // Add new user
  users.push({ username, password });
  localStorage.setItem('users', JSON.stringify(users));

  alert('Account created successfully! Please login.');
  window.location.href = 'login.html';
});
// API Base URL - dynamic for local and production
const API_BASE = window.location.origin + '/api';

// Helper function to escape HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// DOM Elements
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const loginError = document.getElementById('loginError');
const signupError = document.getElementById('signupError');
const cartCountAll = document.querySelectorAll('.cart-count');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  setupEventListeners();
  
  // Check if user is already logged in
  checkUserStatus();
});

// Check user status
async function checkUserStatus() {
  try {
    const response = await fetch(`${API_BASE}/auth/me`, {
      credentials: 'include'
    });
    if (response.ok) {
      const data = await response.json();
      if (data.success) {
        // User already logged in, redirect to home
        setTimeout(() => {
          window.location.href = '/';
        }, 500);
      }
    }
  } catch (error) {
    console.log('Not logged in');
  }
}

// Handle Login
async function handleLogin(event) {
  event.preventDefault();
  loginError.textContent = '';

  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value;

  if (!username || !password) {
    loginError.textContent = 'Please fill in all fields';
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem('userId', data.userId);
      showNotification('Login successful!');
      setTimeout(() => {
        window.location.href = '/';
      }, 500);
    } else {
      loginError.textContent = data.message || 'Login failed';
    }
  } catch (error) {
    console.error('Login error:', error);
    loginError.textContent = 'Server error. Please try again.';
  }
}

// Handle Signup
async function handleSignup(event) {
  event.preventDefault();
  signupError.textContent = '';

  const username = document.getElementById('signupUsername').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  if (!username || !email || !password || !confirmPassword) {
    signupError.textContent = 'Please fill in all fields';
    return;
  }

  if (username.length < 3) {
    signupError.textContent = 'Username must be at least 3 characters';
    return;
  }

  if (password.length < 6) {
    signupError.textContent = 'Password must be at least 6 characters';
    return;
  }

  if (password !== confirmPassword) {
    signupError.textContent = 'Passwords do not match';
    return;
  }

  if (!isValidEmail(email)) {
    signupError.textContent = 'Please enter a valid email';
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, email, password, confirmPassword })
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem('userId', data.userId);
      showNotification('Account created successfully!');
      setTimeout(() => {
        window.location.href = '/';
      }, 500);
    } else {
      signupError.textContent = data.message || 'Signup failed';
    }
  } catch (error) {
    console.error('Signup error:', error);
    signupError.textContent = 'Server error. Please try again.';
  }
}

// Toggle between login and signup forms
function toggleForms() {
  document.getElementById('loginForm').classList.toggle('active');
  document.getElementById('signupForm').classList.toggle('active');
  loginError.textContent = '';
  signupError.textContent = '';
}

// Validate email
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Update cart count
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountAll.forEach(el => el.textContent = totalItems);
}

// Show notification
function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background-color: #85a572;
    color: white;
    padding: 15px 20px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    z-index: 9999;
    animation: slideInDown 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

// Setup event listeners
function setupEventListeners() {
  // Form submissions are already handled with onsubmit in HTML
  
  // Add keyboard event handlers
  document.getElementById('loginUsername').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin(e);
  });

  document.getElementById('loginPassword').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin(e);
  });

  document.getElementById('signupPassword').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSignup(e);
  });
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInDown {
    from {
      transform: translateY(-100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
  @keyframes fadeOut {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// API Base URL
const API_BASE = window.location.origin + '/api';

// Helper function to escape HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// DOM Elements
const ordersContainer = document.getElementById('ordersContainer');
const noOrdersContainer = document.getElementById('noOrders');
const notLoggedInContainer = document.getElementById('notLoggedIn');
const cartCountAll = document.querySelectorAll('.cart-count');

let currentUser = null;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  await fetchCurrentUser();
  
  if (!currentUser) {
    notLoggedInContainer.style.display = 'flex';
    ordersContainer.style.display = 'none';
    return;
  }

  await loadOrders();
  updateCartCount();
});

// Fetch current user
async function fetchCurrentUser() {
  try {
    const response = await fetch(`${API_BASE}/auth/me`, {
      credentials: 'include'
    });
    if (response.ok) {
      const data = await response.json();
      if (data.success) {
        currentUser = data.user;
      }
    }
  } catch (error) {
    console.log('Not logged in');
  }
}

// Load orders
async function loadOrders() {
  try {
    const response = await fetch(`${API_BASE}/orders/user/orders`, {
      credentials: 'include'
    });
    const data = await response.json();

    if (data.success) {
      const orders = data.orders;

      if (orders.length === 0) {
        noOrdersContainer.style.display = 'flex';
        ordersContainer.style.display = 'none';
        return;
      }

      ordersContainer.style.display = 'block';
      ordersContainer.innerHTML = '';

      orders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';

        const itemsList = order.items.map(item => 
          `<div class="order-item">
            <span class="order-item-name">${escapeHtml(item.productName)} x${item.quantity}</span>
            <span>₹${(item.price * item.quantity).toFixed(0)}</span>
          </div>`
        ).join('');

        const orderDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });

        orderCard.innerHTML = `
          <div class="order-header">
            <div>
              <div class="order-id">Order #${escapeHtml(order._id.substring(0, 8).toUpperCase())}</div>
              <div class="order-date">Placed on ${escapeHtml(orderDate)}</div>
            </div>
            <span class="order-status ${escapeHtml(order.orderStatus)}">${escapeHtml(order.orderStatus.toUpperCase())}</span>
          </div>

          <div class="order-items">
            ${itemsList}
          </div>

          <div style="color: #636e72; font-size: 0.9rem; margin: 10px 0;">
            📍 Delivery Address: ${escapeHtml(order.deliveryAddress.street)}, ${escapeHtml(order.deliveryAddress.city)}, ${escapeHtml(order.deliveryAddress.state)} - ${escapeHtml(order.deliveryAddress.zipCode)}
          </div>

          <div class="order-total">
            <span>Total Amount</span>
            <span>₹${order.totalAmount}</span>
          </div>
        `;

        ordersContainer.appendChild(orderCard);
      });
    }
  } catch (error) {
    console.error('Error loading orders:', error);
    ordersContainer.innerHTML = '<p style="color: #d63031;">Error loading orders. Please try again.</p>';
  }
}

// Update cart count
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountAll.forEach(el => el.textContent = totalItems);
}

// Open auth modal
function openAuthModal() {
  window.location.href = '/auth';
}

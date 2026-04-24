// API Base URL
const API_BASE = window.location.origin + '/api';

// Helper function to escape HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// DOM Elements
const mealsGrid = document.getElementById('mealsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const recipeModal = document.getElementById('recipeModal');
const closeModal = document.querySelector('.close-modal');
const authBtn = document.getElementById('authBtn');
const hamburger = document.getElementById('hamburger');
const navbarMenu = document.querySelector('.navbar-menu');
const cartCountAll = document.querySelectorAll('.cart-count');

let allProducts = [];
let currentFilter = 'all';
let currentUser = null;

const defaultProducts = [
  {
    _id: 'fallback1',
    name: 'Paneer Butter Masala',
    description: 'Cottage cheese in rich, creamy tomato-based gravy with aromatic spices',
    price: 459,
    category: 'vegetarian',
    cookTime: '25 mins',
    difficulty: 'medium',
    serves: 2,
    ingredients: [
      { name: 'Paneer', quantity: '250', unit: 'g' },
      { name: 'Tomatoes', quantity: '200', unit: 'g' },
      { name: 'Fresh Cream', quantity: '3', unit: 'tbsp' }
    ],
    spiceMix: 'Garam masala & kasuri methi',
    recipeSteps: [
      { step: 1, instruction: 'Sauté onions and tomatoes to make gravy.' },
      { step: 2, instruction: 'Add spices and simmer with cream.' },
      { step: 3, instruction: 'Add paneer cubes and cook gently.' }
    ],
    nutritionInfo: { calories: '380', protein: '16g', fat: '26g', carbs: '18g' }
  },
  {
    _id: 'fallback2',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice layered with spiced chicken and saffron',
    price: 599,
    category: 'non-vegetarian',
    cookTime: '35 mins',
    difficulty: 'medium',
    serves: 2,
    ingredients: [
      { name: 'Chicken', quantity: '300', unit: 'g' },
      { name: 'Basmati Rice', quantity: '200', unit: 'g' },
      { name: 'Saffron', quantity: '1', unit: 'pinch' }
    ],
    spiceMix: 'Biryani masala blend',
    recipeSteps: [
      { step: 1, instruction: 'Marinate chicken with spices.' },
      { step: 2, instruction: 'Layer rice with chicken and saffron.' },
      { step: 3, instruction: 'Dum cook on low heat.' }
    ],
    nutritionInfo: { calories: '520', protein: '28g', fat: '18g', carbs: '58g' }
  },
  {
    _id: 'fallback3',
    name: 'Dal Makhani',
    description: 'Creamy black lentils slow-cooked with aromatic spices and butter',
    price: 389,
    category: 'vegetarian',
    cookTime: '28 mins',
    difficulty: 'easy',
    serves: 2,
    ingredients: [
      { name: 'Whole Black Lentils', quantity: '150', unit: 'g' },
      { name: 'Kidney Beans', quantity: '80', unit: 'g' },
      { name: 'Fresh Cream', quantity: '2', unit: 'tbsp' }
    ],
    spiceMix: 'Kashmiri red chili blend',
    recipeSteps: [
      { step: 1, instruction: 'Cook lentils until soft.' },
      { step: 2, instruction: 'Simmer with spices and tomato.' },
      { step: 3, instruction: 'Finish with cream and butter.' }
    ],
    nutritionInfo: { calories: '320', protein: '14g', fat: '12g', carbs: '42g' }
  },
  {
    _id: 'fallback4',
    name: 'Chicken Tikka Masala',
    description: 'Tender grilled chicken in a creamy, spiced tomato gravy',
    price: 559,
    category: 'non-vegetarian',
    cookTime: '30 mins',
    difficulty: 'medium',
    serves: 2,
    ingredients: [
      { name: 'Chicken Breast', quantity: '250', unit: 'g' },
      { name: 'Yogurt', quantity: '100', unit: 'g' },
      { name: 'Tomato Puree', quantity: '150', unit: 'g' }
    ],
    spiceMix: 'Tikka masala blend',
    recipeSteps: [
      { step: 1, instruction: 'Marinate chicken in yogurt and spices.' },
      { step: 2, instruction: 'Grill or pan-fry chicken pieces.' },
      { step: 3, instruction: 'Simmer in tomato-cream sauce.' }
    ],
    nutritionInfo: { calories: '440', protein: '32g', fat: '22g', carbs: '24g' }
  },
  {
    _id: 'fallback5',
    name: 'Vegetable Biryani',
    description: 'Fragrant basmati rice layered with mixed vegetables and spices',
    price: 449,
    category: 'vegetarian',
    cookTime: '30 mins',
    difficulty: 'medium',
    serves: 2,
    ingredients: [
      { name: 'Basmati Rice', quantity: '200', unit: 'g' },
      { name: 'Mixed Vegetables', quantity: '180', unit: 'g' },
      { name: 'Fried Onions', quantity: '50', unit: 'g' }
    ],
    spiceMix: 'Biryani masala & saffron',
    recipeSteps: [
      { step: 1, instruction: 'Cook vegetables with spices.' },
      { step: 2, instruction: 'Layer rice with vegetables.' },
      { step: 3, instruction: 'Dum cook until done.' }
    ],
    nutritionInfo: { calories: '380', protein: '10g', fat: '14g', carbs: '56g' }
  },
  {
    _id: 'fallback6',
    name: 'Palak Paneer',
    description: 'Cottage cheese cubes in creamy spinach gravy with Indian spices',
    price: 429,
    category: 'vegetarian',
    cookTime: '22 mins',
    difficulty: 'easy',
    serves: 2,
    ingredients: [
      { name: 'Paneer', quantity: '200', unit: 'g' },
      { name: 'Spinach', quantity: '250', unit: 'g' },
      { name: 'Onion', quantity: '1', unit: 'medium' }
    ],
    spiceMix: 'Garam masala blend',
    recipeSteps: [
      { step: 1, instruction: 'Blanch and puree spinach.' },
      { step: 2, instruction: 'Sauté onions and add spices.' },
      { step: 3, instruction: 'Add paneer and simmer.' }
    ],
    nutritionInfo: { calories: '340', protein: '14g', fat: '22g', carbs: '20g' }
  },
  {
    _id: 'fallback7',
    name: 'Fish Curry',
    description: 'Tender fish pieces in tangy coconut curry gravy with authentic spices',
    price: 549,
    category: 'non-vegetarian',
    cookTime: '25 mins',
    difficulty: 'medium',
    serves: 2,
    ingredients: [
      { name: 'Fish', quantity: '300', unit: 'g' },
      { name: 'Coconut Milk', quantity: '150', unit: 'ml' },
      { name: 'Tomatoes', quantity: '100', unit: 'g' }
    ],
    spiceMix: 'Fish curry masala',
    recipeSteps: [
      { step: 1, instruction: 'Marinate fish with turmeric.' },
      { step: 2, instruction: 'Make gravy with onions and tomatoes.' },
      { step: 3, instruction: 'Add fish and simmer in coconut milk.' }
    ],
    nutritionInfo: { calories: '380', protein: '28g', fat: '18g', carbs: '16g' }
  },
  {
    _id: 'fallback8',
    name: 'Chana Masala',
    description: 'Spiced chickpea curry in a thick onion-tomato gravy with Punjabi flavors',
    price: 379,
    category: 'vegetarian',
    cookTime: '24 mins',
    difficulty: 'easy',
    serves: 2,
    ingredients: [
      { name: 'Chickpeas', quantity: '200', unit: 'g' },
      { name: 'Onion', quantity: '1', unit: 'large' },
      { name: 'Tomatoes', quantity: '150', unit: 'g' }
    ],
    spiceMix: 'Chana masala blend',
    recipeSteps: [
      { step: 1, instruction: 'Cook chickpeas until tender.' },
      { step: 2, instruction: 'Sauté onions and tomatoes with spices.' },
      { step: 3, instruction: 'Add chickpeas and simmer.' }
    ],
    nutritionInfo: { calories: '340', protein: '14g', fat: '10g', carbs: '48g' }
  },
  {
    _id: 'fallback9',
    name: 'Aloo Gobi',
    description: 'Dry cauliflower and potato curry with aromatic Indian spices',
    price: 349,
    category: 'vegetarian',
    cookTime: '22 mins',
    difficulty: 'easy',
    serves: 2,
    ingredients: [
      { name: 'Potatoes', quantity: '200', unit: 'g' },
      { name: 'Cauliflower', quantity: '200', unit: 'g' },
      { name: 'Onion', quantity: '1', unit: 'medium' }
    ],
    spiceMix: 'Turmeric cumin blend',
    recipeSteps: [
      { step: 1, instruction: 'Cut vegetables evenly.' },
      { step: 2, instruction: 'Sauté with cumin and turmeric.' },
      { step: 3, instruction: 'Cover and cook until tender.' }
    ],
    nutritionInfo: { calories: '220', protein: '4g', fat: '8g', carbs: '32g' }
  },
  {
    _id: 'fallback10',
    name: 'Masala Dosa',
    description: 'Crispy crepe filled with spiced potato filling and sambar',
    price: 429,
    category: 'vegetarian',
    cookTime: '28 mins',
    difficulty: 'medium',
    serves: 2,
    ingredients: [
      { name: 'Dosa Batter', quantity: '200', unit: 'g' },
      { name: 'Potatoes', quantity: '150', unit: 'g' },
      { name: 'Urad Dal', quantity: '50', unit: 'g' }
    ],
    spiceMix: 'Dosa masala blend',
    recipeSteps: [
      { step: 1, instruction: 'Prepare potato filling with spices.' },
      { step: 2, instruction: 'Spread batter on tawa to make dosa.' },
      { step: 3, instruction: 'Add filling and fold. Serve with sambar.' }
    ],
    nutritionInfo: { calories: '320', protein: '8g', fat: '12g', carbs: '46g' }
  }
];

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  await fetchCurrentUser();
  await loadProducts();
  setupEventListeners();
  updateUI();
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

// Load products from API
async function loadProducts() {
  try {
    const response = await fetch(`${API_BASE}/products`, {
      credentials: 'include'
    });
    const data = await response.json();
    if (data.success) {
      allProducts = data.products;
      if (!allProducts || allProducts.length === 0) {
        allProducts = defaultProducts;
      }
      displayProducts(allProducts);
      return;
    }
  } catch (error) {
    console.error('Error loading products:', error);
  }

  // fallback if API fails or returns no data
  allProducts = defaultProducts;
  displayProducts(allProducts);
}

// Display products
function displayProducts(products) {
  mealsGrid.innerHTML = '';
  
  if (products.length === 0) {
    mealsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #636e72;">No meals found</p>';
    return;
  }

  products.forEach((product, index) => {
    const card = document.createElement('div');
    card.className = 'meal-card';
    const gradients = [
      'linear-gradient(135deg, #d4e8d5, #f5f1e8)',
      'linear-gradient(135deg, #f5f1e8, #e8dcc8)',
      'linear-gradient(135deg, #c4d9a8, #a8c98f)',
      'linear-gradient(135deg, #f3ead5, #dfe9d5)',
      'linear-gradient(135deg, #dbe8de, #f7efde)',
      'linear-gradient(135deg, #e9f2e5, #f7edda)'
    ];
    const background = gradients[index % gradients.length];
    
    // Escape HTML to prevent XSS
    const escapedName = escapeHtml(product.name);
    const escapedDescription = escapeHtml(product.description);
    const escapedSpiceMix = escapeHtml(product.spiceMix);
    const escapedCookTime = escapeHtml(product.cookTime);
    const escapedDifficulty = escapeHtml(product.difficulty);
    
    card.innerHTML = `
      <div class="meal-image" style="background: ${background};">
        <div class="meal-image-label">${escapedName}</div>
      </div>
      <div class="meal-content">
        <h3 class="meal-name">${escapedName}</h3>
        <p class="meal-description">${escapedDescription}</p>
        
        <div class="meal-tags">
          <span class="tag">⏱️ ${escapedCookTime}</span>
          <span class="tag">📊 ${escapedDifficulty}</span>
          <span class="tag">👥 Serves ${product.serves}</span>
        </div>

        <div class="meal-inside-box">
          <h4>📦 What's Inside:</h4>
          <ul>
            <li>${product.ingredients.length} Fresh Ingredients</li>
            <li>${escapedSpiceMix}</li>
            <li>Recipe Guide</li>
          </ul>
        </div>

        <div class="meal-footer">
          <div class="meal-price">₹${product.price+" "} </div>
          <div class="meal-buttons">
            <button class="meal-button recipe-btn" onclick="openRecipe('${product._id}')">View Recipe</button>
            <br><button class="meal-button add-cart-btn" onclick="addToCart('${product._id}', ${product.price})">🛒 Add Kit</button>
          </div>
        </div>
      </div>
    `;
    mealsGrid.appendChild(card);
  });
}

// Filter products
function filterProducts(category) {
  currentFilter = category;
  
  if (category === 'all') {
    displayProducts(allProducts);
  } else {
    const filtered = allProducts.filter(p => p.category === category);
    displayProducts(filtered);
  }
}

// Open recipe modal
function openRecipe(productId) {
  const product = allProducts.find(p => p._id === productId);
  if (!product) return;

  document.getElementById('modalRecipeName').textContent = product.name;
  
  // Ingredients - escape HTML
  let ingredientsHTML = '<ul>';
  product.ingredients.forEach(ing => {
    const escapedName = escapeHtml(ing.name);
    const escapedQuantity = escapeHtml(ing.quantity);
    const escapedUnit = escapeHtml(ing.unit);
    ingredientsHTML += `<li><strong>${escapedName}:</strong> ${escapedQuantity} ${escapedUnit}</li>`;
  });
  ingredientsHTML += '</ul>';
  document.getElementById('modalIngredients').innerHTML = ingredientsHTML;

  // Cooking steps - escape HTML
  let stepsHTML = '<ol>';
  product.recipeSteps.forEach(step => {
    const escapedInstruction = escapeHtml(step.instruction);
    stepsHTML += `<li><strong>Step ${step.step}:</strong> ${escapedInstruction}</li>`;
  });
  stepsHTML += '</ol>';
  document.getElementById('modalSteps').innerHTML = stepsHTML;

  // Nutrition - escape HTML
  const nutrition = product.nutritionInfo;
  let nutritionHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
      <div><strong>Calories:</strong> ${escapeHtml(nutrition.calories)}</div>
      <div><strong>Protein:</strong> ${escapeHtml(nutrition.protein)}</div>
      <div><strong>Fat:</strong> ${escapeHtml(nutrition.fat)}</div>
      <div><strong>Carbs:</strong> ${escapeHtml(nutrition.carbs)}</div>
    </div>
  `;
  document.getElementById('modalNutrition').innerHTML = nutritionHTML;

  recipeModal.classList.add('show');
}

// Close modal
function closeRecipeModal() {
  recipeModal.classList.remove('show');
}

// Add to cart
function addToCart(productId, price) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  // Find product from allProducts to get the name safely
  const product = allProducts.find(p => p._id === productId);
  if (!product) {
    showNotification('Product not found');
    return;
  }
  
  const existingItem = cart.find(item => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      productId,
      productName: product.name,
      price,
      quantity: 1
    });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  showNotification(`${product.name} added to cart! 🎉`);
}

// Update cart count
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountAll.forEach(el => el.textContent = totalItems);
}

// Update UI
function updateUI() {
  updateCartCount();
  
  if (currentUser) {
    authBtn.textContent = `👤 ${currentUser.username}`;
    authBtn.onclick = (e) => {
      e.preventDefault();
      showUserMenu();
    };
    
    // Remove existing admin link if any
    const existingAdminLink = document.querySelector('a[href="/admin"]');
    if (existingAdminLink) {
      existingAdminLink.parentElement.remove();
    }
    
    // Add admin link if user is admin
    if (currentUser.role === 'admin') {
      const adminLink = document.createElement('li');
      adminLink.innerHTML = '<a href="/admin" class="nav-link">Admin</a>';
      const navbarMenu = document.querySelector('.navbar-menu');
      // Insert before the auth button
      navbarMenu.insertBefore(adminLink, navbarMenu.lastElementChild);
    }
  } else {
    authBtn.textContent = 'Login';
    authBtn.onclick = () => window.location.href = '/auth';
    
    // Remove admin link if user logs out
    const existingAdminLink = document.querySelector('a[href="/admin"]');
    if (existingAdminLink) {
      existingAdminLink.parentElement.remove();
    }
  }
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

// Show user menu
function showUserMenu() {
  const menu = confirm(`${currentUser.username}\n\nLogout?`);
  if (menu) {
    logout();
  }
}

// Logout
async function logout() {
  try {
    const response = await fetch(`${API_BASE}/auth/logout`, { method: 'POST' });
    if (response.ok) {
      currentUser = null;
      localStorage.removeItem('userId');
      updateUI();
      showNotification('Logged out successfully');
      setTimeout(() => window.location.reload(), 500);
    }
  } catch (error) {
    console.error('Logout error:', error);
  }
}

// Setup event listeners
function setupEventListeners() {
  // Filter buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterProducts(btn.dataset.filter);
    });
  });

  // Modal close
  closeModal.addEventListener('click', closeRecipeModal);
  recipeModal.addEventListener('click', (e) => {
    if (e.target === recipeModal) closeRecipeModal();
  });

  // Hamburger menu
  hamburger.addEventListener('click', () => {
    navbarMenu.classList.toggle('active');
  });

  // Close menu when clicking a link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navbarMenu.classList.remove('active');
    });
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

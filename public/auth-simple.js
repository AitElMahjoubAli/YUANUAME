// ==================== AUTHENTICATION SYSTEM ====================

let currentUser = null;

// Check if user is logged in
async function checkAuth() {
  try {
    const response = await fetch('/api/auth/me');
    const data = await response.json();
    
    console.log('Auth check response:', data);
    
    if (data.user) {
      currentUser = data.user;
      updateAuthUI();
      return true;
    }
    return false;
  } catch (error) {
    console.error('Auth check error:', error);
    return false;
  }
}

// Login user
async function login(email, password) {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Erreur lors de la connexion');
    }

    currentUser = data.user;
    updateAuthUI();
    return data;
  } catch (error) {
    throw error;
  }
}

// Register user
async function register(name, email, password) {
  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Erreur lors de l\\'inscription');
    }

    return data;
  } catch (error) {
    throw error;
  }
}

// Logout user
async function logout() {
  try {
    await fetch('/api/auth/logout', {
      method: 'POST'
    });
    currentUser = null;
    updateAuthUI();
    showNotification('Déconnexion réussie', 'success');
  } catch (error) {
    console.error('Logout error:', error);
    showNotification('Erreur lors de la déconnexion', 'error');
  }
}

// ==================== ORDER SYSTEM ====================

// Get user orders
async function getUserOrders() {
  try {
    const response = await fetch('/api/orders');
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Erreur lors de la récupération des commandes');
    }

    return data.orders;
  } catch (error) {
    throw error;
  }
}

// ==================== UI UPDATE ====================

function updateAuthUI() {
  const authButton = document.getElementById('auth-button');
  const userMenu = document.getElementById('user-menu');

  console.log('updateAuthUI called');
  console.log('currentUser:', currentUser);
  console.log('authButton:', authButton);
  console.log('userMenu:', userMenu);

  if (!authButton) {
    console.error('Auth button not found!');
    return;
  }

  if (currentUser) {
    // User is logged in
    console.log('User is logged in, showing avatar');
    
    if (userMenu) {
      userMenu.classList.remove('hidden');
    }
    
    // Update auth button with avatar
    authButton.innerHTML = `
      <div class="user-avatar">
        ${currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
      </div>
    `;
    authButton.title = currentUser.name || currentUser.email;
  } else {
    // User is not logged in
    console.log('User is not logged in, showing icon');
    
    if (userMenu) {
      userMenu.classList.add('hidden');
    }
    
    // Update auth button with icon
    authButton.innerHTML = `
      <i class="fas fa-user"></i>
    `;
    authButton.title = 'Se connecter / S\\'inscrire';
  }
}

// Update profile display
function updateProfileDisplay() {
  if (!currentUser) return;

  const avatarDisplay = document.getElementById('profile-avatar-display');
  const nameDisplay = document.getElementById('profile-name-display');
  const emailDisplay = document.getElementById('profile-email-display');
  const phoneDisplay = document.getElementById('profile-phone');
  const addressDisplay = document.getElementById('profile-address');
  const cityDisplay = document.getElementById('profile-city');

  if (avatarDisplay) {
    avatarDisplay.textContent = currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U';
  }
  if (nameDisplay) {
    nameDisplay.textContent = currentUser.name || 'Utilisateur';
  }
  if (emailDisplay) {
    emailDisplay.textContent = currentUser.email;
  }
  if (phoneDisplay) {
    phoneDisplay.textContent = currentUser.phone || 'Non renseigné';
  }
  if (addressDisplay) {
    addressDisplay.textContent = currentUser.address || 'Non renseignée';
  }
  if (cityDisplay) {
    cityDisplay.textContent = currentUser.city || 'Non renseignée';
  }
}

// ==================== LOAD USER ORDERS ====================

function loadUserOrders() {
  const ordersContainer = document.getElementById('orders-container');
  const ordersLoading = document.getElementById('orders-loading');

  if (ordersLoading) {
    ordersLoading.style.display = 'block';
  }

  if (ordersContainer) {
    ordersContainer.innerHTML = '';
  }

  getUserOrders()
    .then(orders => {
      if (ordersLoading) {
        ordersLoading.style.display = 'none';
      }

      if (!orders || orders.length === 0) {
        if (ordersContainer) {
          ordersContainer.innerHTML = `
            <div class="no-orders">
              <i class="fas fa-shopping-bag"></i>
              <p>Aucune commande pour le moment</p>
            </div>
          `;
        }
        return;
      }

      orders.forEach(order => {
        const orderElement = document.createElement('div');
        orderElement.className = 'order-item';
        orderElement.innerHTML = `
          <div class="order-header">
            <div class="order-number">Commande #${order.id.slice(-8).toUpperCase()}</div>
            <div class="order-status status-${order.status}">${getOrderStatusText(order.status)}</div>
          </div>
          <div class="order-details">
            <div class="order-date">${new Date(order.createdAt).toLocaleDateString('fr-FR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</div>
            <div class="order-total">${Math.round(order.finalTotal)} DH ${order.discount > 0 ? `(promo ${order.discount}%)` : ''}</div>
          </div>
        `;
        ordersContainer.appendChild(orderElement);
      });
    })
    .catch(error => {
      console.error('Load orders error:', error);
      if (ordersLoading) {
        ordersLoading.style.display = 'none';
      }
      if (ordersContainer) {
        ordersContainer.innerHTML = `
          <div class="error-message">
            Erreur lors du chargement des commandes
          </div>
        `;
      }
    });
}

function getOrderStatusText(status) {
  const statusMap = {
    'pending': 'En attente',
    'confirmed': 'Confirmée',
    'shipped': 'Expédiée',
    'delivered': 'Livrée',
    'cancelled': 'Annulée'
  };
  return statusMap[status] || status;
}

// ==================== AUTH MODALS ====================

function showLoginModal() {
  const modal = document.getElementById('login-modal');
  const overlay = document.getElementById('overlay');
  if (modal && overlay) {
    modal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function showRegisterModal() {
  const modal = document.getElementById('register-modal');
  const overlay = document.getElementById('overlay');
  if (modal && overlay) {
    modal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeAuthModals() {
  const loginModal = document.getElementById('login-modal');
  const registerModal = document.getElementById('register-modal');
  const overlay = document.getElementById('overlay');

  if (loginModal) loginModal.classList.remove('active');
  if (registerModal) registerModal.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = 'auto';
}

// ==================== PROFILE MODAL ====================

function showUserProfile() {
  const modal = document.getElementById('profile-modal');
  const overlay = document.getElementById('overlay');

  if (modal && overlay) {
    modal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Update profile display
    updateProfileDisplay();

    // Load user orders
    loadUserOrders();
  }
}

function closeUserProfile() {
  const modal = document.getElementById('profile-modal');
  const overlay = document.getElementById('overlay');

  if (modal) modal.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = 'auto';
}

// ==================== INITIALIZE ====================

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM Content Loaded');
  
  // Check auth on load
  checkAuth();

  // Setup auth button click handler
  const authButton = document.getElementById('auth-button');
  console.log('Auth button element:', authButton);
  
  if (authButton) {
    authButton.addEventListener('click', () => {
      console.log('Auth button clicked!');
      console.log('Current user:', currentUser);
      
      if (currentUser) {
        // User is logged in - show profile
        console.log('Showing user profile');
        showUserProfile();
      } else {
        // User is not logged in - show login modal
        console.log('Showing login modal');
        showLoginModal();
      }
    });
    console.log('Auth button event listener attached');
  } else {
    console.error('Auth button not found!');
  }

  // Setup login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email')?.value;
      const password = document.getElementById('login-password')?.value;
      const errorElement = document.getElementById('login-error');

      if (!email || !password) {
        if (errorElement) errorElement.textContent = 'Veuillez remplir tous les champs';
        return;
      }

      try {
        await login(email, password);
        showNotification('Connexion réussie !', 'success');
        closeAuthModals();
      } catch (error) {
        if (errorElement) errorElement.textContent = error.message;
      }
    });
  }

  // Setup register form
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('register-name')?.value;
      const email = document.getElementById('register-email')?.value;
      const password = document.getElementById('register-password')?.value;
      const confirmPassword = document.getElementById('register-confirm-password')?.value;
      const errorElement = document.getElementById('register-error');

      if (!name || !email || !password || !confirmPassword) {
        if (errorElement) errorElement.textContent = 'Veuillez remplir tous les champs';
        return;
      }

      if (password !== confirmPassword) {
        if (errorElement) errorElement.textContent = 'Les mots de passe ne correspondent pas';
        return;
      }

      if (password.length < 6) {
        if (errorElement) errorElement.textContent = 'Le mot de passe doit contenir au moins 6 caractères';
        return;
      }

      try {
        await register(name, email, password);
        showNotification('Compte créé avec succès !', 'success');
        closeAuthModals();
      } catch (error) {
        if (errorElement) errorElement.textContent = error.message;
      }
    });
  }

  // Setup close buttons
  const closeButtons = document.querySelectorAll('.close-modal-btn');
  closeButtons.forEach(button => {
    button.addEventListener('click', () => {
      closeAuthModals();
      closeUserProfile();
    });
  });

  // Setup switch between login and register
  const showRegisterBtn = document.getElementById('show-register-btn');
  const showLoginBtn = document.getElementById('show-login-btn');

  if (showRegisterBtn) {
    showRegisterBtn.addEventListener('click', () => {
      closeAuthModals();
      showRegisterModal();
    });
  }

  if (showLoginBtn) {
    showLoginBtn.addEventListener('click', () => {
      closeAuthModals();
      showLoginModal();
    });
  }

  // Setup logout button
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }

  // Setup profile button
  const profileBtn = document.getElementById('profile-btn');
  if (profileBtn) {
    profileBtn.addEventListener('click', () => {
      showUserProfile();
    });
  }
});

// Make functions available globally for onclick handlers
window.login = login;
window.register = register;
window.logout = logout;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.showLoginModal = showLoginModal;
window.showRegisterModal = showRegisterModal;
window.closeAuthModals = closeAuthModals;
window.showUserProfile = showUserProfile;
window.closeUserProfile = closeUserProfile;

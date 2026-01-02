// ==================== SIMPLE AUTH SYSTEM - FIXED VERSION ====================
// Fixed: user menu hidden by default, corrected logic, added visibility checks

var currentUser = null;

// Debug log
console.log('=== AUTH SYSTEM LOADING ===');

// Initialize on DOM load (wait for all elements)
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== DOM CONTENT LOADED ===');
    
    // Hide user menu by default
    var userMenu = document.getElementById('user-menu');
    if (userMenu) {
        console.log('Hiding user menu by default');
        userMenu.style.display = 'none';
        userMenu.style.visibility = 'hidden';
        userMenu.style.opacity = '0';
    }
    
    // Check auth on load
    checkAuth();
});

// Auth button click
var authButton = document.getElementById('auth-button');
if (authButton) {
    authButton.addEventListener('click', function(e) {
        e.stopPropagation();
        console.log('=== AUTH BUTTON CLICKED ===');
        console.log('Current user:', currentUser);
        
        var userMenu = document.getElementById('user-menu');
        var loginModal = document.getElementById('login-modal');
        var overlay = document.getElementById('overlay');
        
        if (!userMenu) {
            alert('Menu utilisateur non trouvé!');
            return;
        }
        
        console.log('Elements:', {
            userMenu: !!userMenu,
            loginModal: !!loginModal,
            overlay: !!overlay
        });
        
        if (loginModal) {
            var isLoginOpen = loginModal.style.display === 'block' || loginModal.style.display === '';
            console.log('Is login open:', isLoginOpen);
            
            if (isLoginOpen) {
                // Close login modal if open
                console.log('Closing login modal');
                loginModal.style.display = 'none';
                if (overlay) overlay.style.display = 'none';
                document.body.style.overflow = 'auto';
                return;
            }
        }
        
        if (currentUser) {
            // Toggle user menu if logged in
            console.log('User is logged in, toggling menu');
            userMenu.style.display = userMenu.style.display === 'block' ? 'none' : 'block';
            userMenu.style.visibility = 'visible';
            userMenu.style.opacity = '1';
        } else {
            // Show login modal if not logged in
            console.log('User is NOT logged in, showing login modal');
            loginModal.style.display = 'block';
            if (overlay) overlay.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    });
}

// Close modals
document.querySelectorAll('.close-modal-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
        console.log('Close button clicked');
        document.getElementById('login-modal').style.display = 'none';
        document.getElementById('register-modal').style.display = 'none';
        document.getElementById('profile-modal').style.display = 'none';
        document.getElementById('overlay').style.display = 'none';
        document.body.style.overflow = 'auto';
    });
});

// Login form
var loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('=== LOGIN FORM SUBMITTED ===');
        
        var email = document.getElementById('login-email') ? document.getElementById('login-email').value : '';
        var password = document.getElementById('login-password') ? document.getElementById('login-password').value : '';
        var errorElement = document.getElementById('login-error');
        
        console.log('Form data:', { email: email, passwordLength: password.length });
        
        if (!email || !password) {
            console.log('Validation failed: missing fields');
            if (errorElement) errorElement.textContent = 'Veuillez remplir tous les champs';
            return;
        }
        
        var data = {
            email: email,
            password: password
        };
        
        console.log('Sending login request...');
        
        fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(function(response) {
            console.log('Login response status:', response.status);
            return response.json();
        })
        .then(function(data) {
            console.log('Login response data:', data);
            
            if (data.error) {
                if (errorElement) errorElement.textContent = data.error;
            } else {
                alert('Connexion réussie !');
                location.reload();
            }
        })
        .catch(function(error) {
            console.error('Login error:', error);
            if (errorElement) errorElement.textContent = 'Erreur de connexion';
        });
    });
}

// Register form
var registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('=== REGISTER FORM SUBMITTED ===');
        
        var name = document.getElementById('register-name') ? document.getElementById('register-name').value : '';
        var email = document.getElementById('register-email') ? document.getElementById('register-email').value : '';
        var password = document.getElementById('register-password') ? document.getElementById('register-password').value : '';
        var confirmPassword = document.getElementById('register-confirm-password') ? document.getElementById('register-confirm-password').value : '';
        var errorElement = document.getElementById('register-error');
        
        console.log('Form data:', { name: name, email: email, passwordLength: password.length });
        
        if (!name || !email || !password || !confirmPassword) {
            console.log('Validation failed: missing fields');
            if (errorElement) errorElement.textContent = 'Veuillez remplir tous les champs';
            return;
        }
        
        if (password !== confirmPassword) {
            console.log('Validation failed: passwords do not match');
            if (errorElement) errorElement.textContent = 'Les mots de passe ne correspondent pas';
            return;
        }
        
        if (password.length < 6) {
            console.log('Validation failed: password too short');
            if (errorElement) errorElement.textContent = 'Le mot de passe doit contenir au moins 6 caractères';
            return;
        }
        
        var data = {
            name: name,
            email: email,
            password: password
        };
        
        console.log('Sending register request...');
        
        fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(function(response) {
            console.log('Register response status:', response.status);
            return response.json();
        })
        .then(function(data) {
            console.log('Register response data:', data);
            
            if (data.error) {
                if (errorElement) errorElement.textContent = data.error;
            } else {
                alert('Compte créé avec succès !');
                location.reload();
            }
        })
        .catch(function(error) {
            console.error('Register error:', error);
            if (errorElement) errorElement.textContent = 'Erreur lors de l\'inscription';
        });
    });
}

// Switch between login and register
var showRegisterBtn = document.getElementById('show-register-btn');
if (showRegisterBtn) {
    showRegisterBtn.addEventListener('click', function() {
        console.log('Show register btn clicked');
        document.getElementById('login-modal').style.display = 'none';
        document.getElementById('register-modal').style.display = 'block';
    });
}

var showLoginBtn = document.getElementById('show-login-btn');
if (showLoginBtn) {
    showLoginBtn.addEventListener('click', function() {
        console.log('Show login btn clicked');
        document.getElementById('register-modal').style.display = 'none';
        document.getElementById('login-modal').style.display = 'block';
    });
}

// Profile button
var profileBtn = document.getElementById('profile-btn');
if (profileBtn) {
    profileBtn.addEventListener('click', function() {
        console.log('Profile button clicked');
        
        var profileModal = document.getElementById('profile-modal');
        var overlay = document.getElementById('overlay');
        
        if (profileModal && overlay) {
            profileModal.style.display = 'block';
            overlay.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Close user menu
            var userMenu = document.getElementById('user-menu');
            if (userMenu) {
                userMenu.style.display = 'none';
                userMenu.style.visibility = 'hidden';
                userMenu.style.opacity = '0';
            }
            
            // Load user orders
            loadUserOrders();
        }
    });
}

// Logout button
var logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
        console.log('Logout button clicked');
        
        fetch('/api/auth/logout', {
            method: 'POST'
        })
        .then(function(response) {
            console.log('Logout response:', response.status);
            return response.json();
        })
        .then(function(data) {
            console.log('Logout success:', data);
            alert('Déconnexion réussie !');
            location.reload();
        })
        .catch(function(error) {
            console.error('Logout error:', error);
            alert('Erreur lors de la déconnexion');
        });
    });
}

// Load user orders
function loadUserOrders() {
    console.log('=== LOADING USER ORDERS ===');
    
    var ordersContainer = document.getElementById('orders-container');
    var ordersLoading = document.getElementById('orders-loading');
    
    if (ordersLoading) {
        ordersLoading.style.display = 'block';
    }
    
    if (ordersContainer) {
        ordersContainer.innerHTML = '';
    }
    
    fetch('/api/orders')
        .then(function(response) {
            console.log('Orders response status:', response.status);
            return response.json();
        })
        .then(function(data) {
            console.log('Orders data:', data);
            
            if (ordersLoading) {
                ordersLoading.style.display = 'none';
            }
            
            if (!data.orders || data.orders.length === 0) {
                console.log('No orders found');
                if (ordersContainer) {
                    ordersContainer.innerHTML = '<div class="no-orders"><i class="fas fa-shopping-bag"></i><p>Aucune commande pour le moment</p></div>';
                }
                return;
            }
            
            console.log('Found ' + data.orders.length + ' orders');
            
            data.orders.forEach(function(order) {
                var orderElement = document.createElement('div');
                orderElement.className = 'order-item';
                orderElement.innerHTML = '<div class="order-header"><div class="order-number">Commande #' + order.id.slice(-8).toUpperCase() + '</div><div class="order-status status-' + order.status + '">' + getOrderStatusText(order.status) + '</div></div><div class="order-details"><div class="order-date">' + new Date(order.createdAt).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }) + '</div><div class="order-total">' + Math.round(order.finalTotal) + ' DH ' + (order.discount > 0 ? '(promo ' + order.discount + '%)' : '') + '</div></div>';
                ordersContainer.appendChild(orderElement);
            });
        })
        .catch(function(error) {
            console.error('Load orders error:', error);
            if (ordersLoading) {
                ordersLoading.style.display = 'none';
            }
            if (ordersContainer) {
                ordersContainer.innerHTML = '<div class="error-message">Erreur lors du chargement des commandes</div>';
            }
        });
}

function getOrderStatusText(status) {
    var statusMap = {
        'pending': 'En attente',
        'confirmed': 'Confirmée',
        'shipped': 'Expédiée',
        'delivered': 'Livrée',
        'cancelled': 'Annulée'
    };
    return statusMap[status] || status;
}

// Check auth on page load
function checkAuth() {
    console.log('=== CHECKING AUTH ===');
    
    fetch('/api/auth/me')
        .then(function(response) {
            console.log('Auth check status:', response.status);
            return response.json();
        })
        .then(function(data) {
            console.log('Auth check data:', data);
            
            if (data.user) {
                console.log('User is logged in:', data.user);
                currentUser = data.user;
                updateAuthUI();
            } else {
                console.log('User is NOT logged in');
                // Ensure user menu is hidden
                var userMenu = document.getElementById('user-menu');
                if (userMenu) {
                    userMenu.style.display = 'none';
                    userMenu.style.visibility = 'hidden';
                    userMenu.style.opacity = '0';
                }
            }
        })
        .catch(function(error) {
            console.error('Auth check error:', error);
        });
}

// Update auth UI
function updateAuthUI() {
    console.log('=== UPDATING AUTH UI ===');
    console.log('Current user:', currentUser);
    
    var authButton = document.getElementById('auth-button');
    var userMenu = document.getElementById('user-menu');
    
    if (!authButton) {
        console.error('Auth button not found!');
        return;
    }
    
    if (currentUser) {
        console.log('Updating UI for logged in user');
        
        // Show user menu
        if (userMenu) {
            userMenu.style.display = 'block';
            userMenu.style.visibility = 'visible';
            userMenu.style.opacity = '1';
        }
        
        // Update auth button with avatar
        var initial = currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U';
        authButton.innerHTML = '<div class="user-avatar">' + initial + '</div>';
        authButton.title = currentUser.name || currentUser.email;
    } else {
        console.log('Updating UI for logged out user');
        
        // Hide user menu
        if (userMenu) {
            userMenu.style.display = 'none';
            userMenu.style.visibility = 'hidden';
            userMenu.style.opacity = '0';
        }
        
        // Update auth button with icon
        authButton.innerHTML = '<i class="fas fa-user"></i>';
        authButton.title = 'Se connecter / S\'inscrire';
    }
}

// Check if elements exist
window.addEventListener('load', function() {
    console.log('=== CHECKING ELEMENTS ===');
    
    console.log('Auth button:', !!document.getElementById('auth-button'));
    console.log('User menu:', !!document.getElementById('user-menu'));
    console.log('Login modal:', !!document.getElementById('login-modal'));
    console.log('Register modal:', !!document.getElementById('register-modal'));
    console.log('Profile modal:', !!document.getElementById('profile-modal'));
    console.log('Overlay:', !!document.getElementById('overlay'));
    console.log('Login form:', !!document.getElementById('login-form'));
    console.log('Register form:', !!document.getElementById('register-form'));
    console.log('Showcase section:', !!document.getElementById('showcase'));
    console.log('Gallery section:', !!document.querySelector('.product-gallery-section'));
    console.log('Main content:', !!document.getElementById('main-content'));
});

console.log('=== AUTH SYSTEM READY ===');

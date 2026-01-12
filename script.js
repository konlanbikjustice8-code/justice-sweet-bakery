// Justice Sweet Bakery - Main Application

// Database
const bakeryProducts = [
    {
        id: 1,
        name: "Justice Brownies",
        description: "Rich, fudgy brownies that deliver sweet justice",
        price: 4.50,
        icon: "fas fa-gavel",
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Courtroom Cookies",
        description: "Classic chocolate chip cookies, always in session",
        price: 3.75,
        icon: "fas fa-balance-scale",
        badge: "Popular"
    },
    {
        id: 3,
        name: "Verdict Cupcakes",
        description: "Moist cupcakes with creamy frosting verdict",
        price: 4.25,
        icon: "fas fa-scroll",
        badge: "New"
    },
    {
        id: 4,
        name: "Judgment Day Donuts",
        description: "Glazed donuts that make every day judgment day",
        price: 3.50,
        icon: "fas fa-landmark",
        badge: "Sweet"
    },
    {
        id: 5,
        name: "Testimony Tarts",
        description: "Fruit tarts that speak for themselves",
        price: 5.00,
        icon: "fas fa-comments",
        badge: "Fresh"
    },
    {
        id: 6,
        name: "Final Ruling Cake",
        description: "Decadent chocolate cake - the final delicious ruling",
        price: 28.00,
        icon: "fas fa-crown",
        badge: "Premium"
    },
    {
        id: 7,
        name: "Evidence Eclairs",
        description: "Cream-filled pastries that are proof of deliciousness",
        price: 4.75,
        icon: "fas fa-folder-open",
        badge: "French"
    },
    {
        id: 8,
        name: "Settlement Scones",
        description: "Buttery scones that satisfy all parties",
        price: 3.25,
        icon: "fas fa-handshake",
        badge: "British"
    }
];

// Application State
const state = {
    cart: [],
    currentUser: null,
    users: JSON.parse(localStorage.getItem('justiceUsers')) || [],
    deliveryFee: 3.99
};

// DOM Elements
const elements = {
    // Auth Elements
    loginModal: document.getElementById('loginModal'),
    registerModal: document.getElementById('registerModal'),
    loginForm: document.getElementById('loginForm'),
    registerForm: document.getElementById('registerForm'),
    showRegister: document.getElementById('showRegister'),
    showLogin: document.getElementById('showLogin'),
    
    // Main Website Elements
    mainWebsite: document.getElementById('mainWebsite'),
    userName: document.getElementById('userName'),
    logoutBtn: document.getElementById('logoutBtn'),
    
    // Product Elements
    productGrid: document.getElementById('productGrid'),
    
    // Cart Elements
    cartIcon: document.getElementById('cartIcon'),
    cartCount: document.getElementById('cartCount'),
    cartItems: document.getElementById('cartItems'),
    subtotal: document.getElementById('subtotal'),
    totalAmount: document.getElementById('totalAmount'),
    clearCart: document.getElementById('clearCart'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    
    // Checkout Elements
    checkoutModal: document.getElementById('checkoutModal'),
    orderForm: document.getElementById('orderForm'),
    orderReview: document.getElementById('orderReview'),
    closeModal: document.querySelector('.close')
};

// Initialize Application
function initApp() {
    loadCartFromStorage();
    setupEventListeners();
    checkAutoLogin();
}

// Check if user is already logged in
function checkAutoLogin() {
    const savedUser = localStorage.getItem('justiceCurrentUser');
    if (savedUser) {
        state.currentUser = JSON.parse(savedUser);
        showMainWebsite();
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Auth Listeners
    elements.loginForm.addEventListener('submit', handleLogin);
    elements.registerForm.addEventListener('submit', handleRegister);
    elements.showRegister?.addEventListener('click', showRegisterModal);
    elements.showLogin?.addEventListener('click', showLoginModal);
    
    // User Actions
    elements.logoutBtn?.addEventListener('click', handleLogout);
    
    // Cart Actions
    elements.cartIcon?.addEventListener('click', () => {
        document.querySelector('.cart-section').scrollIntoView({ behavior: 'smooth' });
    });
    
    elements.clearCart?.addEventListener('click', clearCart);
    elements.checkoutBtn?.addEventListener('click', showCheckoutModal);
    
    // Checkout Modal
    elements.closeModal?.addEventListener('click', () => {
        elements.checkoutModal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === elements.checkoutModal) {
            elements.checkoutModal.style.display = 'none';
        }
    });
    
    elements.orderForm?.addEventListener('submit', handleOrderSubmit);
}

// Auth Functions
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Simple validation
    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Find user
    const user = state.users.find(u => u.email === email && u.password === password);
    
    if (user) {
        state.currentUser = user;
        localStorage.setItem('justiceCurrentUser', JSON.stringify(user));
        showMainWebsite();
        showMessage(`Welcome back, ${user.name}!`, 'success');
    } else {
        showMessage('Invalid email or password', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    
    // Validation
    if (!name || !email || !phone || !password) {
        showMessage('Please fill in all required fields', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match', 'error');
        return;
    }
    
    // Check if user already exists
    if (state.users.some(u => u.email === email)) {
        showMessage('Email already registered', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        password,
        joined: new Date().toLocaleDateString()
    };
    
    state.users.push(newUser);
    localStorage.setItem('justiceUsers', JSON.stringify(state.users));
    
    state.currentUser = newUser;
    localStorage.setItem('justiceCurrentUser', JSON.stringify(newUser));
    
    showMainWebsite();
    showMessage(`Welcome to Justice Sweet Bakery, ${name}!`, 'success');
}

function handleLogout() {
    state.currentUser = null;
    localStorage.removeItem('justiceCurrentUser');
    
    elements.loginModal.style.display = 'flex';
    elements.mainWebsite.style.display = 'none';
    
    // Reset forms
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();
    
    showMessage('Successfully logged out', 'success');
}

function showRegisterModal(e) {
    e.preventDefault();
    elements.loginModal.style.display = 'none';
    elements.registerModal.style.display = 'flex';
}

function showLoginModal(e) {
    e.preventDefault();
    elements.registerModal.style.display = 'none';
    elements.loginModal.style.display = 'flex';
}

// Main Website Functions
function showMainWebsite() {
    elements.loginModal.style.display = 'none';
    elements.registerModal.style.display = 'none';
    elements.mainWebsite.style.display = 'block';
    
    // Update user info
    if (state.currentUser) {
        elements.userName.textContent = state.currentUser.name.split(' ')[0];
        document.getElementById('name').value = state.currentUser.name;
        document.getElementById('phone').value = state.currentUser.phone;
    }
    
    renderProducts();
    updateCartUI();
}

// Product Functions
function renderProducts() {
    elements.productGrid.innerHTML = '';
    
    bakeryProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-img">
                <i class="${product.icon}"></i>
            </div>
            <div class="product-info">
                <h3>
                    ${product.name}
                    ${product.badge ? `<span class="badge">${product.badge}</span>` : ''}
                </h3>
                <p>${product.description}</p>
                <div class="product-price">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    <button class="add-btn" data-id="${product.id}">
                        <i class="fas fa-gavel"></i> Order
                    </button>
                </div>
            </div>
        `;
        
        elements.productGrid.appendChild(productCard);
    });
    
    // Add event listeners to add buttons
    document.querySelectorAll('.add-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('.add-btn').dataset.id);
            addToCart(productId);
        });
    });
}

// Cart Functions
function addToCart(productId) {
    const product = bakeryProducts.find(p => p.id === productId);
    
    if (!product) return;
    
    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCartToStorage();
    updateCartUI();
    showMessage(`${product.name} added to your order docket!`);
}

function updateCartUI() {
    // Update cart count
    const itemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.textContent = itemCount;
    
    // Update cart items display
    if (state.cart.length === 0) {
        elements.cartItems.innerHTML = '<p class="empty-cart">Your order docket is empty. Add some sweet justice!</p>';
        elements.subtotal.textContent = '0.00';
        elements.totalAmount.textContent = state.deliveryFee.toFixed(2);
    } else {
        elements.cartItems.innerHTML = '';
        let subtotal = 0;
        
        state.cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p class="price">$${item.price.toFixed(2)} each</p>
                </div>
                <div class="item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn increase" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-btn" data-id="${item.id}">Remove</button>
                </div>
            `;
            
            elements.cartItems.appendChild(cartItem);
        });
        
        // Add event listeners to cart controls
        document.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                const isIncrease = e.target.classList.contains('increase');
                updateCartQuantity(id, isIncrease);
            });
        });
        
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                removeFromCart(id);
            });
        });
        
        elements.subtotal.textContent = subtotal.toFixed(2);
        const total = subtotal + state.deliveryFee;
        elements.totalAmount.textContent = total.toFixed(2);
    }
}

function updateCartQuantity(productId, increase) {
    const item = state.cart.find(item => item.id === productId);
    
    if (!item) return;
    
    if (increase) {
        item.quantity += 1;
    } else {
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            removeFromCart(productId);
            return;
        }
    }
    
    saveCartToStorage();
    updateCartUI();
}

function removeFromCart(productId) {
    const itemIndex = state.cart.findIndex(item => item.id === productId);
    
    if (itemIndex === -1) return;
    
    const itemName = state.cart[itemIndex].name;
    state.cart.splice(itemIndex, 1);
    
    saveCartToStorage();
    updateCartUI();
    showMessage(`${itemName} removed from your order`);
}

function clearCart() {
    if (state.cart.length === 0) {
        showMessage('Your cart is already empty', 'error');
        return;
    }
    
    if (confirm('Are you sure you want to clear your entire order?')) {
        state.cart = [];
        saveCartToStorage();
        updateCartUI();
        showMessage('Order docket cleared');
    }
}

// Storage Functions
function saveCartToStorage() {
    if (state.currentUser) {
        localStorage.setItem(`justiceCart_${state.currentUser.id}`, JSON.stringify(state.cart));
    }
}

function loadCartFromStorage() {
    if (state.currentUser) {
        const savedCart = localStorage.getItem(`justiceCart_${state.currentUser.id}`);
        if (savedCart) {
            state.cart = JSON.parse(savedCart);
        }
    }
}

// Checkout Functions
function showCheckoutModal() {
    if (state.cart.length === 0) {
        showMessage('Add items to your order first', 'error');
        return;
    }
    
    // Update order review
    let reviewHTML = '';
    let subtotal = 0;
    
    state.cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        reviewHTML += `
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span>${item.name} x ${item.quantity}</span>
                <span>$${itemTotal.toFixed(2)}</span>
            </div>
        `;
    });
    
    reviewHTML += `
        <div style="border-top: 1px solid #ddd; margin-top: 10px; padding-top: 10px;">
            <div style="display: flex; justify-content: space-between;">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
                <span>Delivery:</span>
                <span>$${state.deliveryFee.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-weight: bold; margin-top: 8px;">
                <span>Total:</span>
                <span>$${(subtotal + state.deliveryFee).toFixed(2)}</span>
            </div>
        </div>
    `;
    
    elements.orderReview.innerHTML = reviewHTML;
    elements.checkoutModal.style.display = 'flex';
}

function handleOrderSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const instructions = document.getElementById('instructions').value.trim();
    
    if (!name || !phone || !address) {
        showMessage('Please fill in all required fields', 'error');
        return;
    }
    
    // Create order summary
    let orderSummary = `
        🎉 ORDER CONFIRMED! 🎉\n\n
        ===== JUSTICE SWEET BAKERY =====\n
        Customer: ${name}\n
        Phone: ${phone}\n
        Address: ${address}\n
        ${instructions ? `Instructions: ${instructions}\n` : ''}
        \n===== YOUR ORDER =====\n`;
    
    let subtotal = 0;
    state.cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        orderSummary += `• ${item.name} x ${item.quantity} = $${itemTotal.toFixed(2)}\n`;
    });
    
    const total = subtotal + state.deliveryFee;
    
    orderSummary += `
        \nSubtotal: $${subtotal.toFixed(2)}
        Delivery: $${state.deliveryFee.toFixed(2)}
        TOTAL: $${total.toFixed(2)}
        \n⏰ Estimated Delivery: 30-45 minutes
        \nThank you for choosing Justice Sweet Bakery!
        May justice always be sweet! 🍰⚖️
    `;
    
    // Show confirmation
    alert(orderSummary);
    
    // Reset cart
    state.cart = [];
    saveCartToStorage();
    updateCartUI();
    
    // Close modal and reset form
    elements.checkoutModal.style.display = 'none';
    elements.orderForm.reset();
    
    // Restore user info
    if (state.currentUser) {
        document.getElementById('name').value = state.currentUser.name;
        document.getElementById('phone').value = state.currentUser.phone;
    }
    
    showMessage('Order placed successfully! Delivery on the way! 🚚');
}

// Utility Functions
function showMessage(text, type = 'success') {
    // Remove existing message
    const existingMsg = document.querySelector('.message');
    if (existingMsg) existingMsg.remove();
    
    // Create message element
    const message = document.createElement('div');
    message.className = `message ${type === 'error' ? 'error' : ''}`;
    message.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : 'check-circle'}"></i>
        <span>${text}</span>
    `;
    
    document.body.appendChild(message);
    
    // Remove after 4 seconds
    setTimeout(() => {
        message.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => message.remove(), 300);
    }, 4000);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', initApp);

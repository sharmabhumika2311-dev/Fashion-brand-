// script.js

// Wishlist functionality
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

function updateWishlistDisplay() {
    const wishlistContainer = document.getElementById('wishlist-items');
    if (wishlistContainer) {
        wishlistContainer.innerHTML = '';
        wishlist.forEach(item => {
            const productDiv = document.createElement('div');
            productDiv.className = 'product';
            productDiv.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>${item.price}</p>
                <button class="remove-from-wishlist" data-id="${item.id}">Remove</button>
            `;
            wishlistContainer.appendChild(productDiv);
        });
    }
}

function addToWishlist(productId, name, price, image) {
    if (!wishlist.find(item => item.id === productId)) {
        wishlist.push({ id: productId, name, price, image });
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        alert('Added to wishlist!');
        updateWishlistDisplay();
    } else {
        alert('Already in wishlist!');
    }
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistDisplay();
}

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartCount = cart.length;

function updateCartCount() {
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.textContent = `Cart (${cartCount})`;
    }
}

function addToCart(productId, name, price, image) {
    cart.push({ id: productId, name, price, image });
    cartCount++;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Added to cart!');
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    updateWishlistDisplay();
    updateCartCount();

    // Add to wishlist buttons
    document.querySelectorAll('.add-to-wishlist').forEach(button => {
        button.addEventListener('click', function() {
            const product = this.parentElement;
            const id = product.dataset.id;
            const name = product.querySelector('h3').textContent;
            const price = product.querySelector('p').textContent;
            const image = product.querySelector('img').src;
            addToWishlist(id, name, price, image);
        });
    });

    // Add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const product = this.parentElement;
            const id = product.dataset.id;
            const name = product.querySelector('h3').textContent;
            const price = product.querySelector('p').textContent;
            const image = product.querySelector('img').src;
            addToCart(id, name, price, image);
        });
    });

    // Remove from wishlist buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-from-wishlist')) {
            const productId = e.target.dataset.id;
            removeFromWishlist(productId);
        }
    });

    // Login button (placeholder)
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            alert('Login functionality would be implemented here');
        });
    }

    // Logout button (placeholder)
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            alert('Logout functionality would be implemented here');
        });
    }

    // Smooth scrolling for navigation
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
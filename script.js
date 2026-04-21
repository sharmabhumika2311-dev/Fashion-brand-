// script.js

// Search functionality
document.querySelector('.search-bar button').addEventListener('click', function() {
    const query = document.querySelector('.search-bar input').value;
    if (query) {
        alert(`Searching for: ${query}`);
        // In a real app, this would redirect to search results
    }
});

// Hero slider animation (simple fade in)
window.addEventListener('load', function() {
    const heroImg = document.querySelector('.hero-slider img');
    heroImg.style.opacity = 0;
    heroImg.style.transition = 'opacity 2s';
    setTimeout(() => {
        heroImg.style.opacity = 1;
    }, 500);
});

// Dressing suggestions hover effect
const suggestions = document.querySelectorAll('.suggestion');
suggestions.forEach(suggestion => {
    suggestion.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s';
    });
    suggestion.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Product hover animations
const products = document.querySelectorAll('.product');
products.forEach(product => {
    product.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) rotate(1deg)';
        this.style.transition = 'transform 0.3s';
    });
    product.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotate(0deg)';
    });
});

// 2026 Feature: Dark mode toggle (simple)
const toggleButton = document.createElement('button');
toggleButton.textContent = 'Toggle Dark Mode';
toggleButton.style.position = 'fixed';
toggleButton.style.top = '10px';
toggleButton.style.right = '10px';
toggleButton.style.padding = '10px';
toggleButton.style.background = '#ff9900';
toggleButton.style.border = 'none';
toggleButton.style.borderRadius = '4px';
toggleButton.style.cursor = 'pointer';
document.body.appendChild(toggleButton);

toggleButton.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
});

const darkModeStyles = `
.dark-mode {
    background-color: #1a1a1a;
    color: #e0e0e0;
}
.dark-mode header {
    background-color: #0f0f0f;
}
.dark-mode .dressing-suggestions, .dark-mode .categories, .dark-mode .products {
    background-color: #2a2a2a;
    color: #e0e0e0;
}
.dark-mode footer {
    background-color: #0f0f0f;
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = darkModeStyles;
document.head.appendChild(styleSheet);
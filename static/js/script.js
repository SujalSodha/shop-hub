// static/js/script.js

// Document Ready
document.addEventListener('DOMContentLoaded', function() {
    
    // Auto-hide alerts after 5 seconds
    setTimeout(function() {
        const alerts = document.querySelectorAll('.alert');
        alerts.forEach(alert => {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        });
    }, 5000);

    // Update cart count dynamically
    updateCartCount();

    // Add to cart button animation
    const addToCartButtons = document.querySelectorAll('[href*="add_to_cart"]');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adding...';
        });
    });

    // Product image lazy loading
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('fade-in');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // Quantity input validation
    const quantityInputs = document.querySelectorAll('input[type="number"]');
    quantityInputs.forEach(input => {
        input.addEventListener('change', function() {
            const min = parseInt(this.min) || 1;
            const max = parseInt(this.max) || 999;
            let value = parseInt(this.value);

            if (value < min) this.value = min;
            if (value > max) {
                this.value = max;
                showNotification('Maximum quantity reached!', 'warning');
            }
        });
    });

    // Search input auto-focus
    const searchInput = document.querySelector('input[name="search"]');
    if (searchInput) {
        searchInput.addEventListener('focus', function() {
            this.parentElement.classList.add('shadow');
        });
        searchInput.addEventListener('blur', function() {
            this.parentElement.classList.remove('shadow');
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Product card animation on scroll
    const productCards = document.querySelectorAll('.product-card');
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    productCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        cardObserver.observe(card);
    });
});

// Update cart count function
function updateCartCount() {
    // This would typically fetch from backend
    // For now, it's handled by Django templates
    const cartBadge = document.querySelector('.badge-cart');
    if (cartBadge) {
        // Add pulse animation
        cartBadge.classList.add('animate__animated', 'animate__pulse');
        setTimeout(() => {
            cartBadge.classList.remove('animate__animated', 'animate__pulse');
        }, 1000);
    }
}

// Show notification function
function showNotification(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '80px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Wishlist toggle animation
function toggleWishlist(button) {
    const icon = button.querySelector('i');
    if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        button.classList.remove('btn-outline-danger');
        button.classList.add('btn-danger');
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        button.classList.remove('btn-danger');
        button.classList.add('btn-outline-danger');
    }
}

// Price filter function
function filterByPrice(minPrice, maxPrice) {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        const price = parseFloat(product.dataset.price);
        if (price >= minPrice && price <= maxPrice) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Sort products function
function sortProducts(sortBy) {
    const container = document.querySelector('.row');
    const products = Array.from(container.querySelectorAll('.col-md-3'));
    
    products.sort((a, b) => {
        const priceA = parseFloat(a.querySelector('.product-card').dataset.price);
        const priceB = parseFloat(b.querySelector('.product-card').dataset.price);
        
        if (sortBy === 'price-low') {
            return priceA - priceB;
        } else if (sortBy === 'price-high') {
            return priceB - priceA;
        }
        return 0;
    });
    
    products.forEach(product => container.appendChild(product));
}

// Image preview for product detail
function previewImage(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.querySelector('.product-img');
            preview.src = e.target.result;
        };
        reader.readAsDataURL(input.files[0]);
    }
}

// Add to cart with animation
function addToCartWithAnimation(productId, button) {
    // Show loading
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adding...';
    button.disabled = true;

    // Simulate API call (replace with actual AJAX call)
    setTimeout(() => {
        button.innerHTML = '<i class="fas fa-check"></i> Added!';
        button.classList.remove('btn-primary');
        button.classList.add('btn-success');
        
        updateCartCount();
        showNotification('Product added to cart!', 'success');

        setTimeout(() => {
            button.innerHTML = originalText;
            button.classList.remove('btn-success');
            button.classList.add('btn-primary');
            button.disabled = false;
        }, 2000);
    }, 1000);
}

// Console welcome message
console.log('%cWelcome to ShopHub! 🛍️', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with Django & Bootstrap', 'color: #764ba2; font-size: 14px;');
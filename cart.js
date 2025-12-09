// Cart data structure
let cart = [];
let itemToRemove = null;

// Sample cart data (in production, this would come from localStorage or API)
const sampleCartData = [
    {
        id: 1,
        name: "Ray-Ban Aviator Classic",
        brand: "Ray-Ban",
        price: 650,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop",
        color: "Gold",
        size: "Medium",
        hasInsurance: true,
        insurancePrice: 450,
        insuranceSubmitted: true,
        insuranceDetails: {
            company: "Bupa Arabia",
            policyNumber: "BP123456",
            submittedDate: "2024-12-08"
        }
    },
    {
        id: 2,
        name: "Oakley Holbrook",
        brand: "Oakley",
        price: 580,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=400&fit=crop",
        color: "Black",
        size: "Large",
        hasInsurance: false,
        insurancePrice: null,
        insuranceSubmitted: false
    },
    {
        id: 3,
        name: "Prada PR 17WS",
        brand: "Prada",
        price: 1250,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
        color: "Tortoise",
        size: "Small",
        hasInsurance: true,
        insurancePrice: 950,
        insuranceSubmitted: true,
        insuranceDetails: {
            company: "Tawuniya",
            policyNumber: "TW789012",
            submittedDate: "2024-12-07"
        }
    }
];

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    renderCart();
    updateCartSummary();
});

// Load cart from localStorage or use sample data
function loadCart() {
    const savedCart = localStorage.getItem('cosmoCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    } else {
        // Use sample data for demo
        cart = sampleCartData;
        saveCart();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cosmoCart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart count in header
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) {
        cartCountEl.textContent = totalItems;
    }
}

// Render cart items
function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCartEl = document.getElementById('emptyCart');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        emptyCartEl.classList.remove('hidden');
        return;
    }

    emptyCartEl.classList.add('hidden');
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="bg-white rounded-lg shadow-sm p-4 md:p-6" data-item-id="${item.id}">
            <div class="flex gap-4">
                <!-- Product Image -->
                <div class="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                </div>

                <!-- Product Details -->
                <div class="flex-1 min-w-0">
                    <div class="flex justify-between items-start gap-4 mb-2">
                        <div class="flex-1">
                            <div class="flex items-center gap-2 mb-1">
                                <span class="text-xs text-gray-500 uppercase">${item.brand}</span>
                                ${item.hasInsurance && item.insuranceSubmitted ? 
                                    '<span class="bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><i class="fas fa-shield-alt"></i> Insured</span>' 
                                    : ''}
                            </div>
                            <h3 class="font-medium text-dark text-lg mb-1">${item.name}</h3>
                            <div class="text-sm text-gray-600 space-y-0.5">
                                <p>Color: ${item.color}</p>
                                <p>Size: ${item.size}</p>
                            </div>
                        </div>
                        <button onclick="showRemoveModal(${item.id})" class="text-gray-400 hover:text-red-500 transition-colors p-2">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>

                    <!-- Insurance Info -->
                    ${item.hasInsurance && item.insuranceSubmitted ? `
                        <div class="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                            <div class="flex items-start gap-2">
                                <i class="fas fa-check-circle text-green-500 mt-0.5"></i>
                                <div class="flex-1 text-xs">
                                    <p class="font-medium text-dark mb-1">Insurance Coverage Applied</p>
                                    <p class="text-gray-600">
                                        ${item.insuranceDetails.company} - Policy: ${item.insuranceDetails.policyNumber}
                                    </p>
                                    <p class="text-gray-500 mt-1">Submitted: ${formatDate(item.insuranceDetails.submittedDate)}</p>
                                </div>
                            </div>
                        </div>
                    ` : ''}

                    <!-- Price and Quantity -->
                    <div class="flex flex-wrap items-center justify-between gap-4 mt-4">
                        <!-- Quantity Controls -->
                        <div class="flex items-center gap-2">
                            <button onclick="updateQuantity(${item.id}, -1)" class="w-8 h-8 border-2 border-gray-300 rounded-lg hover:border-primary hover:text-primary transition-colors flex items-center justify-center">
                                <i class="fas fa-minus text-xs"></i>
                            </button>
                            <input type="number" value="${item.quantity}" min="1" readonly class="w-16 h-8 text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary">
                            <button onclick="updateQuantity(${item.id}, 1)" class="w-8 h-8 border-2 border-gray-300 rounded-lg hover:border-primary hover:text-primary transition-colors flex items-center justify-center">
                                <i class="fas fa-plus text-xs"></i>
                            </button>
                        </div>

                        <!-- Price -->
                        <div class="text-right">
                            ${item.hasInsurance && item.insuranceSubmitted ? `
                                <div class="text-sm text-gray-400 line-through">${item.price} SAR</div>
                                <div class="text-xl font-bold text-green-600">${item.insurancePrice} SAR</div>
                                <div class="text-xs text-green-600">Saved: ${item.price - item.insurancePrice} SAR</div>
                            ` : `
                                <div class="text-xl font-bold text-primary">${item.price} SAR</div>
                            `}
                            ${item.quantity > 1 ? `<div class="text-xs text-gray-500 mt-1">Total: ${calculateItemTotal(item)} SAR</div>` : ''}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Calculate item total
function calculateItemTotal(item) {
    const price = item.hasInsurance && item.insuranceSubmitted ? item.insurancePrice : item.price;
    return price * item.quantity;
}

// Update quantity
function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity < 1) {
        item.quantity = 1;
    }

    saveCart();
    renderCart();
    updateCartSummary();
}

// Show remove modal
function showRemoveModal(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (!item) return;

    itemToRemove = itemId;
    const modal = document.getElementById('removeModal');
    const insuranceWarning = document.getElementById('insuranceWarning');
    const removeMessage = document.getElementById('removeMessage');

    // Update message
    removeMessage.textContent = `Are you sure you want to remove "${item.name}" from your cart?`;

    // Show insurance warning if applicable
    if (item.hasInsurance && item.insuranceSubmitted) {
        insuranceWarning.classList.remove('hidden');
    } else {
        insuranceWarning.classList.add('hidden');
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Close remove modal
function closeRemoveModal() {
    const modal = document.getElementById('removeModal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    itemToRemove = null;
}

// Confirm remove
function confirmRemove() {
    if (itemToRemove === null) return;

    const item = cart.find(i => i.id === itemToRemove);
    
    // Show alert about insurance details if applicable
    if (item && item.hasInsurance && item.insuranceSubmitted) {
        showInsuranceAlert(item);
    }

    // Remove item from cart
    cart = cart.filter(i => i.id !== itemToRemove);
    
    saveCart();
    renderCart();
    updateCartSummary();
    closeRemoveModal();
}

// Show insurance alert
function showInsuranceAlert(item) {
    // Create a temporary alert notification
    const alert = document.createElement('div');
    alert.className = 'fixed top-24 right-4 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg shadow-lg z-50 max-w-md animate-fade-up';
    alert.innerHTML = `
        <div class="flex items-start gap-3">
            <i class="fas fa-exclamation-triangle text-yellow-600 text-xl mt-1"></i>
            <div class="flex-1">
                <h4 class="font-bold text-dark mb-1">Insurance Details Removed</h4>
                <p class="text-sm text-gray-700 mb-2">
                    You've removed "${item.name}" which had insurance coverage from ${item.insuranceDetails.company}.
                </p>
                <p class="text-xs text-gray-600">
                    <i class="fas fa-info-circle mr-1"></i>
                    If you add this item back, you'll need to submit your insurance details again.
                </p>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" class="text-gray-400 hover:text-gray-600">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(alert);
    
    // Auto remove after 8 seconds
    setTimeout(() => {
        if (alert.parentElement) {
            alert.remove();
        }
    }, 8000);
}

// Update cart summary
function updateCartSummary() {
    let subtotal = 0;
    let insuranceSavings = 0;
    let hasInsuranceItems = false;

    cart.forEach(item => {
        const regularTotal = item.price * item.quantity;
        subtotal += regularTotal;

        if (item.hasInsurance && item.insuranceSubmitted) {
            hasInsuranceItems = true;
            const insuranceTotal = item.insurancePrice * item.quantity;
            insuranceSavings += (regularTotal - insuranceTotal);
        }
    });

    const total = subtotal - insuranceSavings;

    // Update summary
    document.getElementById('subtotal').textContent = `${subtotal} SAR`;
    document.getElementById('insuranceTotal').textContent = insuranceSavings > 0 ? `-${insuranceSavings} SAR` : '0 SAR';
    document.getElementById('total').textContent = `${total} SAR`;

    // Show/hide insurance info
    const insuranceInfo = document.getElementById('insuranceInfo');
    if (hasInsuranceItems) {
        insuranceInfo.classList.remove('hidden');
    } else {
        insuranceInfo.classList.add('hidden');
    }

    // Update shipping
    const shippingEl = document.getElementById('shipping');
    if (total >= 500) {
        shippingEl.textContent = 'Free';
        shippingEl.classList.add('text-green-600', 'font-medium');
    } else {
        shippingEl.textContent = '50 SAR';
        shippingEl.classList.remove('text-green-600', 'font-medium');
    }
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // In production, redirect to checkout page
    alert('Proceeding to checkout...\n\nIn production, this would redirect to the checkout page.');
    console.log('Cart data for checkout:', cart);
}

// Close modal on outside click
document.getElementById('removeModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'removeModal') {
        closeRemoveModal();
    }
});

// Export functions for use in other pages
window.addToCart = function(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1,
            hasInsurance: product.hasInsurance || false,
            insurancePrice: product.insurancePrice || null,
            insuranceSubmitted: product.insuranceSubmitted || false,
            insuranceDetails: product.insuranceDetails || null
        });
    }
    
    saveCart();
    
    // Show success notification
    showAddToCartNotification(product.name);
};

// Show add to cart notification
function showAddToCartNotification(productName) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-24 right-4 bg-green-500 text-white p-4 rounded-lg shadow-lg z-50 max-w-md animate-fade-up';
    notification.innerHTML = `
        <div class="flex items-center gap-3">
            <i class="fas fa-check-circle text-2xl"></i>
            <div class="flex-1">
                <p class="font-medium">Added to cart!</p>
                <p class="text-sm text-white/90">${productName}</p>
            </div>
            <a href="cart.html" class="text-white hover:underline text-sm font-medium">View Cart</a>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// Mobile Menu Logic
function toggleMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileOverlay = document.querySelector('.mobile-menu-overlay');
    const body = document.body;

    if (mobileMenu && mobileOverlay) {
        const isActive = mobileMenu.classList.contains('active');

        if (isActive) {
            // Close Menu
            mobileMenu.classList.remove('active');
            mobileOverlay.classList.remove('active');
            body.classList.remove('mobile-menu-open');
        } else {
            // Open Menu
            mobileMenu.classList.add('active');
            mobileOverlay.classList.add('active');
            body.classList.add('mobile-menu-open');
        }
    }
}

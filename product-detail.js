// Product images
const productImages = [
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&h=800&fit=crop'
];

// Related products
const relatedProducts = [
    { id: 2, name: "Oakley Holbrook", brand: "Oakley", price: 580, image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=400&fit=crop", insurance: true },
    { id: 3, name: "Prada PR 17WS", brand: "Prada", price: 1250, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop", insurance: false },
    { id: 4, name: "Gucci GG0061S", brand: "Gucci", price: 1450, image: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&h=400&fit=crop", insurance: false },
    { id: 6, name: "Ray-Ban Wayfarer", brand: "Ray-Ban", price: 620, image: "https://images.unsplash.com/photo-1572635196184-84e35138cf62?w=400&h=400&fit=crop", insurance: true }
];

// Change main image
function changeImage(index) {
    const mainImage = document.getElementById('mainImage');
    mainImage.src = productImages[index];
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail-btn').forEach((btn, i) => {
        if (i === index) {
            btn.classList.add('active', 'border-primary');
            btn.classList.remove('border-gray-200');
        } else {
            btn.classList.remove('active', 'border-primary');
            btn.classList.add('border-gray-200');
        }
    });
}

// Quantity controls
function increaseQty() {
    const qtyInput = document.getElementById('quantity');
    qtyInput.value = parseInt(qtyInput.value) + 1;
}

function decreaseQty() {
    const qtyInput = document.getElementById('quantity');
    if (parseInt(qtyInput.value) > 1) {
        qtyInput.value = parseInt(qtyInput.value) - 1;
    }
}

// Tab switching
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.add('hidden');
    });
    
    // Remove active state from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active', 'text-dark', 'border-primary');
        btn.classList.add('text-gray-500', 'border-transparent');
    });
    
    // Show selected tab
    document.getElementById(tabName + 'Tab').classList.remove('hidden');
    
    // Add active state to clicked button
    event.target.classList.add('active', 'text-dark', 'border-primary');
    event.target.classList.remove('text-gray-500', 'border-transparent');
}

// Color option selection
document.addEventListener('DOMContentLoaded', () => {
    // Color options
    document.querySelectorAll('.color-option').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.color-option').forEach(b => {
                b.classList.remove('active', 'border-primary');
                b.classList.add('border-gray-300');
            });
            this.classList.add('active', 'border-primary');
            this.classList.remove('border-gray-300');
        });
    });
    
    // Size options
    document.querySelectorAll('.size-option').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.size-option').forEach(b => {
                b.classList.remove('active', 'bg-primary', 'text-white', 'border-primary');
                b.classList.add('border-gray-300');
            });
            this.classList.add('active', 'bg-primary', 'text-white', 'border-primary');
            this.classList.remove('border-gray-300');
        });
    });
    
    // Load related products
    loadRelatedProducts();
});

// Load related products
function loadRelatedProducts() {
    const container = document.getElementById('relatedProducts');
    
    container.innerHTML = relatedProducts.map(product => `
        <div class="bg-white rounded-lg shadow-sm overflow-hidden group hover:shadow-lg transition-shadow duration-300">
            <div class="relative overflow-hidden aspect-square">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                ${product.insurance ? '<div class="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1"><i class="fas fa-shield-alt"></i> Insured</div>' : ''}
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <a href="product-detail.html?id=${product.id}" class="bg-white text-dark p-3 rounded-full hover:bg-primary hover:text-white transition-colors">
                        <i class="fas fa-eye"></i>
                    </a>
                    <button class="bg-white text-dark p-3 rounded-full hover:bg-primary hover:text-white transition-colors">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="bg-white text-dark p-3 rounded-full hover:bg-primary hover:text-white transition-colors">
                        <i class="fas fa-shopping-bag"></i>
                    </button>
                </div>
            </div>
            <div class="p-4">
                <div class="text-xs text-gray-500 uppercase tracking-wide mb-1">${product.brand}</div>
                <h3 class="font-medium text-gray-800 mb-2 line-clamp-1">${product.name}</h3>
                <div class="flex items-center justify-between">
                    <span class="text-primary font-bold text-lg">${product.price} SAR</span>
                    <div class="flex items-center gap-1 text-yellow-400 text-sm">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="far fa-star"></i>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}


// Insurance Section Functions
function showInsuranceOption(option) {
    // Hide both options first
    document.getElementById('whatsappOption').classList.add('hidden');
    document.getElementById('uploadOption').classList.add('hidden');
    document.getElementById('successState').classList.add('hidden');
    
    // Show selected option
    if (option === 'whatsapp') {
        document.getElementById('whatsappOption').classList.remove('hidden');
    } else if (option === 'upload') {
        document.getElementById('uploadOption').classList.remove('hidden');
    }
}

function openWhatsAppInsurance() {
    // Get product details
    const productName = document.getElementById('productName').textContent;
    const productBrand = document.getElementById('productBrand').textContent;
    const productPrice = document.getElementById('productPrice').textContent;
    const currentUrl = window.location.href;
    
    // Prepare WhatsApp message
    const message = encodeURIComponent(
        `Hello! I would like to check my insurance coverage for:\n\n` +
        `Product: ${productName}\n` +
        `Brand: ${productBrand}\n` +
        `Price: ${productPrice}\n` +
        `Link: ${currentUrl}\n\n` +
        `I will provide:\n` +
        `- Insurance company name\n` +
        `- Policy number\n` +
        `- National ID\n` +
        `- Insurance card photo\n\n` +
        `Please let me know the discounted price after insurance coverage.`
    );
    
    // WhatsApp number (replace with actual business number)
    const whatsappNumber = '966500756633';
    
    // Open WhatsApp
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
}

function updateFileName(input) {
    const fileLabel = document.getElementById('fileLabel');
    if (input.files && input.files[0]) {
        const fileName = input.files[0].name;
        const fileSize = (input.files[0].size / 1024 / 1024).toFixed(2); // Convert to MB
        
        if (input.files[0].size > 5 * 1024 * 1024) {
            alert('File size must be less than 5MB');
            input.value = '';
            fileLabel.textContent = 'Click to upload or drag and drop';
            return;
        }
        
        fileLabel.innerHTML = `<i class="fas fa-check-circle text-green-500 mr-2"></i>${fileName} (${fileSize}MB)`;
    }
}

function submitInsuranceForm(event) {
    event.preventDefault();
    
    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        insuranceCompany: document.getElementById('insuranceCompany').value,
        policyNumber: document.getElementById('policyNumber').value,
        nationalId: document.getElementById('nationalId').value,
        insuranceCard: document.getElementById('insuranceCard').files[0],
        productName: document.getElementById('productName').textContent,
        productBrand: document.getElementById('productBrand').textContent,
        productPrice: document.getElementById('productPrice').textContent,
        productUrl: window.location.href,
        timestamp: new Date().toISOString()
    };
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Submitting...';
    submitBtn.disabled = true;
    
    // Simulate API call (replace with actual API endpoint)
    setTimeout(() => {
        // In production, send formData to your backend
        console.log('Insurance form submitted:', formData);
        
        // Hide form and show success state
        document.getElementById('uploadOption').classList.add('hidden');
        document.getElementById('successState').classList.remove('hidden');
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Reset form
        document.getElementById('insuranceForm').reset();
        document.getElementById('fileLabel').textContent = 'Click to upload or drag and drop';
        
        // Uncheck radio buttons
        document.querySelectorAll('input[name="insuranceOption"]').forEach(radio => {
            radio.checked = false;
        });
        
        // Optional: Send notification email or save to database
        // sendInsuranceNotification(formData);
    }, 2000);
}

function resetInsuranceForm() {
    // Hide success state
    document.getElementById('successState').classList.add('hidden');
    
    // Reset form
    document.getElementById('insuranceForm').reset();
    document.getElementById('fileLabel').textContent = 'Click to upload or drag and drop';
    
    // Uncheck radio buttons
    document.querySelectorAll('input[name="insuranceOption"]').forEach(radio => {
        radio.checked = false;
    });
}

// Toggle insurance section visibility based on product
function toggleInsuranceSection(hasInsurance) {
    const insuranceSection = document.getElementById('insuranceSection');
    if (insuranceSection) {
        if (hasInsurance) {
            insuranceSection.classList.remove('hidden');
        } else {
            insuranceSection.classList.add('hidden');
        }
    }
}

// Product data structure example
const productData = {
    id: 1,
    name: "Ray-Ban Aviator Classic",
    brand: "Ray-Ban",
    price: 650,
    hasInsuranceCoverage: true, // Set to false for products without insurance
    insuranceEligible: true
};

// Initialize insurance section on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check if product has insurance coverage
    // In production, this would come from your API or database
    const productHasInsurance = productData.hasInsuranceCoverage;
    toggleInsuranceSection(productHasInsurance);
    
    // Update insurance badge visibility
    const insuranceBadge = document.getElementById('insuranceBadge');
    if (insuranceBadge && !productHasInsurance) {
        insuranceBadge.style.display = 'none';
    }
});


// Add to cart functionality
function addToCartFromProduct() {
    const product = {
        id: productData.id,
        name: document.getElementById('productName').textContent,
        brand: document.getElementById('productBrand').textContent,
        price: parseInt(document.getElementById('productPrice').textContent.replace(/[^0-9]/g, '')),
        quantity: parseInt(document.getElementById('quantity').value),
        image: document.getElementById('mainImage').src,
        color: document.querySelector('.color-option.active')?.dataset?.color || 'Gold',
        size: document.querySelector('.size-option.active')?.textContent || 'Medium',
        hasInsurance: productData.hasInsuranceCoverage,
        insurancePrice: productData.insurancePrice || null,
        insuranceSubmitted: productData.insuranceSubmitted || false,
        insuranceDetails: productData.insuranceDetails || null
    };

    // Load existing cart
    let cart = [];
    const savedCart = localStorage.getItem('cosmoCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }

    // Check if item already exists
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += product.quantity;
    } else {
        cart.push(product);
    }

    // Save cart
    localStorage.setItem('cosmoCart', JSON.stringify(cart));

    // Update cart count
    updateCartCount(cart);

    // Show success notification
    showAddToCartNotification(product.name);
}

// Update cart count in header
function updateCartCount(cart) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEl = document.querySelector('#cartCount, .cart-count');
    if (cartCountEl) {
        cartCountEl.textContent = totalItems;
    }
}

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

// Update product data with insurance info
productData.insurancePrice = 450; // Example insurance price
productData.insuranceSubmitted = false; // Will be true after insurance form submission
productData.insuranceDetails = null; // Will be populated after submission

// Update insurance submission handler
const originalSubmitInsuranceForm = submitInsuranceForm;
submitInsuranceForm = function(event) {
    event.preventDefault();
    
    // Get form data
    const insuranceDetails = {
        company: document.getElementById('insuranceCompany').value,
        policyNumber: document.getElementById('policyNumber').value,
        nationalId: document.getElementById('nationalId').value,
        submittedDate: new Date().toISOString().split('T')[0]
    };
    
    // Update product data
    productData.insuranceSubmitted = true;
    productData.insuranceDetails = insuranceDetails;
    
    // Call original function
    originalSubmitInsuranceForm.call(this, event);
};

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedCart = localStorage.getItem('cosmoCart');
    if (savedCart) {
        const cart = JSON.parse(savedCart);
        updateCartCount(cart);
    }
});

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

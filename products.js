// Sample Products Data
const allProducts = [
    { id: 1, name: "Ray-Ban Aviator Classic", brand: "rayban", category: "sunglasses", price: 650, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop", insurance: "covered", bestseller: true },
    { id: 2, name: "Oakley Holbrook", brand: "oakley", category: "sunglasses", price: 580, image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=400&fit=crop", insurance: "covered", bestseller: true },
    { id: 3, name: "Prada PR 17WS", brand: "prada", category: "sunglasses", price: 1250, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 4, name: "Gucci GG0061S", brand: "gucci", category: "sunglasses", price: 1450, image: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: true },
    { id: 5, name: "Versace VE4361", brand: "versace", category: "sunglasses", price: 1350, image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 6, name: "Ray-Ban Wayfarer", brand: "rayban", category: "sunglasses", price: 620, image: "https://images.unsplash.com/photo-1572635196184-84e35138cf62?w=400&h=400&fit=crop", insurance: "covered", bestseller: true },
    
    { id: 7, name: "Ray-Ban Round Metal", brand: "rayban", category: "optical", price: 480, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: true },
    { id: 8, name: "Oakley Crosslink", brand: "oakley", category: "optical", price: 420, image: "https://images.unsplash.com/photo-1622519407650-3df9883f76e5?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 9, name: "Prada VPR 16M", brand: "prada", category: "optical", price: 980, image: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 10, name: "Gucci GG0011O", brand: "gucci", category: "optical", price: 1150, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: true },
    { id: 11, name: "Versace VE3270Q", brand: "versace", category: "optical", price: 1050, image: "https://images.unsplash.com/photo-1622519407650-3df9883f76e5?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 12, name: "Ray-Ban Clubmaster", brand: "rayban", category: "optical", price: 520, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: true },
    
    { id: 13, name: "Acuvue Oasys Daily", brand: "rayban", category: "lenses", price: 180, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "covered", bestseller: true },
    { id: 14, name: "Bausch + Lomb Ultra", brand: "oakley", category: "lenses", price: 220, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "covered", bestseller: true },
    { id: 15, name: "FreshLook ColorBlends", brand: "prada", category: "lenses", price: 150, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 16, name: "Air Optix Colors", brand: "gucci", category: "lenses", price: 165, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    
    { id: 17, name: "Kids Rectangle Frame", brand: "rayban", category: "kids", price: 280, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: true },
    { id: 18, name: "Kids Round Frame", brand: "oakley", category: "kids", price: 260, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 19, name: "Kids Sports Glasses", brand: "prada", category: "kids", price: 320, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 20, name: "Kids Blue Light Glasses", brand: "gucci", category: "kids", price: 290, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: true },

    // Additional products to reach 62
    { id: 21, name: "Ray-Ban Justin", brand: "rayban", category: "sunglasses", price: 590, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 22, name: "Oakley Frogskins", brand: "oakley", category: "sunglasses", price: 550, image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 23, name: "Prada Linea Rossa", brand: "prada", category: "sunglasses", price: 1180, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 24, name: "Gucci Round Frame", brand: "gucci", category: "sunglasses", price: 1380, image: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 25, name: "Versace Medusa", brand: "versace", category: "sunglasses", price: 1420, image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 26, name: "Ray-Ban Erika", brand: "rayban", category: "sunglasses", price: 610, image: "https://images.unsplash.com/photo-1572635196184-84e35138cf62?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 27, name: "Oakley Radar EV", brand: "oakley", category: "sunglasses", price: 720, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 28, name: "Prada Minimal Baroque", brand: "prada", category: "sunglasses", price: 1290, image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 29, name: "Gucci Aviator", brand: "gucci", category: "sunglasses", price: 1320, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 30, name: "Versace Greca", brand: "versace", category: "sunglasses", price: 1480, image: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    
    { id: 31, name: "Ray-Ban Optical Square", brand: "rayban", category: "optical", price: 460, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 32, name: "Oakley Pitchman", brand: "oakley", category: "optical", price: 440, image: "https://images.unsplash.com/photo-1622519407650-3df9883f76e5?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 33, name: "Prada Cat Eye", brand: "prada", category: "optical", price: 1020, image: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 34, name: "Gucci Rectangle", brand: "gucci", category: "optical", price: 1180, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 35, name: "Versace Pilot", brand: "versace", category: "optical", price: 1090, image: "https://images.unsplash.com/photo-1622519407650-3df9883f76e5?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 36, name: "Ray-Ban Hexagonal", brand: "rayban", category: "optical", price: 500, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 37, name: "Oakley Latch", brand: "oakley", category: "optical", price: 390, image: "https://images.unsplash.com/photo-1622519407650-3df9883f76e5?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 38, name: "Prada Geometric", brand: "prada", category: "optical", price: 1060, image: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    
    { id: 39, name: "Acuvue Moist", brand: "rayban", category: "lenses", price: 160, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 40, name: "Dailies Total 1", brand: "oakley", category: "lenses", price: 240, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 41, name: "Biofinity", brand: "prada", category: "lenses", price: 190, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 42, name: "Proclear", brand: "gucci", category: "lenses", price: 175, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 43, name: "Avaira Vitality", brand: "versace", category: "lenses", price: 155, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 44, name: "Clariti 1 Day", brand: "rayban", category: "lenses", price: 170, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    
    { id: 45, name: "Kids Aviator Style", brand: "rayban", category: "kids", price: 300, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 46, name: "Kids Wayfarer", brand: "oakley", category: "kids", price: 270, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 47, name: "Kids Cat Eye", brand: "prada", category: "kids", price: 310, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 48, name: "Kids Square Frame", brand: "gucci", category: "kids", price: 295, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },

    // More products
    { id: 49, name: "Ray-Ban Chromance", brand: "rayban", category: "sunglasses", price: 680, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 50, name: "Oakley Flak 2.0", brand: "oakley", category: "sunglasses", price: 640, image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 51, name: "Prada Sport", brand: "prada", category: "sunglasses", price: 1220, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 52, name: "Gucci Oversized", brand: "gucci", category: "sunglasses", price: 1410, image: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 53, name: "Versace Vintage", brand: "versace", category: "sunglasses", price: 1390, image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 54, name: "Ray-Ban Caravan", brand: "rayban", category: "sunglasses", price: 630, image: "https://images.unsplash.com/photo-1572635196184-84e35138cf62?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 55, name: "Oakley Sutro", brand: "oakley", category: "sunglasses", price: 690, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 56, name: "Prada Catwalk", brand: "prada", category: "sunglasses", price: 1260, image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 57, name: "Gucci Web", brand: "gucci", category: "sunglasses", price: 1340, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 58, name: "Versace Tribute", brand: "versace", category: "sunglasses", price: 1460, image: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 59, name: "Ray-Ban Optical Classic", brand: "rayban", category: "optical", price: 470, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 60, name: "Oakley Marshal", brand: "oakley", category: "optical", price: 410, image: "https://images.unsplash.com/photo-1622519407650-3df9883f76e5?w=400&h=400&fit=crop", insurance: "covered", bestseller: false },
    { id: 61, name: "Prada Heritage", brand: "prada", category: "optical", price: 1040, image: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false },
    { id: 62, name: "Gucci Vintage", brand: "gucci", category: "optical", price: 1200, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop", insurance: "not-covered", bestseller: false }
];

// State
let filteredProducts = [...allProducts];
let currentPage = 1;
const productsPerPage = 9;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderPagination();
});

// Toggle mobile filters
function toggleFilters() {
    const panel = document.getElementById('filterPanel');
    panel.classList.toggle('hidden');
}

// Toggle filter sections
function toggleSection(sectionId) {
    const section = document.getElementById(`${sectionId}-section`);
    const icon = document.getElementById(`${sectionId}-icon`);
    section.classList.toggle('hidden');
    icon.classList.toggle('rotate-180');
}

// Update price label
function updatePriceLabel() {
    const value = document.getElementById('priceRange').value;
    document.getElementById('priceLabel').textContent = `${value} SAR`;
    applyFilters();
}

// Apply filters
function applyFilters() {
    const categoryFilters = Array.from(document.querySelectorAll('input[data-filter="category"]:checked')).map(cb => cb.value);
    const brandFilters = Array.from(document.querySelectorAll('input[data-filter="brand"]:checked')).map(cb => cb.value);
    const insuranceFilters = Array.from(document.querySelectorAll('input[data-filter="insurance"]:checked')).map(cb => cb.value);
    const maxPrice = parseInt(document.getElementById('priceRange').value);

    filteredProducts = allProducts.filter(product => {
        const categoryMatch = categoryFilters.length === 0 || categoryFilters.includes(product.category);
        const brandMatch = brandFilters.length === 0 || brandFilters.includes(product.brand);
        const insuranceMatch = insuranceFilters.length === 0 || insuranceFilters.includes(product.insurance);
        const priceMatch = product.price <= maxPrice;

        return categoryMatch && brandMatch && insuranceMatch && priceMatch;
    });

    currentPage = 1;
    renderProducts();
    renderPagination();
}

// Clear all filters
function clearFilters() {
    document.querySelectorAll('.filter-checkbox').forEach(cb => cb.checked = false);
    document.getElementById('priceRange').value = 2000;
    document.getElementById('priceLabel').textContent = '2000 SAR';
    filteredProducts = [...allProducts];
    currentPage = 1;
    renderProducts();
    renderPagination();
}

// Sort products
function sortProducts() {
    const sortValue = document.getElementById('sortSelect').value;

    switch(sortValue) {
        case 'best-seller':
            filteredProducts.sort((a, b) => b.bestseller - a.bestseller);
            break;
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.id - a.id);
            break;
        case 'name-az':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            // Featured - original order
            break;
    }

    currentPage = 1;
    renderProducts();
    renderPagination();
}

// Render products
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const start = (currentPage - 1) * productsPerPage;
    const end = start + productsPerPage;
    const productsToShow = filteredProducts.slice(start, end);

    document.getElementById('resultCount').textContent = filteredProducts.length;

    grid.innerHTML = productsToShow.map(product => `
        <div class="bg-white rounded-lg shadow-sm overflow-hidden group hover:shadow-lg transition-shadow duration-300 cursor-pointer" onclick="window.location.href='product-detail.html?id=${product.id}'">
            <div class="relative overflow-hidden aspect-square">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                ${product.insurance === 'covered' ? '<div class="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1"><i class="fas fa-shield-alt"></i> Insured</div>' : ''}
                ${product.bestseller ? '<div class="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">Best Seller</div>' : ''}
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <a href="product-detail.html?id=${product.id}" class="bg-white text-dark p-3 rounded-full hover:bg-primary hover:text-white transition-colors" onclick="event.stopPropagation()">
                        <i class="fas fa-eye"></i>
                    </a>
                    <button class="bg-white text-dark p-3 rounded-full hover:bg-primary hover:text-white transition-colors" onclick="event.stopPropagation()">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="bg-white text-dark p-3 rounded-full hover:bg-primary hover:text-white transition-colors" onclick="event.stopPropagation()">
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

// Render pagination
function renderPagination() {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const paginationNumbers = document.getElementById('paginationNumbers');
    
    let html = '';
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            html += `<button onclick="goToPage(${i})" class="px-4 py-2 border ${i === currentPage ? 'bg-primary text-white border-primary' : 'border-gray-300 hover:bg-gray-50'} rounded-lg">${i}</button>`;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            html += `<span class="px-2">...</span>`;
        }
    }
    
    paginationNumbers.innerHTML = html;
    
    document.getElementById('prevBtn').disabled = currentPage === 1;
    document.getElementById('nextBtn').disabled = currentPage === totalPages;
}

// Change page
function changePage(direction) {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    if (direction === 'prev' && currentPage > 1) {
        currentPage--;
    } else if (direction === 'next' && currentPage < totalPages) {
        currentPage++;
    }
    
    renderProducts();
    renderPagination();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Go to specific page
function goToPage(page) {
    currentPage = page;
    renderProducts();
    renderPagination();
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

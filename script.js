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

document.addEventListener('DOMContentLoaded', () => {
    // Hero Slider Logic
    const slider = document.getElementById('hero-slider');
    if (slider) {
        const slides = slider.querySelectorAll('.slide');
        const prevBtn = slider.querySelector('.fa-chevron-left')?.closest('button');
        const nextBtn = slider.querySelector('.fa-chevron-right')?.closest('button');
        const dots = slider.querySelectorAll('.slider-dot');
        let currentSlide = 0;
        const slideInterval = 5000;
        let autoSlide;

        function updateDots() {
            dots.forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.add('bg-white', 'w-8');
                    dot.classList.remove('bg-white/50', 'w-2');
                } else {
                    dot.classList.remove('bg-white', 'w-8');
                    dot.classList.add('bg-white/50', 'w-2');
                }
            });
        }

        function showSlide(index) {
            // Hide current
            slides[currentSlide].classList.remove('opacity-100', 'z-10', 'active');
            slides[currentSlide].classList.add('opacity-0', 'z-0');

            // Calculate next
            currentSlide = (index + slides.length) % slides.length;

            // Show next
            slides[currentSlide].classList.remove('opacity-0', 'z-0');
            slides[currentSlide].classList.add('opacity-100', 'z-10', 'active');

            // Update dots
            updateDots();
        }

        function nextSlide() {
            showSlide(currentSlide + 1);
        }

        function prevSlide() {
            showSlide(currentSlide - 1);
        }

        function startAutoSlide() {
            clearInterval(autoSlide);
            autoSlide = setInterval(nextSlide, slideInterval);
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                prevSlide();
                startAutoSlide();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                nextSlide();
                startAutoSlide();
            });
        }

        // Dot navigation
        dots.forEach((dot, index) => {
            dot.addEventListener('click', (e) => {
                e.preventDefault();
                showSlide(index);
                startAutoSlide();
            });
        });

        // Initialize dots
        updateDots();

        // Start auto slide
        startAutoSlide();

        // Pause on hover
        slider.addEventListener('mouseenter', () => {
            clearInterval(autoSlide);
        });

        slider.addEventListener('mouseleave', () => {
            startAutoSlide();
        });
    }

    console.log('Cosmo Optical Loaded');
});

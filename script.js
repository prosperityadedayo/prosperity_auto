// Mobile-First Car Sales Website JavaScript
// Prosperity Auto Nigeria

document.addEventListener('DOMContentLoaded', function() {
    // Theme Management
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;
    
    // Load saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    updateThemeToggleText();
    
    // Theme toggle functionality
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = body.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeToggleText();
        });
    }
    
    function updateThemeToggleText() {
        if (themeToggle) {
            const currentTheme = body.getAttribute('data-theme');
            themeToggle.textContent = currentTheme === 'dark' ? 'Light' : 'Dark';
        }
    }
    
    // Mobile Navigation - Frosted Glass Sidebar
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const overlay = document.querySelector('.overlay');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // Toggle mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            toggleMobileMenu();
        });
    }
    
    // Close menu when clicking outside
    if (overlay) {
        overlay.addEventListener('click', function() {
            closeMobileMenu();
        });
    }
    
    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMobileMenu();
        });
    });
    
    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }
    
    function closeMobileMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
        body.style.overflow = '';
    }
    
    // Car Data for Inventory Page
    const carsData = [
        {
            id: 1,
            name: 'Toyota Camry 2020',
            price: '₦12,500,000',
            year: '2020',
            mileage: '25,000 km',
            transmission: 'Automatic',
            fuelType: 'Petrol',
            brand: 'Toyota',
            images: [
                'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
                'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
            ],
            description: 'Well-maintained Toyota Camry with excellent fuel efficiency. Perfect for Nigerian roads with reliable performance and comfort.',
            features: ['Air Conditioning', 'Power Steering', 'Electric Windows', 'ABS Brakes', 'Airbags']
        },
        {
            id: 2,
            name: 'Honda Accord 2019',
            price: '₦11,800,000',
            year: '2019',
            mileage: '32,000 km',
            transmission: 'Automatic',
            fuelType: 'Petrol',
            brand: 'Honda',
            images: [
                'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
                'https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
            ],
            description: 'Reliable Honda Accord with spacious interior and advanced safety features. Ideal for city driving and long trips.',
            features: ['Sunroof', 'Leather Seats', 'Bluetooth', 'Backup Camera', 'Cruise Control']
        },
        {
            id: 3,
            name: 'Toyota RAV4 2021',
            price: '₦16,200,000',
            year: '2021',
            mileage: '18,000 km',
            transmission: 'Automatic',
            fuelType: 'Petrol',
            brand: 'Toyota',
            images: [
                'https://images.unsplash.com/photo-1549399046-4b3c73a99c22?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
                'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
            ],
            description: 'Modern SUV perfect for Nigerian families. Excellent ground clearance and 4WD capability for any terrain.',
            features: ['4WD', 'Navigation System', 'Premium Sound', 'Keyless Entry', 'LED Headlights']
        },
        {
            id: 4,
            name: 'Mercedes-Benz C-Class 2019',
            price: '₦18,500,000',
            year: '2019',
            mileage: '28,000 km',
            transmission: 'Automatic',
            fuelType: 'Petrol',
            brand: 'Mercedes-Benz',
            images: [
                'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
                'https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
            ],
            description: 'Luxury sedan with premium features and exceptional comfort. German engineering at its finest.',
            features: ['Premium Interior', 'Advanced Safety', 'Performance Engine', 'Climate Control', 'Premium Audio']
        },
        {
            id: 5,
            name: 'Hyundai Elantra 2020',
            price: '₦8,900,000',
            year: '2020',
            mileage: '22,000 km',
            transmission: 'Automatic',
            fuelType: 'Petrol',
            brand: 'Hyundai',
            images: [
                'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
                'https://images.unsplash.com/photo-1494905998402-395d579af36f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
            ],
            description: 'Affordable and reliable sedan with modern features. Great value for money with excellent warranty.',
            features: ['Touchscreen Display', 'Rear Camera', 'USB Connectivity', 'Smart Key', 'Electronic Stability']
        },
        {
            id: 6,
            name: 'Ford Explorer 2020',
            price: '₦19,800,000',
            year: '2020',
            mileage: '31,000 km',
            transmission: 'Automatic',
            fuelType: 'Petrol',
            brand: 'Ford',
            images: [
                'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
                'https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
            ],
            description: 'Powerful SUV with 7-seater capacity. Perfect for large families with towing capability.',
            features: ['7 Seats', '4WD', 'Towing Package', 'Third Row', 'Entertainment System']
        }
    ];
    
    // Car Details Modal Functionality
    const modal = document.querySelector('.modal');
    const modalClose = document.querySelector('.modal-close');
    
    // Initialize car inventory if on inventory page
    if (document.querySelector('.cars-grid')) {
        displayCars(carsData);
        initializeFilters();
    }
    
    function displayCars(cars) {
        const carsGrid = document.querySelector('.cars-grid');
        if (!carsGrid) return;
        
        carsGrid.innerHTML = cars.map(car => `
            <div class="car-card" data-brand="${car.brand}" data-year="${car.year}" data-fuel="${car.fuelType}">
                <img src="${car.images[0]}" alt="${car.name}" loading="lazy">
                <div class="car-info">
                    <h3>${car.name}</h3>
                    <div class="car-price">${car.price}</div>
                    <div class="car-details">
                        <span>${car.year}</span>
                        <span>${car.mileage}</span>
                        <span>${car.transmission}</span>
                        <span>${car.fuelType}</span>
                    </div>
                    <button class="btn" onclick="showCarDetails(${car.id})">View Details</button>
                </div>
            </div>
        `).join('');
    }
    
    // Make showCarDetails global
    window.showCarDetails = function(carId) {
        const car = carsData.find(c => c.id === carId);
        if (!car || !modal) return;
        
        const modalBody = modal.querySelector('.modal-body');
        const modalImages = modal.querySelector('.modal-images');
        
        // Update modal content
        if (modalImages) {
            modalImages.innerHTML = `<img src="${car.images[0]}" alt="${car.name}">`;
        }
        
        if (modalBody) {
            modalBody.innerHTML = `
                <h2 class="modal-title">${car.name}</h2>
                <div class="modal-price">${car.price}</div>
                <div class="modal-specs">
                    <div class="spec-item">
                        <div class="spec-label">Year</div>
                        <div class="spec-value">${car.year}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Mileage</div>
                        <div class="spec-value">${car.mileage}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Transmission</div>
                        <div class="spec-value">${car.transmission}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Fuel Type</div>
                        <div class="spec-value">${car.fuelType}</div>
                    </div>
                </div>
                <p style="margin-bottom: 1.5rem; color: var(--text-secondary); line-height: 1.6;">${car.description}</p>
                <div style="margin-bottom: 1.5rem;">
                    <h4 style="margin-bottom: 1rem; color: var(--text-primary);">Key Features:</h4>
                    <ul style="list-style: none; padding: 0;">
                        ${car.features.map(feature => `
                            <li style="padding: 0.5rem 0; border-bottom: 1px solid var(--border-color); color: var(--text-secondary);">
                                ✓ ${feature}
                            </li>
                        `).join('')}
                    </ul>
                </div>
                <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    <a href="https://wa.me/2348123456789?text=I'm interested in ${car.name} - ${car.price}" class="btn" target="_blank">Book Test Drive</a>
                    <a href="contact.html" class="btn btn-outline">Contact Us</a>
                </div>
            `;
        }
        
        modal.classList.add('active');
        body.style.overflow = 'hidden';
    };
    
    // Close modal functionality
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            body.style.overflow = '';
        }
    }
    
    // Keyboard navigation for modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Filter functionality for inventory
    function initializeFilters() {
        const brandFilter = document.querySelector('#brand-filter');
        const yearFilter = document.querySelector('#year-filter');
        const fuelFilter = document.querySelector('#fuel-filter');
        const minPriceFilter = document.querySelector('#min-price');
        const maxPriceFilter = document.querySelector('#max-price');
        
        // Add event listeners for filters
        [brandFilter, yearFilter, fuelFilter, minPriceFilter, maxPriceFilter].forEach(filter => {
            if (filter) {
                filter.addEventListener('change', applyFilters);
                filter.addEventListener('input', applyFilters);
            }
        });
    }
    
    function applyFilters() {
        const brandFilter = document.querySelector('#brand-filter')?.value || '';
        const yearFilter = document.querySelector('#year-filter')?.value || '';
        const fuelFilter = document.querySelector('#fuel-filter')?.value || '';
        const minPrice = parseInt(document.querySelector('#min-price')?.value) || 0;
        const maxPrice = parseInt(document.querySelector('#max-price')?.value) || Infinity;
        
        let filteredCars = carsData.filter(car => {
            const carPrice = parseInt(car.price.replace(/[₦,]/g, ''));
            
            return (
                (brandFilter === '' || car.brand === brandFilter) &&
                (yearFilter === '' || car.year === yearFilter) &&
                (fuelFilter === '' || car.fuelType === fuelFilter) &&
                (carPrice >= minPrice && carPrice <= maxPrice)
            );
        });
        
        displayCars(filteredCars);
        
        // Show "no results" message if needed
        const carsGrid = document.querySelector('.cars-grid');
        if (filteredCars.length === 0 && carsGrid) {
            carsGrid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-secondary);">
                    <h3>No cars match your filters</h3>
                    <p>Try adjusting your search criteria</p>
                </div>
            `;
        }
    }
    
    // Contact Form Validation and Submission
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !phone || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            if (!isValidPhone(phone)) {
                showNotification('Please enter a valid Nigerian phone number', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
            contactForm.reset();
        });
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function isValidPhone(phone) {
        const phoneRegex = /^(\+234|0)[789][01]\d{8}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }
    
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007bff'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            font-weight: 500;
            max-width: 300px;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }
    
    // Newsletter Subscription
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            emailInput.value = '';
        });
    }
    
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Scroll Animation Trigger
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
    
    // Add fade-in class to elements that should animate
    document.querySelectorAll('.car-card, .service-card, .blog-card, .gallery-item').forEach(el => {
        el.classList.add('fade-in');
    });
    
    // Initialize animations after a short delay
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });
    }, 100);
    
    // Lazy Loading for Images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    console.log('Prosperity Auto Nigeria - Website loaded successfully');
});
// assets/js/main.js
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Form submission
    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = {
                name: this.querySelector('input[type="text"]').value,
                email: this.querySelector('input[type="email"]').value,
                company: this.querySelectorAll('input[type="text"]')[1].value,
                phone: this.querySelector('input[type="tel"]').value,
                quantity: this.querySelectorAll('input[type="text"]')[2].value,
                product: this.querySelector('select').value,
                message: this.querySelector('textarea').value
            };
            
            // In a real application, you would send this data to a server
            console.log('Enterprise quote request submitted:', formData);
            
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'form-success';
            successMessage.innerHTML = `
                <div style="background: #d4edda; color: #155724; padding: 15px; border-radius: 4px; margin-top: 20px; border: 1px solid #c3e6cb;">
                    <i class="fas fa-check-circle"></i> Thank you for your quote request! Our enterprise sales team will contact you within 24 hours.
                </div>
            `;
            
            // Remove any existing success message
            const existingSuccess = this.querySelector('.form-success');
            if (existingSuccess) existingSuccess.remove();
            
            this.appendChild(successMessage);
            
            // Reset form after 3 seconds
            setTimeout(() => {
                this.reset();
                successMessage.remove();
            }, 3000);
        });
    }
    
    // Sticky navigation on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
    
    // Update active navigation link based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Animate elements on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.product-card, .solution-card, .feature-item, .value');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animation
    const animatedElements = document.querySelectorAll('.product-card, .solution-card, .feature-item, .value');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Run on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Update year in footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    
    // Add Dell logo font icon
    const style = document.createElement('style');
    style.innerHTML = `
        @font-face {
            font-family: 'Dell';
            src: url('https://cdn.jsdelivr.net/npm/dell-font@1.0.0/dell.woff2') format('woff2');
        }
        .fab.fa-dell:before {
            content: "D";
            font-family: 'Dell', sans-serif;
            font-weight: bold;
        }
    `;
    document.head.appendChild(style);
});


// Product Showcase Carousel
document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.showcase-carousel');
    if (!carousel) return;

    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(track.querySelectorAll('.carousel-slide'));
    const dots = Array.from(carousel.querySelectorAll('.dot'));
    const thumbnails = Array.from(document.querySelectorAll('.thumbnail-item'));
    const prevBtn = carousel.querySelector('.prev-btn');
    const nextBtn = carousel.querySelector('.next-btn');

    let currentSlide = 0;
    let autoSlideInterval;

    function updateSlide(index) {
        // Remove active class from all slides and dots
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        thumbnails.forEach(thumb => thumb.classList.remove('active'));

        // Add active class to current slide and dot
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        thumbnails[index].classList.add('active');
        
        currentSlide = index;
    }

    function nextSlide() {
        let nextIndex = currentSlide + 1;
        if (nextIndex >= slides.length) nextIndex = 0;
        updateSlide(nextIndex);
    }

    function prevSlide() {
        let prevIndex = currentSlide - 1;
        if (prevIndex < 0) prevIndex = slides.length - 1;
        updateSlide(prevIndex);
    }

    // Event Listeners
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => updateSlide(index));
    });

    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', () => updateSlide(index));
    });

    // Auto slide
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Start auto slide
    startAutoSlide();

    // Pause auto slide on hover
    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', startAutoSlide);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        }
    });

    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
            stopAutoSlide();
            startAutoSlide();
        }
    }
});

// Premium Product Showcase
document.addEventListener('DOMContentLoaded', function() {
    const showcase = document.querySelector('.premium-showcase');
    if (!showcase) return;

    const productDisplays = showcase.querySelectorAll('.product-display');
    const selectorItems = showcase.querySelectorAll('.selector-item');
    const viewerDots = showcase.querySelectorAll('.viewer-dot');
    const prevBtn = showcase.querySelector('.prev-btn');
    const nextBtn = showcase.querySelector('.next-btn');

    // Product data for each series
    const productData = {
        latitude: {
            title: "Dell Latitude 7440",
            category: "Business Essential Laptop",
            specs: {
                performance: {
                    Processor: "Intel Core i7-1365U vPro®",
                    Memory: "32GB LPDDR5 5200MHz",
                    Storage: "1TB NVMe Gen4 SSD",
                    Graphics: "Intel Iris Xe Graphics"
                },
                display: {
                    Size: '14" FHD+ (1920 x 1200)',
                    Brightness: "500 nits, Anti-glare",
                    Touch: "Optional Touch Display"
                },
                security: {
                    BIOS: "Dell SafeBIOS",
                    Authentication: "Fingerprint + IR Camera",
                    Encryption: "TPM 2.0, BitLocker"
                }
            },
            price: "1,849.99"
        },
        precision: {
            title: "Dell Precision 7680",
            category: "Mobile Workstation",
            specs: {
                performance: {
                    Processor: "Intel Xeon W-2400 Series",
                    Memory: "64GB DDR5 ECC",
                    Storage: "2TB NVMe Gen4 SSD RAID 0",
                    Graphics: "NVIDIA RTX 5000 Ada"
                },
                display: {
                    Size: '16" 4K UHD+ (3840 x 2400)',
                    Brightness: "600 nits, Anti-glare",
                    Touch: "10-point Multi-touch"
                },
                security: {
                    BIOS: "Dell SafeBIOS Plus",
                    Authentication: "Smart Card + Fingerprint",
                    Encryption: "TPM 2.0, Dell Data Protection"
                }
            },
            price: "3,299.99"
        },
        xps: {
            title: "Dell XPS 15 9530",
            category: "Premium Performance Laptop",
            specs: {
                performance: {
                    Processor: "Intel Core i9-13900H",
                    Memory: "64GB DDR5 5200MHz",
                    Storage: "4TB NVMe Gen4 SSD",
                    Graphics: "NVIDIA GeForce RTX 4070"
                },
                display: {
                    Size: '15.6" 4K OLED Touch',
                    Brightness: "400 nits, HDR 500",
                    Touch: "10-point Multi-touch"
                },
                security: {
                    BIOS: "Dell SafeBIOS",
                    Authentication: "Windows Hello IR Camera",
                    Encryption: "TPM 2.0, BitLocker"
                }
            },
            price: "2,899.99"
        },
        vostro: {
            title: "Dell Vostro 16 5630",
            category: "Small Business Solution",
            specs: {
                performance: {
                    Processor: "Intel Core i7-1360P",
                    Memory: "16GB DDR4 3200MHz",
                    Storage: "512GB NVMe SSD",
                    Graphics: "Intel Iris Xe Graphics"
                },
                display: {
                    Size: '16" FHD+ (1920 x 1200)',
                    Brightness: "300 nits, Anti-glare",
                    Touch: "Non-touch"
                },
                security: {
                    BIOS: "Dell SafeBIOS",
                    Authentication: "Fingerprint Reader",
                    Encryption: "TPM 2.0"
                }
            },
            price: "1,249.99"
        }
    };

    let currentProduct = 'latitude';
    let autoRotateInterval;

    function updateProductDisplay(product) {
        // Update active states
        productDisplays.forEach(display => {
            display.classList.remove('active');
            if (display.dataset.product === product) {
                display.classList.add('active');
            }
        });

        selectorItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.product === product) {
                item.classList.add('active');
            }
        });

        viewerDots.forEach((dot, index) => {
            dot.classList.remove('active');
            if (index === Array.from(selectorItems).findIndex(item => item.dataset.product === product)) {
                dot.classList.add('active');
            }
        });

        // Update product details
        const data = productData[product];
        const detailsPanel = showcase.querySelector('.product-details');
        
        detailsPanel.querySelector('.product-title').textContent = data.title;
        detailsPanel.querySelector('.product-category').textContent = data.category;
        detailsPanel.querySelector('.price-amount').innerHTML = `$${data.price.split('.')[0]}<sup>.${data.price.split('.')[1]}</sup>`;

        // Update specifications
        const specCategories = detailsPanel.querySelectorAll('.spec-category');
        specCategories.forEach(category => {
            const type = category.querySelector('h4 i').className.includes('microchip') ? 'performance' :
                        category.querySelector('h4 i').className.includes('desktop') ? 'display' : 'security';
            
            const specItems = category.querySelectorAll('.spec-item');
            const specs = data.specs[type];
            
            specItems.forEach((item, index) => {
                const key = Object.keys(specs)[index];
                if (key && specs[key]) {
                    item.querySelector('.spec-name').textContent = key;
                    item.querySelector('.spec-value').textContent = specs[key];
                }
            });
        });

        currentProduct = product;
    }

    // Auto-rotate products
    function startAutoRotate() {
        autoRotateInterval = setInterval(() => {
            const products = ['latitude', 'precision', 'xps', 'vostro'];
            const currentIndex = products.indexOf(currentProduct);
            const nextIndex = (currentIndex + 1) % products.length;
            updateProductDisplay(products[nextIndex]);
        }, 5000);
    }

    function stopAutoRotate() {
        clearInterval(autoRotateInterval);
    }

    // Event Listeners
    selectorItems.forEach(item => {
        item.addEventListener('click', () => {
            updateProductDisplay(item.dataset.product);
            stopAutoRotate();
            startAutoRotate();
        });
    });

    viewerDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.dataset.index);
            const product = Array.from(selectorItems)[index].dataset.product;
            updateProductDisplay(product);
            stopAutoRotate();
            startAutoRotate();
        });
    });

    prevBtn.addEventListener('click', () => {
        const products = ['latitude', 'precision', 'xps', 'vostro'];
        const currentIndex = products.indexOf(currentProduct);
        const prevIndex = (currentIndex - 1 + products.length) % products.length;
        updateProductDisplay(products[prevIndex]);
        stopAutoRotate();
        startAutoRotate();
    });

    nextBtn.addEventListener('click', () => {
        const products = ['latitude', 'precision', 'xps', 'vostro'];
        const currentIndex = products.indexOf(currentProduct);
        const nextIndex = (currentIndex + 1) % products.length;
        updateProductDisplay(products[nextIndex]);
        stopAutoRotate();
        startAutoRotate();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (showcase.getBoundingClientRect().top < window.innerHeight && 
            showcase.getBoundingClientRect().bottom > 0) {
            
            if (e.key === 'ArrowLeft') {
                prevBtn.click();
            } else if (e.key === 'ArrowRight') {
                nextBtn.click();
            }
        }
    });

    // Mouse wheel navigation
    showcase.addEventListener('wheel', (e) => {
        e.preventDefault();
        if (e.deltaY > 0) {
            nextBtn.click();
        } else {
            prevBtn.click();
        }
    }, { passive: false });

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    showcase.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    showcase.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextBtn.click();
            } else {
                prevBtn.click();
            }
        }
    }

    // Button interactions
    const enterpriseBtn = showcase.querySelector('.btn-enterprise');
    const specsBtn = showcase.querySelector('.btn-specs');

    enterpriseBtn.addEventListener('click', () => {
        window.location.href = '#contact';
    });

    specsBtn.addEventListener('click', () => {
        // Create a modal with full specifications
        showSpecsModal(currentProduct);
    });

    function showSpecsModal(product) {
        const data = productData[product];
        const modal = document.createElement('div');
        modal.className = 'specs-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${data.title} - Full Specifications</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <pre>${JSON.stringify(data.specs, null, 2)}</pre>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        modal.querySelector('.close-modal').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
    }

    // Add 3D hover effect to product images
    productDisplays.forEach(display => {
        const image = display.querySelector('.product-image');
        display.addEventListener('mousemove', (e) => {
            const rect = display.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xRotation = ((y - rect.height / 2) / rect.height) * 10;
            const yRotation = ((x - rect.width / 2) / rect.width) * 10;
            
            image.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale(1.05)`;
        });
        
        display.addEventListener('mouseleave', () => {
            image.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // Initialize
    startAutoRotate();
    
    // Pause on hover
    showcase.addEventListener('mouseenter', stopAutoRotate);
    showcase.addEventListener('mouseleave', startAutoRotate);
});










/*

// assets/js/main.js
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Form submission
    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = {
                name: this.querySelector('input[type="text"]').value,
                email: this.querySelector('input[type="email"]').value,
                company: this.querySelectorAll('input[type="text"]')[1].value,
                units: this.querySelectorAll('input[type="text"]')[2].value,
                product: this.querySelector('select').value
            };
            
            // In a real application, you would send this data to a server
            console.log('Quote request submitted:', formData);
            
            // Show success message
            alert('Thank you for your quote request! Our sales team will contact you within 24 hours.');
            
            // Reset form
            this.reset();
        });
    }
    
    // Sticky navigation on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Animate elements on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.product-card, .service-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animation
    const productCards = document.querySelectorAll('.product-card');
    const serviceCards = document.querySelectorAll('.service-card');
    
    productCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Run on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Update year in footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});


*/
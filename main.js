// Custom Cursor Logic
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

document.addEventListener('mousemove', (e) => {
    if (isTouchDevice) return;
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0
    });
    gsap.to(follower, {
        x: e.clientX - 15,
        y: e.clientY - 15,
        duration: 0.2,
        ease: "power2.out"
    });
});

// Mobile Menu Logic
const mobileToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle && navLinks) {
    mobileToggle.onclick = () => {
        navLinks.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    };

    // Close menu when clicking links
    navLinks.querySelectorAll('a').forEach(link => {
        link.onclick = () => {
            navLinks.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.replace('fa-times', 'fa-bars');
        };
    });
}

// Magnetic Buttons and Hover Effect
const interactiveElements = document.querySelectorAll('a, button, .product-3d-wrapper');

interactiveElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        if (isTouchDevice) return;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        if (el.tagName === 'BUTTON' || el.tagName === 'A') {
            gsap.to(el, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: "power2.out"
            });
        }

        gsap.to(follower, {
            scale: 2.5,
            backgroundColor: "rgba(255,255,255,0.1)",
            border: "none",
            duration: 0.3
        });
    });

    el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        gsap.to(follower, {
            scale: 1,
            backgroundColor: "transparent",
            border: "1px solid rgba(255,255,255,0.5)",
            duration: 0.3
        });
    });
});

// registers GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Hero Entrance Animation
window.addEventListener('load', () => {
    const tl = gsap.timeline();

    tl.from('.reveal-text', {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "power4.out"
    })
        .from('.hero-visual', {
            scale: 0.8,
            opacity: 0,
            duration: 2,
            ease: "expo.out"
        }, "-=1")
        .from('nav', {
            y: -50,
            opacity: 0,
            duration: 1
        }, "-=1.5");
});

// Carousel Logic
const carouselTrack = document.getElementById('carousel-track');
const carouselSlides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.getElementById('carousel-prev');
const nextBtn = document.getElementById('carousel-next');
const indicators = document.querySelectorAll('.indicator');

let currentSlide = 0;
const totalSlides = carouselSlides.length;

function updateCarousel() {
    // Move the track (left to right scroll)
    const offset = -currentSlide * 100;
    if (carouselTrack) {
        carouselTrack.style.transform = `translateX(${offset}%)`;
    }

    // Update indicators
    indicators.forEach((indicator, index) => {
        if (index === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });

    // Update 3D Color if available
    const productColors = [
        "#d4af37", // Midnight Serum
        "#a5f3fc", // Cloud Cleanser
        "#fdfcf0", // Silk Essence Cream
        "#fda4af", // Radiance Toner
        "#ef4444", // Spotoff Serum
        "#22c55e", // Strength Elixir
        "#ffffff"  // Trend Essence
    ];

    if (window.updateProduct3D && productColors[currentSlide]) {
        window.updateProduct3D(productColors[currentSlide]);
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

// Button event listeners
if (nextBtn) nextBtn.addEventListener('click', nextSlide);
if (prevBtn) prevBtn.addEventListener('click', prevSlide);

// Indicator event listeners
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentSlide = index;
        updateCarousel();
    });
});

// Auto-scroll carousel every 5 seconds
let autoScrollInterval = setInterval(nextSlide, 5000);

// Pause auto-scroll on hover
const carouselContainer = document.querySelector('.carousel-container');
if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoScrollInterval);
    });

    carouselContainer.addEventListener('mouseleave', () => {
        autoScrollInterval = setInterval(nextSlide, 5000);
    });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
});

// Touch/Swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

if (carouselContainer) {
    carouselContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    carouselContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
}

function handleSwipe() {
    if (touchEndX < touchStartX - 50) nextSlide(); // Swipe left
    if (touchEndX > touchStartX + 50) prevSlide(); // Swipe right
}

// Initialize carousel
if (carouselTrack) {
    updateCarousel();
}


// Shopping Cart Logic
let cart = [];
try {
    const savedCart = localStorage.getItem('pharmazest_cart');
    if (savedCart) cart = JSON.parse(savedCart);
    if (!Array.isArray(cart)) cart = [];
} catch (e) {
    console.error("Cart loading failed:", e);
    cart = [];
}

const cartSidebar = document.getElementById('cart-sidebar');
const cartBtn = document.querySelector('.cart-btn');
const closeCartBtn = document.querySelector('.close-cart');
const cartItemsContainer = document.querySelector('.cart-items');
const cartTotalElement = document.querySelector('.total-amount');
const cartCountElement = document.querySelector('.cart-btn'); // Using this to update counter

function toggleCart() {
    if (cartSidebar) cartSidebar.classList.toggle('active');
}

if (cartBtn) cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    toggleCart();
});

if (closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);

function updateCartUI() {
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty</div>';
        } else {
            cart.forEach((item, index) => {
                const itemElement = document.createElement('div');
                itemElement.className = 'cart-item';
                itemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)} x ${item.quantity || 1}</p>
                        <button class="remove-item" onclick="removeFromCart(${index})">Remove</button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemElement);
            });
        }
    }

    let total = cart.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);
    if (cartTotalElement) cartTotalElement.textContent = `$${total.toFixed(2)}`;
    if (cartCountElement) {
        const count = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
        cartCountElement.textContent = `Cart (${count})`;
    }
    localStorage.setItem('pharmazest_cart', JSON.stringify(cart));

    // Update Checkout Page Order Summary & States
    const checkoutItemList = document.getElementById('checkout-item-list');
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutTotal = document.getElementById('checkout-total');
    const mainCheckoutView = document.getElementById('checkout-main-view');
    const emptyCheckoutView = document.getElementById('empty-checkout-view');

    if (mainCheckoutView && emptyCheckoutView) {
        if (cart.length === 0) {
            mainCheckoutView.style.display = 'none';
            emptyCheckoutView.style.display = 'flex';
        } else {
            mainCheckoutView.style.display = 'grid';
            emptyCheckoutView.style.display = 'none';
        }
    }

    if (checkoutItemList) {
        checkoutItemList.innerHTML = '';
        cart.forEach((item, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'checkout-item-mini';
            itemDiv.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div style="flex:1;">
                    <h4 style="font-size: 0.9rem;">${item.name}</h4>
                    <p style="font-size: 0.8rem; opacity: 0.6;">$${item.price.toFixed(2)} x ${item.quantity || 1}</p>
                </div>
                <button class="remove-checkout-item" onclick="removeFromCart(${index})" title="Remove">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            checkoutItemList.appendChild(itemDiv);
        });
    }

    if (checkoutSubtotal) checkoutSubtotal.textContent = `$${total.toFixed(2)}`;
    if (checkoutTotal) checkoutTotal.textContent = `$${(total + 5).toFixed(2)}`; // $5 shipping
}

window.addToCart = function (name, price, image, quantity = 1) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + quantity;
    } else {
        cart.push({ name, price, image, quantity });
    }

    updateCartUI();
    if (cartSidebar && !cartSidebar.classList.contains('active')) {
        toggleCart();
    }

    // Pulse effect on cart button
    if (cartBtn) {
        gsap.to(cartBtn, {
            scale: 1.2,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            onComplete: () => gsap.set(cartBtn, { clearProps: "scale" })
        });
    }
};

window.removeFromCart = function (index) {
    cart.splice(index, 1);
    updateCartUI();
};

// Intercept all "Add to Cart" buttons
document.querySelectorAll('.btn-outline').forEach(btn => {
    // Check if button is inside a product card to avoid header/footer buttons
    const card = btn.closest('.product-card');
    if (card) {
        btn.addEventListener('click', function () {
            const name = (card.querySelector('h3') || card.querySelector('h2')).textContent;
            const priceText = this.textContent.match(/\$(\d+)/);
            const price = priceText ? parseInt(priceText[1]) : 0;
            const imgElement = card.querySelector('img');
            const image = imgElement ? imgElement.src : '';

            addToCart(name, price, image);
        });
    }
});

// Initial UI Update
updateCartUI();

// Checkout Redirection & Purchase
const checkoutRedirectBtn = document.querySelector('.checkout-btn');
if (checkoutRedirectBtn) {
    checkoutRedirectBtn.onclick = (e) => {
        e.preventDefault();
        localStorage.setItem('pharmazest_cart', JSON.stringify(cart));
        window.location.href = 'checkout.html';
    };
}

// Payment Selection Logic
const paymentRadios = document.querySelectorAll('input[name="payment"]');
const cardDetails = document.getElementById('card-details');

if (paymentRadios.length > 0 && cardDetails) {
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            // Update UI class for labels
            document.querySelectorAll('.glass-radio').forEach(r => r.classList.remove('active'));
            radio.closest('.glass-radio').classList.add('active');

            // Toggle Card Detail Fields
            if (radio.value === 'card') {
                gsap.to(cardDetails, { height: 'auto', opacity: 1, duration: 0.5, ease: "power2.out", display: 'block' });
                // Set required attribute back
                cardDetails.querySelectorAll('input').forEach(input => input.required = true);
            } else {
                gsap.to(cardDetails, { height: 0, opacity: 0, duration: 0.5, ease: "power2.in", display: 'none' });
                // Remove required attribute so validation passes for COD
                cardDetails.querySelectorAll('input').forEach(input => input.required = false);
            }
        });
    });
}

// Complete Purchase Validation & Success
const completePurchaseBtn = document.getElementById('complete-purchase-btn');
const successModal = document.getElementById('success-modal');
const successHomeBtn = document.getElementById('success-home-btn');

if (completePurchaseBtn) {
    completePurchaseBtn.onclick = () => {
        // Collect all visible required fields
        const allRequiredFields = document.querySelectorAll('.checkout-form .glass-input[required]');
        let isValid = true;

        allRequiredFields.forEach(field => {
            // Check if field is actually visible (not inside hidden card-details)
            const isVisible = field.offsetParent !== null;

            if (isVisible && !field.value.trim()) {
                isValid = false;
                field.style.borderColor = "#ef4444";
                gsap.to(field, { x: 10, duration: 0.1, yoyo: true, repeat: 3 });
            } else {
                field.style.borderColor = "var(--glass-border)";
            }
        });

        if (isValid) {
            if (successModal) {
                successModal.classList.add('active');
                localStorage.removeItem('pharmazest_cart');
                cart = [];
                updateCartUI();
            }
        }
    };
}

if (successHomeBtn) {
    successHomeBtn.onclick = () => {
        window.location.href = 'index.html';
    };
}

// Parallax for Background images
if (document.querySelector('.parallax-img')) {
    gsap.to('.parallax-img', {
        scrollTrigger: {
            trigger: heroSection || 'body',
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: 100
    });
}

// --- HERO PRODUCT CYCLE LOGIC (Added per user request) ---
const heroProducts = [
    { category: "Revitalize", title: "Midnight Serum", desc: "Experience pharmaceutical-grade skincare engineered for aesthetic perfection.", price: "$45", color: "#d4af37", productId: 0 },
    { category: "Purify", title: "Cloud Cleanser", desc: "Gentle micro-foaming technology that preserves natural moisture barriers.", price: "$32", color: "#a8dadc", productId: 1 },
    { category: "Hydrate", title: "Silk Essence", desc: "Velvet-shield hydration complex for a luminous, healthy glow.", price: "$58", color: "#e0f2f1", productId: 2 },
    { category: "Balance", title: "Radiance Toner", desc: "PH-optimizing formula with Alpine rose water and mineral ferments.", price: "$28", color: "#f4dada", productId: 3 },
    { category: "Clear", title: "Spotoff Serum", desc: "Advanced targeted formula to eliminate blemishes and prevent breakouts.", price: "$45", color: "#d62828", productId: 4 },
    { category: "Power", title: "Strength Elixir", desc: "Enriched with biotin to promote hair resilience and natural power.", price: "$58", color: "#2a9d8f", productId: 5 },
    { category: "Glow", title: "Trend Essence", desc: "Cutting-edge whitening innovations for a luminous, clinical glow.", price: "$72", color: "#ffffff", productId: 6 }
];

let currentHeroIndex = 0;
let displayedProductId = 0; // Track which product ID is currently displayed

function updateHeroProduct() {
    const p = heroProducts[currentHeroIndex];

    // Update Text Elements
    if (document.getElementById("dynamic-tag")) document.getElementById("dynamic-tag").innerText = p.category;
    if (document.getElementById("dynamic-title")) document.getElementById("dynamic-title").innerText = p.title;
    if (document.getElementById("dynamic-desc")) document.getElementById("dynamic-desc").innerText = p.desc;
    if (document.getElementById("dynamic-cta")) document.getElementById("dynamic-cta").innerText = `ADD TO CART - ${p.price}`;

    // Track current product ID 
    displayedProductId = p.productId;

    // Update 3D Model Color
    if (typeof window.updateProduct3D === 'function') {
        window.updateProduct3D(p.color);
    }

    currentHeroIndex = (currentHeroIndex + 1) % heroProducts.length;
}

// Cycle products every 3 seconds
setInterval(updateHeroProduct, 3000);

// --- VIEW DETAIL & ADD TO CART BUTTON HANDLERS ---
const viewDetailBtn = document.getElementById('view-detail-btn');
const dynamicCtaBtn = document.getElementById('dynamic-cta');

// Product Info Store
const allProducts = [
    { name: "Midnight Serum", price: 45, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600" },
    { name: "Cloud Cleanser", price: 32, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=600" },
    { name: "Silk Essence Cream", price: 58, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=600" },
    { name: "Radiance Toner", price: 28, image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=600" },
    { name: "Spotoff Serum", price: 45, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600" },
    { name: "Strength Elixir", price: 58, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=600" },
    { name: "Trend Essence", price: 72, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600" }
];

if (viewDetailBtn) {
    viewDetailBtn.addEventListener('click', () => {
        window.location.href = `product.html?id=${displayedProductId}`;
    });
}

if (dynamicCtaBtn) {
    dynamicCtaBtn.addEventListener('click', () => {
        const product = allProducts[displayedProductId];
        if (product) {
            window.addToCart(product.name, product.price, product.image, 1);
        }
    });
}

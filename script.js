
function initMemberImages() {
    const avatars = document.querySelectorAll('.member-image[data-image]');
    avatars.forEach(avatar => {
        const url = avatar.getAttribute('data-image');
        if (url) {
            avatar.style.backgroundImage = `url('${url}')`;
            avatar.classList.add('has-photo');
        }
    });
}


document.addEventListener('DOMContentLoaded', function() {
    
    initNavigation();
    initAnimations();
    initMusicPlayer();
    // initShoppingCart(); // disabled temporarily
    initContactForm();
    initScrollEffects();
    initParticleSystem();
    initMemberImages(); 
    initLanguageSelector();
    
    
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }, 2500);
});

function initLanguageSelector() {
    const LANG_KEY = 'site_lang';
    const defaultLang = localStorage.getItem(LANG_KEY) || 'tr';
    const toggle = document.getElementById('lang-toggle');

    const translations = {
        en: {
            'nav.home': 'HOME',
            'nav.about': 'ABOUT',
            'nav.music': 'MUSIC',
            'nav.merch': 'MERCH',
            'nav.tour': 'TOUR',
            'nav.contact': 'CONTACT',
            'hero.subtitle': 'MELANCHOLIC ALTERNATIVE ROCK',
            'btn.listen': 'LISTEN NOW',
            'btn.shop': 'SHOP MERCH',
            'section.about.title': 'ABOUT THE BAND',
            'section.music.title': 'LATEST TRACKS',
            'section.merch.title': 'OFFICIAL MERCHANDISE',
            'section.tour.title': 'UPCOMING SHOWS',
            'section.contact.title': 'GET IN TOUCH',
            'merch.tshirt.name': 'Sergüzeşt band tshirt',
            'merch.hoodie.name': 'Hoodie',
            'merch.poster.name': 'sarkiyla alakali poster',
            'merch.vinyl.name': 'Vinyl',
            'btn.add_to_cart': 'ADD TO CART',
            'btn.quick_view': 'QUICK VIEW',
            'cart.header': 'SHOPPING CART',
            'btn.checkout': 'CHECKOUT',
            'contact.booking': 'BOOKING & INQUIRIES',
            'contact.email': '📧 booking@serguzest.com',
            'contact.phone': '📱 +90 (555) 123-3244',
            'contact.name.placeholder': 'Your Name',
            'contact.email.placeholder': 'Your Email',
            'contact.message.placeholder': 'Your Message',
            'btn.send_message': 'SEND MESSAGE',
            'footer.copy': '© 2025 Sergüzeşt. All rights reserved. | Kemal baba yapmistir biat edin.'
        },
        tr: {
            'nav.home': 'ANASAYFA',
            'nav.about': 'HAKKINDA',
            'nav.music': 'MÜZİK',
            'nav.merch': 'ÜRÜNLER',
            'nav.tour': 'TUR',
            'nav.contact': 'İLETİŞİM',
            'hero.subtitle': 'MELANKOLİK ALTERNATİF ROCK',
            'btn.listen': 'DİNLE',
            'btn.shop': 'MAĞAZA',
            'section.about.title': 'GRUP HAKKINDA',
            'section.music.title': 'SON PARÇALAR',
            'section.merch.title': 'RESMİ ÜRÜNLER',
            'section.tour.title': 'YAKLAŞAN GÖSTERİLER',
            'section.contact.title': 'İLETİŞİME GEÇİN',
            'merch.tshirt.name': 'Sergüzeşt band tişörtü',
            'merch.hoodie.name': 'Kapüşonlu Sweatshirt',
            'merch.poster.name': 'şarkıyla alakalı poster',
            'merch.vinyl.name': 'Plak',
            'btn.add_to_cart': 'SEPETE EKLE',
            'btn.quick_view': 'HIZLI BAKIŞ',
            'cart.header': 'SEPET',
            'btn.checkout': 'SATIN AL',
            'contact.booking': 'REZERVASYON & SORULAR',
            'contact.email': '📧 booking@serguzest.com',
            'contact.phone': '📱 +90 (555) 123-3244',
            'contact.name.placeholder': 'Adınız',
            'contact.email.placeholder': 'E-posta',
            'contact.message.placeholder': 'Mesajınız',
            'btn.send_message': 'GÖNDER',
            'footer.copy': '© 2025 Sergüzeşt. Tüm hakları saklıdır.'
        }
    };

        // member role translations
        // keys: member.<shortname>
        translations.en = Object.assign({}, translations.en, {
            'member.plot': 'Lead Vocals & Guitar',

            'section.members.title': 'Band Members',
            'member.can': 'Bass Guitar',
            'member.yusuf': 'Drums',
            'member.yavuz': 'Keyboard & Synth'
        });

        translations.tr = Object.assign({}, translations.tr, {
            'member.plot': 'Vokal & Gitar',
            'section.members.title': 'Grup Üyeleri',
            'member.can': 'Bas Gitar',
            'member.yusuf': 'Davul',
            'member.yavuz': 'Klavye & Synth'
        });

        // month abbreviation translations (maps visible text -> translated text)
        const monthTranslations = {
            en: {
                'OCT': 'OCT',
                'NOV': 'NOV'
            },
            tr: {
                'OCT': 'EKİ',
                'NOV': 'KAS'
            }
        };

    function applyTranslations(lang) {
        const map = translations[lang] || {};
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (map[key]) el.textContent = map[key];
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (map[key]) el.placeholder = map[key];
        });

            // translate month abbreviations in tour dates
            const monthMap = monthTranslations[lang] || {};
            document.querySelectorAll('.month').forEach(el => {
                const txt = el.textContent.trim().toUpperCase();
                if (monthMap[txt]) el.textContent = monthMap[txt];
            });

        // Update product display names used by cart
        window._i18n_map = map;

        if (toggle) toggle.textContent = (lang === 'tr') ? '🇹🇷' : '🇺🇸';
        localStorage.setItem(LANG_KEY, lang);
    }

    // click toggles between en and tr
    if (toggle) {
        toggle.addEventListener('click', () => {
            const current = localStorage.getItem(LANG_KEY) || 'en';
            const next = current === 'tr' ? 'en' : 'tr';
            applyTranslations(next);
        });
    }

    // set initial language
    applyTranslations(defaultLang);
}


function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            
            
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        // use CSS root background color variable and apply subtle transparency
        const rootStyle = getComputedStyle(document.documentElement);
        let baseColor = rootStyle.getPropertyValue('--dark-bg') || '#380008';
        baseColor = baseColor.trim();

        function hexToRgba(hex, alpha) {
            if (!hex) return `rgba(56,0,8,${alpha})`;
            hex = hex.replace('#', '');
            if (hex.length === 3) {
                hex = hex.split('').map(c => c + c).join('');
            }
            const bigint = parseInt(hex, 16);
            const r = (bigint >> 16) & 255;
            const g = (bigint >> 8) & 255;
            const b = bigint & 255;
            return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        }

        if (window.scrollY > 100) {
            navbar.style.background = hexToRgba(baseColor, 0.86);
            navbar.style.backdropFilter = 'blur(18px)';
        } else {
            navbar.style.background = hexToRgba(baseColor, 0.75);
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });
}


function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}


function initAnimations() {
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                
                if (entry.target.classList.contains('member')) {
                    animateBandMembers();
                }
                if (entry.target.classList.contains('merch-item')) {
                    animateMerchItems();
                }
                if (entry.target.classList.contains('tour-date')) {
                    animateTourDates();
                }
            }
        });
    }, observerOptions);

    
    const animatedElements = document.querySelectorAll('.member, .merch-item, .tour-date, .track');
    animatedElements.forEach(el => observer.observe(el));

    
    addAnimationStyles();
}

function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: slideInFade 0.8s ease-out forwards;
        }
        
        @keyframes slideInFade {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .member {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .merch-item {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .tour-date {
            opacity: 0;
            transform: translateX(-50px);
            transition: all 0.6s ease;
        }
    `;
    document.head.appendChild(style);
}

function animateBandMembers() {
    const members = document.querySelectorAll('.member');
    members.forEach((member, index) => {
        setTimeout(() => {
            member.style.opacity = '1';
            member.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

function animateMerchItems() {
    const merchItems = document.querySelectorAll('.merch-item');
    merchItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

function animateTourDates() {
    const tourDates = document.querySelectorAll('.tour-date');
    tourDates.forEach((date, index) => {
        setTimeout(() => {
            date.style.opacity = '1';
            date.style.transform = 'translateX(0)';
        }, index * 200);
    });
}


function initMusicPlayer() {
    const audioPlayer = document.getElementById('audioPlayer');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const vinylRecord = document.getElementById('vinyl-record');
    const progressFill = document.getElementById('progressFill');
    const progressHandle = document.getElementById('progressHandle');
    const progressBar = document.querySelector('.progress-bar');
    const currentTimeEl = document.getElementById('currentTime');
    const totalTimeEl = document.getElementById('totalTime');
    const volumeSlider = document.getElementById('volumeSlider');
    const tracks = document.querySelectorAll('.track');
    const trackPlayBtns = document.querySelectorAll('.track-play-btn');
    
    let currentTrackIndex = 0;
    let isPlaying = false;
    
    
    audioPlayer.volume = 0.7;
    
    
    loadTrack(0);
    
    
    preloadTrackDurations();
    
    
    playPauseBtn.addEventListener('click', togglePlayPause);
    
    
    tracks.forEach((track, index) => {
        track.addEventListener('click', () => loadTrack(index));
    });
    
    
    trackPlayBtns.forEach((btn, index) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            loadTrack(index);
            if (!isPlaying) togglePlayPause();
        });
    });
    
    
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const percentage = clickX / rect.width;
        audioPlayer.currentTime = percentage * audioPlayer.duration;
    });
    
    
    volumeSlider.addEventListener('input', (e) => {
        audioPlayer.volume = e.target.value / 100;
    });
    
    
    audioPlayer.addEventListener('loadedmetadata', updateDuration);
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', nextTrack);
    
    function loadTrack(index) {
        
        audioPlayer.pause();
        audioPlayer.currentTime = 0;
        isPlaying = false;
        playPauseBtn.classList.remove('playing');
        vinylRecord.style.animationPlayState = 'paused';
        
        currentTrackIndex = index;
        const track = tracks[index];
        const src = track.getAttribute('data-src');
        
        
        tracks.forEach(t => t.classList.remove('active'));
        track.classList.add('active');
        
        
        audioPlayer.src = src;
        audioPlayer.load();
        
        
        progressFill.style.width = '0%';
        progressHandle.style.left = '0%';
        currentTimeEl.textContent = '0:00';
        
        
        trackPlayBtns.forEach(btn => btn.textContent = '▶');
    }
    
    function togglePlayPause() {
        if (isPlaying) {
            audioPlayer.pause();
            playPauseBtn.classList.remove('playing');
            vinylRecord.style.animationPlayState = 'paused';
            trackPlayBtns[currentTrackIndex].textContent = '▶';
            isPlaying = false;
        } else {
            audioPlayer.play().then(() => {
                playPauseBtn.classList.add('playing');
                vinylRecord.style.animationPlayState = 'running';
                vinylRecord.style.animationDuration = '3s';
                trackPlayBtns[currentTrackIndex].textContent = '⏸';
                isPlaying = true;
            }).catch(error => {
                console.log('Playback failed:', error);
            });
        }
    }
    
    function updateProgress() {
        if (audioPlayer.duration && !isNaN(audioPlayer.duration)) {
            const currentTime = audioPlayer.currentTime || 0;
            const duration = audioPlayer.duration || 0;
            
            const percentage = duration > 0 ? (currentTime / duration) * 100 : 0;
            progressFill.style.width = Math.min(percentage, 100) + '%';
            progressHandle.style.left = Math.min(percentage, 100) + '%';
            
            currentTimeEl.textContent = formatTime(currentTime);
        } else {
            currentTimeEl.textContent = '0:00';
        }
    }
    
    function updateDuration() {
        if (audioPlayer.duration && !isNaN(audioPlayer.duration) && audioPlayer.duration > 0) {
            totalTimeEl.textContent = formatTime(audioPlayer.duration);
            
            
            const currentTrack = tracks[currentTrackIndex];
            const durationSpan = currentTrack.querySelector('.track-duration');
            if (durationSpan) {
                durationSpan.textContent = formatTime(audioPlayer.duration);
            }
        } else {
            totalTimeEl.textContent = '0:00';
        }
    }
    
    function formatTime(seconds) {
        if (isNaN(seconds) || seconds < 0) {
            return '0:00';
        }
        
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    
    function nextTrack() {
        const nextIndex = (currentTrackIndex + 1) % tracks.length;
        loadTrack(nextIndex);
        if (isPlaying) {
            setTimeout(() => audioPlayer.play(), 100);
        }
    }
    
    function preloadTrackDurations() {
        tracks.forEach((track, index) => {
            const src = track.getAttribute('data-src');
            const durationSpan = track.querySelector('.track-duration');
            
            if (src && durationSpan) {
                const tempAudio = new Audio();
                tempAudio.addEventListener('loadedmetadata', () => {
                    durationSpan.textContent = formatTime(tempAudio.duration);
                });
                tempAudio.addEventListener('error', () => {
                    durationSpan.textContent = '--:--';
                });
                tempAudio.src = src;
            }
        });
    }
}


function initShoppingCart() {
    let cart = [];
    let cartTotal = 0;
    
    const cartIcon = document.getElementById('cart-icon');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCart = document.getElementById('close-cart');
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    
    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            cartSidebar.classList.add('open');
        });
    }

    
    if (closeCart) {
        closeCart.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
        });
    }

    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productName = button.dataset.product;
            const productPrice = parseFloat(button.dataset.price);
            
            
            const existingItem = cart.find(item => item.name === productName);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    name: productName,
                    price: productPrice,
                    quantity: 1
                });
            }
            
            updateCartDisplay();
            animateAddToCart(button);
        });
    });

    function updateCartDisplay() {
        
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        
        cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalElement.textContent = cartTotal.toFixed(2);
        
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div>
                        <h4>${getProductDisplayName(item.name)}</h4>
                        <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                    </div>
                    <button onclick="removeFromCart('${item.name}')" class="remove-item">×</button>
                </div>
            `).join('');
        }
    }

    function getProductDisplayName(productName) {
        const displayNames = {
            'tshirt': 'Sergüzeşt Band Tee',
            'hoodie': 'Melancholy Hoodie',
            'poster': 'Fading Echoes Poster',
            'vinyl': 'Silent Screams Vinyl'
        };
        // prefer i18n map if available
        if (window._i18n_map) {
            const map = {
                'tshirt': window._i18n_map['merch.tshirt.name'],
                'hoodie': window._i18n_map['merch.hoodie.name'],
                'poster': window._i18n_map['merch.poster.name'],
                'vinyl': window._i18n_map['merch.vinyl.name']
            };
            return map[productName] || displayNames[productName] || productName;
        }
        return displayNames[productName] || productName;
    }

    function animateAddToCart(button) {
        button.style.transform = 'scale(0.95)';
        button.style.background = 'var(--secondary-color)';
        button.style.color = 'var(--dark-bg)';
        button.textContent = 'ADDED!';
        
        setTimeout(() => {
            button.style.transform = 'scale(1)';
            button.style.background = 'transparent';
            button.style.color = 'var(--secondary-color)';
            button.textContent = 'ADD TO CART';
        }, 1000);
    }

    
    window.removeFromCart = function(productName) {
        cart = cart.filter(item => item.name !== productName);
        updateCartDisplay();
    };

    
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                alert(`Thank you for your order! Total: $${cartTotal.toFixed(2)}\n\ndemo olm bu buraya kadar`);
                cart = [];
                updateCartDisplay();
                cartSidebar.classList.remove('open');
            }
        });
    }
}


function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            if (name && email && message) {
                
                const submitBtn = contactForm.querySelector('.submit-btn');
                submitBtn.textContent = 'SENDING...';
                submitBtn.disabled = true;
                
                
                setTimeout(() => {
                    submitBtn.textContent = 'MESSAGE SENT!';
                    submitBtn.style.background = 'var(--gradient-secondary)';
                    
                    
                    setTimeout(() => {
                        contactForm.reset();
                        submitBtn.textContent = 'SEND MESSAGE';
                        submitBtn.disabled = false;
                        submitBtn.style.background = 'var(--gradient-primary)';
                    }, 2000);
                }, 1500);
            }
        });
    }
}


function initScrollEffects() {
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-background');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: var(--gradient-primary);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}


function initParticleSystem() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        opacity: 0.2;
    `;
    document.body.appendChild(canvas);

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 30;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.size = Math.random() * 3 + 1;
            this.opacity = Math.random() * 0.3 + 0.1;
            this.color = Math.random() > 0.5 ? '#6b5b95' : '#88bdbc';
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.opacity;
            ctx.fill();
        }
    }

    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animate);
    }

    animate();

    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}


function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}


document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    
    document.documentElement.style.setProperty('--mouse-x', (mouseX * 100) + '%');
    document.documentElement.style.setProperty('--mouse-y', (mouseY * 100) + '%');
    
    
    if (!window.parallaxTimeout) {
        window.parallaxTimeout = setTimeout(() => {
            const heroElements = document.querySelectorAll('.hero-content');
            heroElements.forEach(element => {
                const moveX = (mouseX - 0.5) * 15;
                const moveY = (mouseY - 0.5) * 15;
                element.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
            window.parallaxTimeout = null;
        }, 16);
    }

    
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const rect = heroSection.getBoundingClientRect();
        const isInHero = e.clientY >= rect.top && e.clientY <= rect.bottom;
        
        
        if (isInHero && Math.random() < 0.12) { 
            createSparkleTrail(e.clientX, e.clientY);
        }
    }
});



function createSparkleTrail(x, y) {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const bloodDrop = document.createElement('div');
            bloodDrop.className = 'blood-drop';
            bloodDrop.style.cssText = `
                position: absolute;
                left: ${x + (Math.random() - 0.5) * 25}px;
                top: ${y + (Math.random() - 0.5) * 25}px;
                width: ${4 + Math.random() * 5}px;
                height: ${6 + Math.random() * 7}px;
                background: linear-gradient(135deg, #8B0000, #DC143C, #B22222);
                border-radius: 50% 50% 50% 0;
                pointer-events: none;
                z-index: 1000;
                box-shadow: 0 0 8px rgba(139, 0, 0, 0.8);
                animation: bloodDropAnim 0.8s ease-out forwards;
                transform: rotate(45deg);
            `;
            
            heroSection.appendChild(bloodDrop);
            
            setTimeout(() => {
                if (bloodDrop.parentNode) {
                    bloodDrop.parentNode.removeChild(bloodDrop);
                }
            }, 800);
        }, i * 30);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('button, .nav-link');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.filter = 'drop-shadow(0 0 10px rgba(126, 75, 126, 0.4))';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.filter = 'none';
        });
    });

    
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.addEventListener('click', () => {
            
            createTitleExplosion();
            
            
            heroTitle.style.animation = 'none';
            heroTitle.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                heroTitle.style.transform = 'scale(1)';
                heroTitle.style.animation = '';
            }, 200);
        });

        heroTitle.addEventListener('mouseenter', () => {
            document.body.style.cursor = 'pointer';
        });

        heroTitle.addEventListener('mouseleave', () => {
            document.body.style.cursor = 'default';
        });
    }
});


function createTitleExplosion() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    
    const rect = heroTitle.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const angle = (i / 15) * Math.PI * 2;
            const distance = 100 + Math.random() * 100;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            
            createExplosionParticle(centerX, centerY, x, y);
        }, i * 20);
    }
}

function createExplosionParticle(startX, startY, endX, endY) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: fixed;
        left: ${startX}px;
        top: ${startY}px;
        width: 6px;
        height: 6px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 1000;
        box-shadow: 0 0 10px var(--primary-color);
        transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    `;
    
    document.body.appendChild(particle);
    
    
    setTimeout(() => {
        particle.style.left = endX + 'px';
        particle.style.top = endY + 'px';
        particle.style.opacity = '0';
        particle.style.transform = 'scale(0)';
    }, 10);
    
    
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 1000);
}


document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const cartSidebar = document.getElementById('cart-sidebar');
        if (cartSidebar.classList.contains('open')) {
            cartSidebar.classList.remove('open');
        }
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = '0';
            img.style.transform = 'scale(0.8)';
            img.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                img.style.opacity = '1';
                img.style.transform = 'scale(1)';
            }, 100);
        });
    });
});


let ticking = false;
function updateScrollEffects() {
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
    }
});

console.log('🎸 Sergüzeşt - Website loaded successfully! 🎸');

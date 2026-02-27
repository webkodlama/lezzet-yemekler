// ==========================
// Lezzet Dünyası - JavaScript
// ==========================

document.addEventListener('DOMContentLoaded', function() {
    // Loading Screen
    const loader = document.getElementById('loader');
    
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 2000);

    // ==========================
    // Navbar Scroll Effect
    // ==========================
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================
    // Mobile Menu Toggle
    // ==========================
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // ==========================
    // Smooth Scroll
    // ==========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    });

    // ==========================
    // Active Navigation Link
    // ==========================
    const sections = document.querySelectorAll('section[id]');
    const navLinksAll = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinksAll.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================
    // Counter Animation
    // ==========================
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    };

    // Intersection Observer for counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => counterObserver.observe(stat));

    // ==========================
    // Scroll Reveal Animation
    // ==========================
    const revealElements = document.querySelectorAll(
        '.category-card, .recipe-card, .featured-card, .section-header, .newsletter-content'
    );

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        revealObserver.observe(el);
    });

    // ==========================
    // Favorite Button Toggle
    // ==========================
    const favoriteBtns = document.querySelectorAll('.favorite-btn');
    
    favoriteBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            this.classList.toggle('active');
            const icon = this.querySelector('i');
            
            if (this.classList.contains('active')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                
                // Heart beat animation
                this.style.animation = 'heartBeat 0.5s ease';
                setTimeout(() => {
                    this.style.animation = '';
                }, 500);
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
            }
        });
    });

    // Add heart beat keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes heartBeat {
            0%, 100% { transform: scale(1); }
            25% { transform: scale(1.3); }
            50% { transform: scale(1); }
            75% { transform: scale(1.3); }
        }
    `;
    document.head.appendChild(style);

    // ==========================
    // Category Card Hover Effect
    // ==========================
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            this.style.setProperty('--mouse-x', `${x}px`);
            this.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ==========================
    // Filter Tabs
    // ==========================
    const filterTabs = document.querySelectorAll('.filter-tabs .tab');
    const recipeCards = document.querySelectorAll('.recipe-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            recipeCards.forEach((card, index) => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ==========================
    // Newsletter Form
    // ==========================
    const newsletterForm = document.querySelector('.newsletter-form');
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        if (email) {
            // Show success message
            const btn = this.querySelector('button');
            const originalContent = btn.innerHTML;
            
            btn.innerHTML = '<i class="fas fa-check"></i><span>Abone Olundu!</span>';
            btn.style.background = 'var(--success)';
            
            setTimeout(() => {
                btn.innerHTML = originalContent;
                btn.style.background = '';
                this.reset();
            }, 3000);
        }
    });

    // ==========================
    // Parallax Effect for Hero
    // ==========================
    const heroSection = document.querySelector('.hero');
    const floatingFoods = document.querySelectorAll('.floating-food');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        
        floatingFoods.forEach((food, index) => {
            const speed = (index + 1) * 0.2;
            food.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    });

    // ==========================
    // Hero Image Parallax
    // ==========================
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage && window.innerWidth > 992) {
        document.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth - e.pageX) / 80;
            const y = (window.innerHeight - e.pageY) / 80;
            
            heroImage.style.transform = `translate(${x}px, ${y}px)`;
        });
    }

    // ==========================
    // Load More Button
    // ==========================
    const loadMoreBtn = document.querySelector('.load-more .btn');
    
    loadMoreBtn.addEventListener('click', function() {
        const btn = this;
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Yükleniyor...</span>';
        btn.disabled = true;
        
        setTimeout(() => {
            // Simulate loading more recipes
            const recipesGrid = document.querySelector('.recipes-grid');
            
            const newRecipes = [
                {
                    image: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2b?w=400',
                    tag: 'Çorba',
                    title: 'Mercimek Çorbası',
                    desc: 'Geleneksel tarif ile hazırlanan mercimek çorbası',
                    time: '40 dk',
                    cal: '180 kcal'
                },
                {
                    image: 'https://images.unsplash.com/photo-1547592166-23acbe3a624b?w=400',
                    tag: 'Ana Yemek',
                    title: 'Mantı',
                    desc: 'Ev yapımı mantı yoğurt ve tereyağ sosu ile',
                    time: '90 dk',
                    cal: '420 kcal'
                },
                {
                    image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=400',
                    tag: 'Kahvaltı',
                    title: 'Menemen',
                    desc: 'Domates ve biberli klasik menemen',
                    time: '20 dk',
                    cal: '220 kcal'
                }
            ];
            
            newRecipes.forEach((recipe, index) => {
                const article = document.createElement('article');
                article.className = 'recipe-card';
                article.setAttribute('data-category', recipe.tag.toLowerCase());
                article.innerHTML = `
                    <div class="recipe-image">
                        <img src="${recipe.image}" alt="${recipe.title}">
                        <span class="recipe-tag">${recipe.tag}</span>
                        <button class="favorite-btn"><i class="far fa-heart"></i></button>
                    </div>
                    <div class="recipe-content">
                        <h3>${recipe.title}</h3>
                        <p>${recipe.desc}</p>
                        <div class="recipe-meta">
                            <span><i class="fas fa-clock"></i> ${recipe.time}</span>
                            <span><i class="fas fa-fire"></i> ${recipe.cal}</span>
                        </div>
                    </div>
                `;
                
                article.style.opacity = '0';
                article.style.transform = 'translateY(30px)';
                recipesGrid.appendChild(article);
                
                setTimeout(() => {
                    article.style.transition = 'all 0.5s ease';
                    article.style.opacity = '1';
                    article.style.transform = 'translateY(0)';
                }, index * 100);
            });
            
            // Re-attach favorite button listeners
            document.querySelectorAll('.favorite-btn').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    this.classList.toggle('active');
                    const icon = this.querySelector('i');
                    icon.classList.toggle('far');
                    icon.classList.toggle('fas');
                });
            });
            
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 1500);
    });

    // ==========================
    // Search Button Effect
    // ==========================
    const searchBtn = document.querySelector('.search-btn');
    
    searchBtn.addEventListener('click', function() {
        // Create search modal
        const modal = document.createElement('div');
        modal.className = 'search-modal';
        modal.innerHTML = `
            <div class="search-overlay"></div>
            <div class="search-content">
                <button class="close-search"><i class="fas fa-times"></i></button>
                <h2>Tarif Ara</h2>
                <div class="search-input-group">
                    <i class="fas fa-search"></i>
                    <input type="text" placeholder="Tarif, malzeme veya kategori ara..." autofocus>
                </div>
                <div class="popular-searches">
                    <span>Popüler:</span>
                    <a href="#">Pizza</a>
                    <a href="#">Pasta</a>
                    <a href="#">Köfte</a>
                    <a href="#">Baklava</a>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Add styles
        const searchStyles = document.createElement('style');
        searchStyles.textContent = `
            .search-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .search-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.9);
                animation: fadeIn 0.3s ease;
            }
            .search-content {
                position: relative;
                z-index: 1;
                width: 90%;
                max-width: 600px;
                text-align: center;
                animation: slideUp 0.4s ease;
            }
            .search-content h2 {
                color: white;
                font-family: 'Playfair Display', serif;
                font-size: 2.5rem;
                margin-bottom: 30px;
            }
            .close-search {
                position: absolute;
                top: -60px;
                right: 0;
                background: none;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                transition: transform 0.3s ease;
            }
            .close-search:hover {
                transform: rotate(90deg);
            }
            .search-input-group {
                position: relative;
                margin-bottom: 20px;
            }
            .search-input-group i {
                position: absolute;
                left: 25px;
                top: 50%;
                transform: translateY(-50%);
                color: var(--gray);
                font-size: 1.2rem;
            }
            .search-input-group input {
                width: 100%;
                padding: 20px 25px 20px 60px;
                border-radius: 50px;
                border: none;
                font-size: 1.1rem;
                outline: none;
            }
            .popular-searches {
                color: rgba(255,255,255,0.6);
            }
            .popular-searches span {
                margin-right: 10px;
            }
            .popular-searches a {
                display: inline-block;
                padding: 8px 20px;
                background: rgba(255,255,255,0.1);
                border-radius: 50px;
                margin: 5px;
                color: white;
                transition: all 0.3s ease;
            }
            .popular-searches a:hover {
                background: var(--primary);
                transform: translateY(-3px);
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes slideUp {
                from { opacity: 0; transform: translateY(50px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `;
        document.head.appendChild(searchStyles);
        
        // Close modal
        modal.querySelector('.close-search').addEventListener('click', () => {
            modal.remove();
            searchStyles.remove();
            document.body.style.overflow = '';
        });
        
        modal.querySelector('.search-overlay').addEventListener('click', () => {
            modal.remove();
            searchStyles.remove();
            document.body.style.overflow = '';
        });
    });

    // ==========================
    // Magnetic Button Effect
    // ==========================
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    console.log('🍽️ Lezzet Dünyası hazır! Afiyet olsun!');
});

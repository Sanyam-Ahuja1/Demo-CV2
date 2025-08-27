// Theme management and interactive functionality
class CVWebsite {
    constructor() {
        this.init();
    }

    init() {
        this.setupThemeToggle();
        this.setupSmoothScrolling();
        this.setupAnimations();
        this.loadThemeFromStorage();
    }

    // Theme toggle functionality
    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = themeToggle.querySelector('.theme-icon');

        themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });

        // Update icon based on current theme
        this.updateThemeIcon();
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        this.updateThemeIcon();
        
        // Add a subtle animation effect
        this.animateThemeTransition();
    }

    updateThemeIcon() {
        const themeIcon = document.querySelector('.theme-icon');
        const currentTheme = document.documentElement.getAttribute('data-theme');
        
        if (currentTheme === 'dark') {
            themeIcon.className = 'fas fa-sun theme-icon';
        } else {
            themeIcon.className = 'fas fa-moon theme-icon';
        }
    }

    loadThemeFromStorage() {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        // Use saved theme, or fall back to system preference
        const theme = savedTheme || (prefersDark ? 'dark' : 'light');
        
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeIcon();
    }

    animateThemeTransition() {
        const body = document.body;
        body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        
        // Remove transition after animation
        setTimeout(() => {
            body.style.transition = '';
        }, 300);
    }

    // Enhanced smooth scrolling for navigation links
    setupSmoothScrolling() {
        // Handle all navigation links
        const allNavLinks = document.querySelectorAll('a[href^="#"]');
        
        allNavLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1); // Remove the # symbol
                
                // Handle different target IDs
                let targetSection = null;
                
                if (targetId === 'about') {
                    targetSection = document.querySelector('#about');
                } else if (targetId === 'education') {
                    targetSection = document.querySelector('#education');
                } else if (targetId === 'skills') {
                    targetSection = document.querySelector('#skills');
                } else if (targetId === 'projects') {
                    targetSection = document.querySelector('#projects');
                } else if (targetId === 'contact') {
                    targetSection = document.querySelector('#contact');
                } else {
                    // Fallback - try to find any element with the ID
                    targetSection = document.querySelector(`#${targetId}`);
                }
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                } else {
                    console.warn(`Target section not found for: #${targetId}`);
                }
            });
        });
    }

    // Setup intersection observer for animations
    setupAnimations() {
        // Animate elements when they come into view
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe all animatable elements
        const animatableElements = document.querySelectorAll(
            '.skill-category, .project-card, .hobby-card, .learning__item, .contact__link, .education__card'
        );

        animatableElements.forEach(el => {
            el.classList.add('animate-ready');
            observer.observe(el);
        });

        // Add staggered animation for skill tags
        this.setupSkillTagAnimations();
    }

    setupSkillTagAnimations() {
        const skillCategories = document.querySelectorAll('.skill-category');
        
        skillCategories.forEach(category => {
            const skillTags = category.querySelectorAll('.skill-tag');
            
            category.addEventListener('mouseenter', () => {
                skillTags.forEach((tag, index) => {
                    setTimeout(() => {
                        tag.style.transform = 'scale(1.05)';
                        tag.style.transition = 'transform 0.2s ease';
                    }, index * 50);
                });
            });

            category.addEventListener('mouseleave', () => {
                skillTags.forEach(tag => {
                    tag.style.transform = 'scale(1)';
                });
            });
        });
    }

    // Typing effect for hero title (optional enhancement)
    setupTypingEffect() {
        const heroTitle = document.querySelector('.hero__title');
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 1000);
    }

    // Header scroll effect
    setupHeaderScrollEffect() {
        const header = document.querySelector('.header');
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            // Hide/show header on scroll
            if (currentScrollY > lastScrollY && currentScrollY > 500) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }

            lastScrollY = currentScrollY;
        });
    }

    // Add particle effect to hero section (subtle)
    createParticleEffect() {
        const hero = document.querySelector('.hero');
        const particleCount = 20;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: var(--tech-primary);
                border-radius: 50%;
                opacity: 0.3;
                animation: float ${3 + Math.random() * 4}s infinite ease-in-out;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 2}s;
            `;
            hero.appendChild(particle);
        }

        // Add CSS for particle animation
        if (!document.querySelector('#particle-styles')) {
            const style = document.createElement('style');
            style.id = 'particle-styles';
            style.textContent = `
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
                    50% { transform: translateY(-20px) rotate(180deg); opacity: 0.1; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Project card hover effects
    setupProjectCardEffects() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                // Add subtle glow effect
                card.style.boxShadow = '0 20px 40px var(--tech-glow)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.boxShadow = '';
            });
        });
    }

    // Contact link interactions
    setupContactInteractions() {
        const contactLinks = document.querySelectorAll('.contact__link');
        
        contactLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Add click animation
                link.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    link.style.transform = '';
                }, 150);
            });
        });
    }
}

// CSS animations for elements coming into view
const animationStyles = `
    .animate-ready {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }

    .animate-in {
        opacity: 1;
        transform: translateY(0);
    }

    .header {
        transition: transform 0.3s ease;
    }

    .header.scrolled {
        background: rgba(var(--color-background), 0.95);
        backdrop-filter: blur(20px);
    }
`;

// Add animation styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = animationStyles;
document.head.appendChild(styleSheet);

// Initialize the website functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const website = new CVWebsite();
    
    // Optional: Enable additional effects
    website.setupHeaderScrollEffect();
    website.createParticleEffect();
    website.setupProjectCardEffects();
    website.setupContactInteractions();
    
    // Add loading animation
    document.body.classList.add('loaded');
    
    // Debug: Log all sections with IDs to verify they exist
    console.log('Available sections:', Array.from(document.querySelectorAll('[id]')).map(el => '#' + el.id));
});

// Handle system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        const website = new CVWebsite();
        website.updateThemeIcon();
    }
});

// Add loading styles
const loadingStyles = `
    body {
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
`;

const loadingStyleSheet = document.createElement('style');
loadingStyleSheet.textContent = loadingStyles;
document.head.appendChild(loadingStyleSheet);

// Performance optimization: Lazy load animations
const lazyAnimations = () => {
    const cards = document.querySelectorAll('.project-card, .hobby-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.willChange = 'transform';
        }, { once: true });
        
        card.addEventListener('mouseleave', function() {
            this.style.willChange = 'auto';
        });
    });
};

// Initialize lazy animations after page load
window.addEventListener('load', lazyAnimations);
// Language Toggle Functionality
class LanguageToggle {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'en';
        this.init();
    }

    init() {
        this.setLanguage(this.currentLang);
        this.bindEvents();
    }

    bindEvents() {
        const toggleBtn = document.getElementById('langToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggleLanguage());
        }

        // Hadith toggle functionality
        const hadithToggles = document.querySelectorAll('.hadith-toggle');
        hadithToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                const hadithRef = e.target.nextElementSibling;
                if (hadithRef && hadithRef.classList.contains('hadith-ref')) {
                    hadithRef.classList.toggle('hidden');
                }
            });
        });

        // Smooth scrolling for navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    toggleLanguage() {
        this.currentLang = this.currentLang === 'en' ? 'ml' : 'en';
        this.setLanguage(this.currentLang);
        localStorage.setItem('language', this.currentLang);
    }

    setLanguage(lang) {
        document.body.className = `lang-${lang}`;
        this.currentLang = lang;
        
        // Update page title
        const title = lang === 'ml' 
            ? 'ദൈനംദിന സുന്നത്ത് അമലുകൾ' 
            : 'Daily Sunnah Practices';
        document.title = title;
    }
}

// Prayer Time Calculator (Basic)
class PrayerTimeHelper {
    constructor() {
        this.init();
    }

    init() {
        this.addTimeIndicators();
    }

    addTimeIndicators() {
        const now = new Date();
        const currentHour = now.getHours();
        
        // Add visual indicators for current time-appropriate practices
        if (currentHour >= 3 && currentHour < 6) {
            this.highlightSection('morning', 'Tahajjud time');
        } else if (currentHour >= 6 && currentHour < 11) {
            this.highlightSection('morning', 'Morning practices time');
        } else if (currentHour >= 7 && currentHour < 11) {
            this.highlightSection('daytime', 'Duha prayer time');
        }
    }

    highlightSection(sectionId, message) {
        const section = document.getElementById(sectionId);
        if (section) {
            const indicator = document.createElement('div');
            indicator.className = 'time-indicator';
            indicator.innerHTML = `
                <span class="indicator-text">
                    <span class="text-en">⏰ ${message}</span>
                    <span class="text-ml">⏰ ${this.translateTimeMessage(message)}</span>
                </span>
            `;
            indicator.style.cssText = `
                background: linear-gradient(135deg, #d4af37, #f4e4a6);
                color: #2d5a27;
                padding: 0.5rem 1rem;
                border-radius: 8px;
                margin-bottom: 1rem;
                font-weight: 500;
                text-align: center;
                animation: pulse 2s infinite;
            `;
            
            const sectionTitle = section.querySelector('.section-title');
            if (sectionTitle) {
                sectionTitle.insertAdjacentElement('afterend', indicator);
            }
        }
    }

    translateTimeMessage(message) {
        const translations = {
            'Tahajjud time': 'തഹജ്ജുദ് സമയം',
            'Morning practices time': 'പ്രഭാത അമലുകളുടെ സമയം',
            'Duha prayer time': 'ദുഹാ നമസ്കാര സമയം'
        };
        return translations[message] || message;
    }
}

// Accessibility Enhancements
class AccessibilityHelper {
    constructor() {
        this.init();
    }

    init() {
        this.addKeyboardNavigation();
        this.addAriaLabels();
        this.addFocusManagement();
    }

    addKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Toggle language with Ctrl+L
            if (e.ctrlKey && e.key === 'l') {
                e.preventDefault();
                const langToggle = document.getElementById('langToggle');
                if (langToggle) langToggle.click();
            }
        });
    }

    addAriaLabels() {
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.setAttribute('aria-label', 'Toggle language between English and Malayalam');
        }

        const hadithToggles = document.querySelectorAll('.hadith-toggle');
        hadithToggles.forEach(toggle => {
            toggle.setAttribute('aria-label', 'Show/hide Hadith reference');
            toggle.setAttribute('aria-expanded', 'false');
        });
    }

    addFocusManagement() {
        const hadithToggles = document.querySelectorAll('.hadith-toggle');
        hadithToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                const isExpanded = e.target.getAttribute('aria-expanded') === 'true';
                e.target.setAttribute('aria-expanded', !isExpanded);
            });
        });
    }
}

// Reading Progress Indicator
class ReadingProgress {
    constructor() {
        this.init();
    }

    init() {
        this.createProgressBar();
        this.bindScrollEvents();
    }

    createProgressBar() {
        const progressBar = document.createElement('div');
        progressBar.id = 'reading-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #d4af37, #2d5a27);
            z-index: 1000;
            transition: width 0.3s ease;
        `;
        document.body.appendChild(progressBar);
    }

    bindScrollEvents() {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            
            const progressBar = document.getElementById('reading-progress');
            if (progressBar) {
                progressBar.style.width = scrollPercent + '%';
            }
        });
    }
}

// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LanguageToggle();
    new PrayerTimeHelper();
    new AccessibilityHelper();
    new ReadingProgress();
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.7; }
            100% { opacity: 1; }
        }
        
        .practice-card {
            animation: fadeInUp 0.6s ease-out;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .step {
            animation: fadeInLeft 0.4s ease-out;
            animation-fill-mode: both;
        }
        
        @keyframes fadeInLeft {
            from {
                opacity: 0;
                transform: translateX(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        .step:nth-child(1) { animation-delay: 0.1s; }
        .step:nth-child(2) { animation-delay: 0.2s; }
        .step:nth-child(3) { animation-delay: 0.3s; }
        .step:nth-child(4) { animation-delay: 0.4s; }
        .step:nth-child(5) { animation-delay: 0.5s; }
        .step:nth-child(6) { animation-delay: 0.6s; }
        .step:nth-child(7) { animation-delay: 0.7s; }
        .step:nth-child(8) { animation-delay: 0.8s; }
        .step:nth-child(9) { animation-delay: 0.9s; }
    `;
    document.head.appendChild(style);
});

// Service Worker Registration for Offline Support (Optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment if you want offline support
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
}
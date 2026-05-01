// ===== Welcome Popup =====
function closeWelcomePopup() {
    const popup = document.getElementById('welcomePopup');
    popup.style.animation = 'slideUp 0.5s ease-out reverse';
    setTimeout(() => {
        popup.classList.add('hidden');
    }, 500);
    localStorage.setItem('popupShown', 'true');
}

// ===== Dark Mode Toggle =====
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Update icon based on current theme
    updateThemeIcon(currentTheme, themeIcon);
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme, themeIcon);
        
        // Add a subtle animation to the toggle button
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
}

function updateThemeIcon(theme, iconElement) {
    if (theme === 'dark') {
        iconElement.className = 'bi bi-sun-fill';
    } else {
        iconElement.className = 'bi bi-moon-fill';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Show popup only if not shown before (or reset for demo)
    const popupShown = localStorage.getItem('popupShown');
    if (!popupShown) {
        document.getElementById('welcomePopup').classList.remove('hidden');
    }

    // Close popup on outside click
    document.getElementById('welcomePopup').addEventListener('click', function(e) {
        if (e.target === this) {
            closeWelcomePopup();
        }
    });

    // Initialize theme toggle
    initThemeToggle();

    // ===== Smooth Scrolling =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== Active Nav Link =====
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // ===== Contact Form Submission =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value,
                timestamp: new Date().toISOString()
            };

            try {
                // Send to backend
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    showAlert('Message sent successfully!', 'success');
                    contactForm.reset();
                } else {
                    showAlert('Error sending message. Please try again.', 'error');
                }
            } catch (error) {
                // Fallback to local storage if backend not available
                let messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
                messages.push(formData);
                localStorage.setItem('contactMessages', JSON.stringify(messages));
                showAlert('Message saved locally!', 'success');
                contactForm.reset();
            }
        });
    }
});

// ===== Alert Function =====
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} position-fixed`;
    alertDiv.style.cssText = `
        top: 100px;
        right: 20px;
        z-index: 9998;
        min-width: 300px;
        animation: slideUp 0.5s ease-out;
    `;
    alertDiv.textContent = message;

    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.style.animation = 'slideUp 0.5s ease-out reverse';
        setTimeout(() => alertDiv.remove(), 500);
    }, 3000);
}

// ===== Page Navigation for Projects & Topics =====
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn')) {
        const href = e.target.getAttribute('href');
        if (href && href.startsWith('pages/')) {
            // Will navigate to the page
        }
    }
});

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-up, .fade-in').forEach(el => {
    observer.observe(el);
});

// ===== Image Lazy Loading =====
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[src]');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
    });
});

// ===== Keyboard Navigation =====
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const popup = document.getElementById('welcomePopup');
        if (!popup.classList.contains('hidden')) {
            closeWelcomePopup();
        }
    }
});

// ===== Print Utility =====
function printPage() {
    window.print();
}

// ===== Copy to Clipboard =====
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showAlert('Copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// ===== Dark Mode Toggle (Optional) =====
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// ===== Scroll to Top Function =====
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== Show Scroll to Top Button =====
window.addEventListener('scroll', function() {
    const scrollBtn = document.getElementById('scrollTopBtn');
    if (scrollBtn) {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    }
});

// ===== Form Validation =====
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;

    inputs.forEach(input => {
        if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                input.classList.add('is-invalid');
                isValid = false;
            } else {
                input.classList.remove('is-invalid');
            }
        } else if (input.value.trim() === '') {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
        }
    });

    return isValid;
}

// ===== Debounce Function =====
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

// ===== Search Functionality =====
function filterProjects(searchTerm) {
    const projects = document.querySelectorAll('.project-card');
    projects.forEach(project => {
        const title = project.querySelector('h5').textContent.toLowerCase();
        const description = project.querySelector('p').textContent.toLowerCase();
        if (title.includes(searchTerm.toLowerCase()) || description.includes(searchTerm.toLowerCase())) {
            project.style.display = 'block';
        } else {
            project.style.display = 'none';
        }
    });
}

// ===== Get Browser Info =====
function getBrowserInfo() {
    const userAgent = navigator.userAgent;
    let browserName, browserVersion;

    if (userAgent.match(/Chrome/i)) {
        browserName = 'Chrome';
    } else if (userAgent.match(/Safari/i)) {
        browserName = 'Safari';
    } else if (userAgent.match(/Firefox/i)) {
        browserName = 'Firefox';
    } else {
        browserName = 'Unknown';
    }

    return browserName;
}

// ===== Track User Activity =====
let userActivityLog = [];

function logActivity(action, details = {}) {
    userActivityLog.push({
        action,
        timestamp: new Date().toISOString(),
        ...details
    });

    // Save to localStorage
    localStorage.setItem('activityLog', JSON.stringify(userActivityLog));
}

document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
        logActivity('click', {
            target: e.target.textContent,
            href: e.target.getAttribute('href')
        });
    }
});

// ===== Export User Data =====
function exportUserData() {
    const data = {
        activityLog: JSON.parse(localStorage.getItem('activityLog')) || [],
        contactMessages: JSON.parse(localStorage.getItem('contactMessages')) || [],
        timestamp: new Date().toISOString()
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'user-data.json';
    link.click();
}

// ===== Share Page Function =====
function sharePage(platform) {
    const pageUrl = window.location.href;
    const pageTitle = document.title;

    let shareUrl;
    switch(platform) {
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(pageTitle)}`;
            break;
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;
            break;
        default:
            return;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
}

// ===== Performance Monitoring =====
function logPageMetrics() {
    if (window.performance && window.performance.timing) {
        const perf = window.performance.timing;
        const pageLoadTime = perf.loadEventEnd - perf.navigationStart;
        const connectTime = perf.responseEnd - perf.requestStart;
        const renderTime = perf.domComplete - perf.domLoading;

        console.log('Page Performance Metrics:');
        console.log(`Page Load Time: ${pageLoadTime}ms`);
        console.log(`Connect Time: ${connectTime}ms`);
        console.log(`Render Time: ${renderTime}ms`);
    }
}

window.addEventListener('load', logPageMetrics);

// ===== Add Scroll Progress Bar (Optional) =====
function initScrollProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.id = 'scrollProgressBar';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        z-index: 9997;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrollPercentage + '%';
    });
}

// Initialize scroll progress bar on load
document.addEventListener('DOMContentLoaded', initScrollProgressBar);

// ===== Export for Backend Integration =====
const API_BASE_URL = process.env.API_URL || 'http://localhost:3000/api';

async function sendToBackend(endpoint, data, method = 'POST') {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Backend request failed:', error);
        return null;
    }
}

// Initialize on DOM ready
console.log('DevPortfolio Loaded Successfully!');
console.log('Browser:', getBrowserInfo());
console.log('Timestamp:', new Date().toISOString());

// DOMContentLoaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const notification = document.getElementById('notification');
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    
    // Check for saved theme preference or use dark theme by default
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        if (themeToggleBtn) themeToggleBtn.textContent = 'النمط الفاتح';
    } else {
        body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        if (themeToggleBtn) themeToggleBtn.textContent = 'النمط الداكن';
    }
    
    themeToggle.addEventListener('click', function() {
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            if (themeToggleBtn) themeToggleBtn.textContent = 'النمط الفاتح';
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            if (themeToggleBtn) themeToggleBtn.textContent = 'النمط الداكن';
            localStorage.setItem('theme', 'dark');
        }
    });
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function() {
            themeToggle.click();
        });
    }
    
    // Show notification
    function showNotification(message) {
        notification.textContent = message;
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
    
    // Add click event to context menu items
    document.querySelectorAll('.context-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.textContent.trim();
            showNotification(`تم تنفيذ الإجراء: ${action}`);
        });
    });
    
    // Add animation to cards on scroll
    const cards = document.querySelectorAll('.card, .activity-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, {
        threshold: 0.1
    });
    
    cards.forEach(card => {
        observer.observe(card);
    });
    
    // Simulate form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('تم إرسال الرسالة بنجاح!');
            this.reset();
        });
    }
    
    // Simulate login form submission
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('تم تسجيل الدخول بنجاح!');
            // In a real application, you would validate credentials and redirect
        });
    }
    
    // Simulate student registration
    const studentRegisterForm = document.querySelector('.student-register-form');
    if (studentRegisterForm) {
        studentRegisterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('تم تسجيل الطالب بنجاح!');
            this.reset();
        });
    }
    
    // Add loading spinner simulation
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function(e) {
            if (!this.getAttribute('href').includes('#')) {
                const spinner = document.getElementById('loadingSpinner');
                spinner.style.display = 'block';
                
                setTimeout(() => {
                    spinner.style.display = 'none';
                }, 1000);
            }
        });
    });
    
    // Initialize with animations
    document.querySelectorAll('.card').forEach((card, index) => {
        card.style.animationDelay =' ${index * 0.1}s';
    });
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
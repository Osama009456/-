document.addEventListener('DOMContentLoaded', () => {
    
    document.querySelectorAll('nav a, a.cta-button[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                showMainContent(false, () => {
                    document.querySelector('.content').scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                });
            }
        });
    });

    const content = document.querySelector('.content');
    const mainContentSections = document.querySelectorAll('.content-section:not(.service-detail-section)');
    const navLinks = document.querySelectorAll('.nav-link');

    content.addEventListener('scroll', () => {
        let current = '';
        mainContentSections.forEach(section => { 
            const sectionTop = section.offsetTop;
            if (content.scrollTop >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => { 
            link.classList.remove('active');
            if (current && link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });


   
    function initializeBookingForm() {
        const bookingForm = document.querySelector('.booking-form');
        if (!bookingForm) return;

        const nameInput = document.getElementById('full-name');
        const phoneInput = document.getElementById('phone-number');

        nameInput.addEventListener('input', function() {
            // السماح فقط بالحروف (العربية والإنجليزية) والمسافات
            this.value = this.value.replace(/[^a-zA-Z\u0600-\u06FF\s]/g, '');
        });

        phoneInput.addEventListener('input', function() {
            // السماح فقط بالأرقام وتحديد الطول
            this.value = this.value.replace(/[^0-9]/g, '');
            if (this.value.length > 10) {
                this.value = this.value.slice(0, 10);
            }
        });

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const confirmationMessage = document.getElementById('confirmation-message');
            confirmationMessage.classList.add('show');
            setTimeout(() => {
                confirmationMessage.classList.remove('show');
            }, 3000);
            
            bookingForm.reset();
        });
    }
    initializeBookingForm();
    
    const serviceCards = document.querySelectorAll('.service-card');
    const detailSections = document.querySelectorAll('.service-detail-section');
    const backButtons = document.querySelectorAll('.back-button');

    function showMainContent(withTransition = true, callback = null) {
        detailSections.forEach(s => s.classList.remove('visible'));

        const timeout = withTransition ? 500 : 0;
        setTimeout(() => {
            detailSections.forEach(s => s.style.display = 'none');
            mainContentSections.forEach(s => {
                s.style.display = 'flex';
                s.classList.remove('hidden');
            });
            if (callback) callback();
        }, timeout);
    }

    function showDetailSection(targetId) {
        const targetSection = document.getElementById(targetId);
        if (!targetSection) return;

        mainContentSections.forEach(s => {
            s.classList.add('hidden');
            setTimeout(() => s.style.display = 'none', 500);
        });

        setTimeout(() => {
            targetSection.style.display = 'flex';
            setTimeout(() => targetSection.classList.add('visible'), 10);
        }, 500);
    }

    serviceCards.forEach(card => {
        card.addEventListener('click', () => showDetailSection(card.dataset.target));
    });

    backButtons.forEach(button => {
        button.addEventListener('click', () => showMainContent(true));
    });
});
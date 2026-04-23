document.addEventListener('DOMContentLoaded', () => {

    /* --- Menu Mobile Toggle --- */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.querySelector('i').classList.toggle('fa-bars');
            hamburger.querySelector('i').classList.toggle('fa-times');
        });
    }

    // Fermer menu lors du click sur un lien
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.querySelector('i').classList.add('fa-bars');
                hamburger.querySelector('i').classList.remove('fa-times');
            }
        });
    });

    /* --- Sticky Navigation au Scroll --- */
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* --- Animations d'apparition au Scroll (Intersection Observer) --- */
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Ne joue l'animation qu'une seule fois
            }
        });
    }, {
        threshold: 0.15, // Déclenche quand 15% de l'élément est visible
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    /* --- Validation du Formulaire de Réservation --- */
    const bookingForm = document.getElementById('bookingForm');
    const formMessage = document.getElementById('formMessage');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Récupération des valeurs
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('service').value;
            const date = document.getElementById('date').value;

            // Basic validation
            let isValid = true;
            let errorMessage = "";

            if (name.length < 2) {
                isValid = false;
                errorMessage += "Veuillez entrer un nom valide.<br>";
            }

            // Regex simple pour téléphone (FR/International basique)
            const phoneRegex = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/;
            if (!phoneRegex.test(phone) || phone.length < 8) {
                isValid = false;
                errorMessage += "Veuillez entrer un numéro de téléphone valide.<br>";
            }

            // Vérification de date (pas dans le passé)
            const inputDate = new Date(date);
            const today = new Date();
            today.setHours(0, 0, 0, 0); // Reset l'heure pour comparer juste la date
            
            if (inputDate < today) {
                isValid = false;
                errorMessage += "La date de réservation ne peut pas être dans le passé.<br>";
            }

            // Affichage du résultat
            if (isValid) {
                formMessage.innerHTML = `<i class="fas fa-check-circle"></i> Merci ${name} ! Votre demande de réservation pour le ${inputDate.toLocaleDateString('fr-FR')} a bien été envoyée. Nous vous contacterons rapidement.`;
                formMessage.className = 'form-message success';
                bookingForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            } else {
                formMessage.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${errorMessage}`;
                formMessage.className = 'form-message error';
            }
        });
    }

    /* --- Smooth Scrolling pour les liens de navigation --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Décalage pour le header sticky
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

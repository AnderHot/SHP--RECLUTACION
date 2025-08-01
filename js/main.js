document.addEventListener('DOMContentLoaded', function() {

    // --- Lógica de ScrollReveal (sin cambios) ---
    if (typeof ScrollReveal !== 'undefined') {
        const sr = ScrollReveal({ distance: '60px', duration: 1800, easing: 'ease-out', reset: false });
        sr.reveal('.reveal', { origin: 'bottom', interval: 150, viewFactor: 0.2 });
    }

    // --- Lógica de Modales (sin cambios) ---
    const openModalButtons = document.querySelectorAll('[data-modal-target]');
    const closeModalButtons = document.querySelectorAll('[data-modal-close]');
    const openModal = (modal) => { if (modal == null) return; modal.classList.add('active'); document.body.style.overflow = 'hidden'; };
    const closeModal = (modal) => { if (modal == null) return; modal.classList.remove('active'); document.body.style.overflow = ''; };
    openModalButtons.forEach(button => { button.addEventListener('click', () => { const modal = document.querySelector(button.dataset.modalTarget); openModal(modal); }); });
    closeModalButtons.forEach(button => { button.addEventListener('click', () => { const modal = button.closest('.modal'); closeModal(modal); }); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const activeModal = document.querySelector('.modal.active'); closeModal(activeModal); } });

    // ==========================================================
    // --- LÓGICA FINAL PARA TODOS LOS SONIDOS ---
    // ==========================================================
    const backgroundAudio = document.getElementById('background-audio');
    const hoverAudio = document.getElementById('hover-sound');
    const clickAudio = document.getElementById('click-sound');

    // --- 1. Lógica para el Sonido de Fondo (Autoplay con Plan B) ---
    
    // Esta función intenta reproducir el audio. Es el 'Plan B'.
    const fallbackPlay = () => {
        if (backgroundAudio && backgroundAudio.paused) {
            backgroundAudio.play().catch(error => console.error("El audio de fondo fue bloqueado y no se pudo iniciar con el clic.", error));
        }
        // Una vez que se intenta, se elimina el evento para no volver a llamarlo.
        document.body.removeEventListener('click', fallbackPlay);
    };

    // Esta función intenta el autoplay.
    const tryAutoplay = () => {
        if (!backgroundAudio) return;
        
        const promise = backgroundAudio.play();
        if (promise !== undefined) {
            promise.then(() => {
                // Autoplay funcionó. Quitamos el 'Plan B'.
                document.body.removeEventListener('click', fallbackPlay);
            }).catch(error => {
                // Autoplay bloqueado. El 'Plan B' (clic del usuario) sigue activo.
                console.info("El autoplay fue bloqueado. El sonido se activará con el primer clic del usuario.");
            });
        }
    };

    // Se intenta el autoplay en cuanto la página carga.
    tryAutoplay();
    // Se prepara el 'Plan B' por si el autoplay falla.
    document.body.addEventListener('click', fallbackPlay);


    // --- 2. Sonido al pasar el ratón (sin cambios) ---
    const hoverableElements = document.querySelectorAll('.rule-card, .recruiter-card');
    hoverableElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            if (hoverAudio) {
                hoverAudio.currentTime = 0;
                hoverAudio.play();
            }
        });
    });

    // --- 3. Sonido al hacer clic en Instagram (sin cambios) ---
    const instagramLinks = document.querySelectorAll('.recruiter-card a');
    instagramLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); 
            const destination = this.href;
            if (clickAudio) {
                clickAudio.currentTime = 0;
                clickAudio.play();
                setTimeout(() => {
                    window.open(destination, '_blank');
                }, 300);
            } else {
                window.open(destination, '_blank');
            }
        });
    });
});
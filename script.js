/**
 * LÓGICA DE INTERACCIÓN - SOBRE Y CARTA ANIMADA 3D
 * Desarrollado con Vanilla JS para alto rendimiento y animaciones fluidas.
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM fully loaded and parsed.");

    // --- REFERENCIAS A ELEMENTOS DEL DOM ORIGINALES ---
    const waxSeal = document.getElementById('waxSeal');
    const btnClose = document.getElementById('btnClose');
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const actionHint = document.getElementById('actionHint');
    const envelope = document.getElementById('envelope');

    // --- REFERENCIAS A ELEMENTOS DE LA PROPUESTA ---
    const proposalContainer = document.getElementById('proposalContainer');
    const proposalCard = document.getElementById('proposalCard');
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');
    const stepFinal = document.getElementById('stepFinal');
    const btnNext1 = document.getElementById('btnNext1');
    const btnNext2 = document.getElementById('btnNext2');
    const btnYes = document.getElementById('btnYes');
    const btnNo = document.getElementById('btnNo');

    // Textos de estado para la guía inferior
    const TEXT_CLOSED = 'Toca el sello para descubrir el contenido';
    const TEXT_OPENED = 'Usa la cruz de la carta para guardarla de nuevo';

    let proposalTriggered = false;

    // --- REGISTRAR PRIMERO EVENTOS BÁSICOS DEL SOBRE (ROBUSTEZ) ---

    /**
     * Función para abrir el sobre
     */
    function openEnvelope() {
        console.log("openEnvelope llamada");
        if (envelopeWrapper && !envelopeWrapper.classList.contains('is-open')) {
            envelopeWrapper.classList.add('is-open');
            
            if (actionHint) {
                // Animación suave en el cambio de texto inferior
                actionHint.style.opacity = '0';
                actionHint.style.transform = 'translateY(10px)';
                
                setTimeout(() => {
                    actionHint.textContent = TEXT_OPENED;
                    actionHint.style.opacity = '1';
                    actionHint.style.transform = 'translateY(0)';
                }, 450);
            }
        }
    }

    /**
     * Función para cerrar el sobre
     */
    function closeEnvelope(event) {
        console.log("closeEnvelope llamada");
        // Evita que el evento de clic se propague al sobre completo
        if (event) {
            event.stopPropagation();
        }
        
        if (envelopeWrapper && envelopeWrapper.classList.contains('is-open')) {
            envelopeWrapper.classList.remove('is-open');
            
            if (actionHint) {
                // Animación suave en el cambio de texto inferior
                actionHint.style.opacity = '0';
                actionHint.style.transform = 'translateY(10px)';
                
                setTimeout(() => {
                    actionHint.textContent = TEXT_CLOSED;
                    actionHint.style.opacity = '1';
                    actionHint.style.transform = 'translateY(0)';
                }, 450);
            }

            // Disparar propuesta interactiva tras cerrarse la carta (solo una vez)
            console.log("Estado de proposalTriggered:", proposalTriggered);
            if (!proposalTriggered) {
                proposalTriggered = true;
                console.log("Programando showProposalFlow...");
                setTimeout(() => {
                    showProposalFlow();
                }, 1000);
            }
        }
    }

    // Clic en el Sello de Cera para abrir
    if (waxSeal) {
        waxSeal.addEventListener('click', openEnvelope);
        
        // Soporte de Accesibilidad (Teclado) para el sello de cera
        waxSeal.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openEnvelope();
            }
        });
    }

    // Clic en el Botón "Cerrar" (Cruz en la esquina de la carta)
    if (btnClose) {
        btnClose.addEventListener('click', closeEnvelope);
    }

    // Clic en el cuerpo del sobre para abrir (como alternativa si se hace clic fuera del sello)
    if (envelope) {
        envelope.addEventListener('click', (e) => {
            const isLetterOrBtn = e.target.closest('.letter') || e.target.closest('.btn-close');
            if (envelopeWrapper && !isLetterOrBtn && !envelopeWrapper.classList.contains('is-open')) {
                openEnvelope();
            }
        });
    }


    // --- REGISTRAR EVENTOS DE LA PROPUESTA CON VALIDACIONES ---

    function showProposalFlow() {
        console.log("Ejecutando showProposalFlow");
        if (proposalContainer) {
            proposalContainer.classList.add('is-visible');
        } else {
            console.error("proposalContainer no encontrado en el DOM");
        }
    }

    if (btnNext1) {
        btnNext1.addEventListener('click', () => {
            if (step1 && step2) {
                step1.classList.remove('active');
                step2.classList.add('active');
            }
        });
    }

    if (btnNext2) {
        btnNext2.addEventListener('click', () => {
            if (step2 && step3) {
                step2.classList.remove('active');
                step3.classList.add('active');
            }
        });
    }

    // Lógica para que el botón "No" esquive el mouse/toques
    function dodgeNoButton(e) {
        if (e) {
            e.preventDefault();
        }
        if (!btnNo || !proposalCard) return;

        btnNo.classList.add('escaped');
        
        const cardRect = proposalCard.getBoundingClientRect();
        const btnRect = btnNo.getBoundingClientRect();
        
        const margin = 20;
        // Calcular coordenadas relativas a la tarjeta
        const maxX = cardRect.width - btnRect.width - margin * 2;
        const maxY = cardRect.height - btnRect.height - margin * 2;
        
        // Coordenadas aleatorias dentro de los límites
        const randomX = Math.random() * maxX + margin;
        const randomY = Math.random() * maxY + margin;
        
        btnNo.style.left = `${randomX}px`;
        btnNo.style.top = `${randomY}px`;
        console.log(`Botón NO movido a: left=${randomX}px, top=${randomY}px`);
    }

    if (btnNo) {
        btnNo.addEventListener('mouseenter', dodgeNoButton);
        btnNo.addEventListener('touchstart', dodgeNoButton);
        btnNo.addEventListener('click', dodgeNoButton);
    }

    // Acción de aceptar
    if (btnYes) {
        btnYes.addEventListener('click', () => {
            if (step3 && stepFinal) {
                step3.classList.remove('active');
                stepFinal.classList.add('active');
                launchHearts();
            }
        });
    }

    // Lluvia de corazones mediante Canvas
    function launchHearts() {
        console.log("Iniciando lluvia de corazones Canvas");
        const canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '9999';
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const particles = [];
        const colors = ['#ff4b72', '#ff6f91', '#ff96ad', '#ffd880', '#8f2935'];

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = height + Math.random() * 100;
                this.size = Math.random() * 12 + 8;
                this.speedY = -(Math.random() * 3 + 2);
                this.speedX = Math.random() * 2 - 1;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.opacity = 1;
                this.rot = Math.random() * Math.PI * 2;
                this.rotSpeed = Math.random() * 0.02 - 0.01;
            }

            update() {
                this.y += this.speedY;
                this.x += this.speedX;
                this.rot += this.rotSpeed;
                if (this.opacity > 0.01) {
                    this.opacity -= 0.005;
                }
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rot);
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = this.color;
                
                ctx.beginPath();
                ctx.moveTo(0, 0);
                // Curva izquierda del corazón
                ctx.bezierCurveTo(-this.size / 2, -this.size / 2, -this.size, 0, 0, this.size);
                // Curva derecha del corazón
                ctx.bezierCurveTo(this.size, 0, this.size / 2, -this.size / 2, 0, 0);
                ctx.fill();
                ctx.restore();
            }
        }

        // Crear partículas iniciales
        for (let i = 0; i < 80; i++) {
            setTimeout(() => {
                particles.push(new Particle());
            }, i * 35);
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            for (let i = particles.length - 1; i >= 0; i--) {
                particles[i].update();
                particles[i].draw();
                if (particles[i].y < -20 || particles[i].opacity <= 0.01) {
                    particles.splice(i, 1);
                }
            }
            if (particles.length > 0) {
                requestAnimationFrame(animate);
            } else {
                canvas.remove();
            }
        }
        
        animate();
    }
});

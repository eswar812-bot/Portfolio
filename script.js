// Interactive particle background
class ParticleBackground {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: null, y: null, radius: 150 };

        this.init();
        this.animate();
    }

    init() {
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.pointerEvents = 'none';

        document.body.appendChild(this.canvas);
        this.resize();

        // Create particles
        for (let i = 0; i < 50; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }

        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(particle => {
            // Mouse interaction
            if (this.mouse.x && this.mouse.y) {
                const dx = this.mouse.x - particle.x;
                const dy = this.mouse.y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < this.mouse.radius) {
                    const force = (this.mouse.radius - distance) / this.mouse.radius;
                    particle.x -= dx * force * 0.01;
                    particle.y -= dy * force * 0.01;
                }
            }

            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Bounce off edges
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(99, 102, 241, ${particle.opacity})`;
            this.ctx.fill();
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Magnetic buttons
class MagneticButton {
    constructor(element) {
        this.element = element;
        this.originalX = 0;
        this.originalY = 0;
        this.mouse = { x: 0, y: 0 };

        this.init();
    }

    init() {
        this.element.addEventListener('mouseenter', () => this.handleMouseEnter());
        this.element.addEventListener('mouseleave', () => this.handleMouseLeave());
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    }

    handleMouseEnter() {
        this.originalX = this.element.offsetLeft + this.element.offsetWidth / 2;
        this.originalY = this.element.offsetTop + this.element.offsetHeight / 2;
    }

    handleMouseLeave() {
        this.element.style.transform = 'translate(0, 0)';
    }

    handleMouseMove(e) {
        if (this.element.matches(':hover')) {
            const rect = this.element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const deltaX = e.clientX - centerX;
            const deltaY = e.clientY - centerY;

            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            const maxDistance = 50;

            if (distance < maxDistance) {
                const force = (maxDistance - distance) / maxDistance;
                const moveX = deltaX * force * 0.3;
                const moveY = deltaY * force * 0.3;

                this.element.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }
        }
    }
}

// Animated counters
class AnimatedCounter {
    constructor(element, target, duration = 2000) {
        this.element = element;
        this.target = parseInt(target);
        this.duration = duration;
        this.startValue = 0;
        this.startTime = null;
    }

    animate() {
        if (!this.startTime) this.startTime = performance.now();

        const elapsed = performance.now() - this.startTime;
        const progress = Math.min(elapsed / this.duration, 1);

        const currentValue = Math.floor(this.startValue + (this.target - this.target) * this.easeOutCubic(progress));
        this.element.textContent = currentValue + (this.element.textContent.includes('+') ? '+' : '');

        if (progress < 1) {
            requestAnimationFrame(() => this.animate());
        }
    }

    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
}

// Interactive skill icons
class SkillIcon {
    constructor(element) {
        this.element = element;
        this.originalTransform = '';
        this.init();
    }

    init() {
        this.element.addEventListener('mouseenter', () => this.handleMouseEnter());
        this.element.addEventListener('mouseleave', () => this.handleMouseLeave());
    }

    handleMouseEnter() {
        this.originalTransform = this.element.style.transform;
        this.element.style.transform = `${this.originalTransform} scale(1.2) rotate(5deg)`;
        this.element.style.color = 'var(--primary-color)';
    }

    handleMouseLeave() {
        this.element.style.transform = this.originalTransform;
        this.element.style.color = '';
    }
}

// Interactive project cards
class ProjectCard {
    constructor(element) {
        this.element = element;
        this.overlay = null;
        this.init();
    }

    init() {
        this.element.addEventListener('click', () => this.showDetails());
        this.element.style.cursor = 'pointer';
    }

    showDetails() {
        // Create modal overlay
        this.overlay = document.createElement('div');
        this.overlay.className = 'project-modal-overlay';
        this.overlay.innerHTML = `
            <div class="project-modal">
                <div class="project-modal-header">
                    <h3>${this.element.querySelector('h3').textContent}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="project-modal-content">
                    <p>${this.element.querySelector('p').textContent}</p>
                    <div class="project-modal-tech">
                        ${this.element.querySelector('.project-tech').innerHTML}
                    </div>
                    <div class="project-modal-links">
                        ${this.element.querySelector('.project-links').innerHTML}
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(this.overlay);

        // Add close functionality
        this.overlay.querySelector('.modal-close').addEventListener('click', () => this.closeModal());
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) this.closeModal();
        });

        // Animate in
        setTimeout(() => {
            this.overlay.classList.add('active');
        }, 10);
    }

    closeModal() {
        this.overlay.classList.remove('active');
        setTimeout(() => {
            document.body.removeChild(this.overlay);
        }, 300);
    }
}

// Enhanced typing animation
class EnhancedTypingAnimation {
    constructor(element, texts, speed = 100, delay = 2000) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.delay = delay;
        this.currentTextIndex = 0;
        this.isTyping = false;
        this.isDeleting = false;
        this.currentText = '';
        this.charIndex = 0;
    }

    start() {
        if (this.isTyping) return;

        setTimeout(() => {
            this.type();
        }, 1000);
    }

    type() {
        if (this.isTyping) return;
        this.isTyping = true;

        const currentFullText = this.texts[this.currentTextIndex];

        if (this.isDeleting) {
            this.currentText = currentFullText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.currentText = currentFullText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        this.element.textContent = this.currentText;

        let typeSpeed = this.speed;

        if (this.isDeleting) {
            typeSpeed /= 2; // Faster when deleting
        }

        if (!this.isDeleting && this.charIndex === currentFullText.length) {
            // Finished typing, wait before deleting
            typeSpeed = this.delay;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            // Finished deleting, move to next text
            this.isDeleting = false;
            this.currentTextIndex = (this.currentTextIndex + 1) % this.texts.length;
        }

        setTimeout(() => {
            this.isTyping = false;
            this.type();
        }, typeSpeed);
    }
}

// Interactive timeline
class InteractiveTimeline {
    constructor() {
        this.items = document.querySelectorAll('.timeline-item');
        this.init();
    }

    init() {
        this.items.forEach((item, index) => {
            item.addEventListener('click', () => this.expandItem(item, index));
        });
    }

    expandItem(clickedItem, index) {
        // Close all other items
        this.items.forEach(item => {
            if (item !== clickedItem) {
                item.classList.remove('expanded');
            }
        });

        // Toggle clicked item
        clickedItem.classList.toggle('expanded');
    }
}

// Custom cursor
class CustomCursor {
    constructor() {
        this.cursor = document.createElement('div');
        this.cursorFollower = document.createElement('div');
        this.init();
    }

    init() {
        this.cursor.className = 'custom-cursor';
        this.cursorFollower.className = 'custom-cursor-follower';

        document.body.appendChild(this.cursor);
        document.body.appendChild(this.cursorFollower);

        document.addEventListener('mousemove', (e) => this.moveCursor(e));
        document.addEventListener('mouseenter', () => this.showCursor(), true);
        document.addEventListener('mouseleave', () => this.hideCursor(), true);

        // Add hover effects for interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-item, .timeline-item');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => this.enlargeCursor());
            el.addEventListener('mouseleave', () => this.resetCursor());
        });
    }

    moveCursor(e) {
        this.cursor.style.left = e.clientX + 'px';
        this.cursor.style.top = e.clientY + 'px';

        setTimeout(() => {
            this.cursorFollower.style.left = e.clientX + 'px';
            this.cursorFollower.style.top = e.clientY + 'px';
        }, 100);
    }

    showCursor() {
        this.cursor.style.opacity = '1';
        this.cursorFollower.style.opacity = '1';
    }

    hideCursor() {
        this.cursor.style.opacity = '0';
        this.cursorFollower.style.opacity = '0';
    }

    enlargeCursor() {
        this.cursor.style.transform = 'scale(1.5)';
        this.cursorFollower.style.transform = 'scale(1.5)';
    }

    resetCursor() {
        this.cursor.style.transform = 'scale(1)';
        this.cursorFollower.style.transform = 'scale(1)';
    }
}// Interactive particle background
function initParticleBackground() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const particles = [];
    let mouse = { x: null, y: null, radius: 150 };

    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.zIndex = '-1';
    canvas.style.pointerEvents = 'none';
    document.body.appendChild(canvas);

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createParticles() {
        particles.length = 0;
        for (let i = 0; i < 50; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            // Mouse interaction
            if (mouse.x && mouse.y) {
                const dx = mouse.x - particle.x;
                const dy = mouse.y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    particle.x -= dx * force * 0.01;
                    particle.y -= dy * force * 0.01;
                }
            }

            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Bounce off edges
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

            // Draw particle
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(99, 102, 241, ${particle.opacity})`;
            ctx.fill();
        });

        requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', () => {
        resizeCanvas();
        createParticles();
    });

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    resizeCanvas();
    createParticles();
    animateParticles();
}

// Magnetic buttons effect
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const deltaX = e.clientX - centerX;
            const deltaY = e.clientY - centerY;

            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            const maxDistance = 50;

            if (distance < maxDistance) {
                const force = (maxDistance - distance) / maxDistance;
                const moveX = deltaX * force * 0.3;
                const moveY = deltaY * force * 0.3;

                button.style.transform = 	ranslate(px, px);
            }
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0)';
        });
    });
});

// Animated counters
document.addEventListener('DOMContentLoaded', () => {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.stat-number');
                counters.forEach(counter => {
                    const target = parseInt(counter.textContent.replace('+', ''));
                    animateCounter(counter, target);
                });
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    function animateCounter(element, target) {
        const duration = 2000;
        const startValue = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(startValue + (target - startValue) * easeOutCubic);

            element.textContent = currentValue + (element.textContent.includes('+') ? '+' : '');

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    document.querySelectorAll('.hero-stats').forEach(stats => {
        counterObserver.observe(stats);
    });
});

// Interactive skill icons
document.addEventListener('DOMContentLoaded', () => {
    const skillIcons = document.querySelectorAll('.skill-item i');

    skillIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.transform = 'scale(1.2) rotate(5deg)';
            icon.style.color = 'var(--primary-color)';
            icon.style.transition = 'all 0.3s ease';
        });

        icon.addEventListener('mouseleave', () => {
            icon.style.transform = 'scale(1) rotate(0deg)';
            icon.style.color = '';
        });
    });
});

// Interactive project cards with modal
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.style.cursor = 'pointer';

        card.addEventListener('click', () => {
            showProjectModal(card);
        });
    });

    function showProjectModal(card) {
        const modal = document.createElement('div');
        modal.className = 'project-modal-overlay';
        modal.innerHTML = `
            <div class='project-modal'>
                <div class='project-modal-header'>
                    <h3>${card.querySelector('h3').textContent}</h3>
                    <button class='modal-close'>&times;</button>
                </div>
                <div class='project-modal-content'>
                    <p>${card.querySelector('p').textContent}</p>
                    <div class='project-modal-tech'>
                        ${card.querySelector('.project-tech').innerHTML}
                    </div>
                    <div class='project-modal-links'>
                        ${card.querySelector('.project-links').innerHTML}
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Add close functionality
        modal.querySelector('.modal-close').addEventListener('click', () => closeModal(modal));
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });

        // Animate in
        setTimeout(() => modal.classList.add('active'), 10);
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        setTimeout(() => document.body.removeChild(modal), 300);
    }
});

// Enhanced typing animation for subtitle
document.addEventListener('DOMContentLoaded', () => {
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const texts = [
        'Computer Science Student & Aspiring Developer',
        'Passionate About Technology & Innovation',
        'Building Digital Solutions for Tomorrow',
        'Learning, Creating, and Growing Every Day'
    ];

    let currentTextIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeWriter() {
        const currentText = texts[currentTextIndex];

        if (isDeleting) {
            heroSubtitle.textContent = currentText.substring(0, currentCharIndex - 1);
            currentCharIndex--;
            typingSpeed = 50; // Faster when deleting
        } else {
            heroSubtitle.textContent = currentText.substring(0, currentCharIndex + 1);
            currentCharIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && currentCharIndex === currentText.length) {
            // Finished typing, wait before deleting
            setTimeout(() => isDeleting = true, 2000);
        } else if (isDeleting && currentCharIndex === 0) {
            // Finished deleting, move to next text
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % texts.length;
        }

        setTimeout(typeWriter, typingSpeed);
    }

    // Start typing animation after a delay
    setTimeout(typeWriter, 1000);
});

// Interactive timeline
document.addEventListener('DOMContentLoaded', () => {
    const timelineItems = document.querySelectorAll('.timeline-item');

    timelineItems.forEach(item => {
        item.addEventListener('click', () => {
            // Close all other items
            timelineItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('expanded');
                }
            });

            // Toggle clicked item
            item.classList.toggle('expanded');
        });
    });
});

// Custom cursor
document.addEventListener('DOMContentLoaded', () => {
    if (window.innerWidth <= 768) return; // Skip on mobile

    const cursor = document.createElement('div');
    const cursorFollower = document.createElement('div');

    cursor.className = 'custom-cursor';
    cursorFollower.className = 'custom-cursor-follower';

    document.body.appendChild(cursor);
    document.body.appendChild(cursorFollower);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        setTimeout(() => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        }, 100);
    });

    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-item, .timeline-item');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursorFollower.style.transform = 'scale(1.5)';
        });

        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursorFollower.style.transform = 'scale(1)';
        });
    });
});


// Matrix Rain Effect
class MatrixRain {
    constructor() {
        this.canvas = document.getElementById('matrix-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?';
        this.drops = [];
        
        this.init();
        this.animate();
    }
    
    init() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        const fontSize = 14;
        const columns = this.canvas.width / fontSize;
        
        for (let i = 0; i < columns; i++) {
            this.drops[i] = Math.random() * -100;
        }
    }
    
    animate() {
        this.ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#00ff41';
        this.ctx.font = '14px monospace';
        
        for (let i = 0; i < this.drops.length; i++) {
            const char = this.chars[Math.floor(Math.random() * this.chars.length)];
            this.ctx.fillText(char, i * 14, this.drops[i] * 14);
            
            if (this.drops[i] * 14 > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            this.drops[i]++;
        }
        
        requestAnimationFrame(() => this.animate());
    }
    
    resize() {
        this.init();
    }
}

// Typing Animation
class TypeWriter {
    constructor(element, text, speed = 50) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.index = 0;
    }
    
    async type() {
        return new Promise((resolve) => {
            const timer = setInterval(() => {
                if (this.index < this.text.length) {
                    this.element.textContent += this.text.charAt(this.index);
                    this.index++;
                } else {
                    clearInterval(timer);
                    resolve();
                }
            }, this.speed);
        });
    }
    
    async erase(speed = 25) {
        return new Promise((resolve) => {
            const timer = setInterval(() => {
                if (this.element.textContent.length > 0) {
                    this.element.textContent = this.element.textContent.slice(0, -1);
                } else {
                    clearInterval(timer);
                    resolve();
                }
            }, speed);
        });
    }
}

// Glitch Effect
class GlitchEffect {
    constructor(element) {
        this.element = element;
        this.originalText = element.textContent;
        this.glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    }
    
    glitch(duration = 200, intensity = 5) {
        const originalText = this.originalText;
        const glitchInterval = setInterval(() => {
            let glitchedText = '';
            for (let i = 0; i < originalText.length; i++) {
                if (Math.random() < 0.1) {
                    glitchedText += this.glitchChars[Math.floor(Math.random() * this.glitchChars.length)];
                } else {
                    glitchedText += originalText[i];
                }
            }
            this.element.textContent = glitchedText;
        }, 50);
        
        setTimeout(() => {
            clearInterval(glitchInterval);
            this.element.textContent = originalText;
        }, duration);
    }
}

// Particle System
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: 0, y: 0 };
        
        this.bindEvents();
    }
    
    bindEvents() {
        this.canvas.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
            this.createParticle(e.clientX, e.clientY);
        });
    }
    
    createParticle(x, y) {
        this.particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            life: 1.0,
            decay: 0.02
        });
    }
    
    update() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life -= particle.decay;
            
            this.ctx.save();
            this.ctx.globalAlpha = particle.life;
            this.ctx.fillStyle = '#00ff41';
            this.ctx.fillRect(particle.x, particle.y, 2, 2);
            this.ctx.restore();
            
            return particle.life > 0;
        });
        
        requestAnimationFrame(() => this.update());
    }
}

// Stats Counter Animation
class StatsCounter {
    constructor(element, target, duration = 2000) {
        this.element = element;
        this.target = target;
        this.duration = duration;
        this.current = 0;
    }
    
    animate() {
        const increment = this.target / (this.duration / 16);
        const timer = setInterval(() => {
            this.current += increment;
            if (this.current >= this.target) {
                this.current = this.target;
                clearInterval(timer);
            }
            this.element.textContent = Math.floor(this.current);
        }, 16);
    }
}

// Smooth Scrolling with Parallax
class SmoothScroll {
    constructor() {
        this.bindEvents();
    }
    
    bindEvents() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Intersection Observer for Animations
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                    
                    // Trigger stats animation
                    if (entry.target.classList.contains('stat-card')) {
                        const numberEl = entry.target.querySelector('.stat-number');
                        const target = parseInt(numberEl.getAttribute('data-target'));
                        const counter = new StatsCounter(numberEl, target);
                        counter.animate();
                    }
                }
            });
        }, this.observerOptions);
        
        // Observe all animated elements
        document.querySelectorAll('.program-card, .facility-card, .stat-card, .section-title').forEach(el => {
            observer.observe(el);
        });
    }
}

// Navigation Handler
class Navigation {
    constructor() {
        this.nav = document.querySelector('.nav');
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        
        this.init();
    }
    
    init() {
        // Sticky navigation
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.nav.style.background = 'rgba(10, 10, 10, 0.98)';
            } else {
                this.nav.style.background = 'rgba(10, 10, 10, 0.95)';
            }
        });
        
        // Mobile menu toggle
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => {
                this.navMenu.classList.toggle('active');
                this.hamburger.classList.toggle('active');
            });
        }
    }
}

// Terminal Simulation
class TerminalSimulation {
    constructor() {
        this.terminals = document.querySelectorAll('.typed-text');
        this.init();
    }
    
    async init() {
        for (let terminal of this.terminals) {
            const text = terminal.getAttribute('data-text');
            const delay = parseInt(terminal.getAttribute('data-delay')) || 0;
            
            terminal.textContent = '';
            
            await new Promise(resolve => setTimeout(resolve, delay));
            
            const typewriter = new TypeWriter(terminal, text, 80);
            await typewriter.type();
            
            // Add cursor blink
            terminal.style.borderRight = '2px solid #00ff41';
            terminal.style.animation = 'blink 1s infinite';
        }
    }
}

// Modal Handler
class ModalHandler {
    constructor() {
        this.modal = document.getElementById('modal-overlay');
        this.modalBody = document.querySelector('.modal-body');
        this.modalTitle = document.querySelector('.modal-title');
        this.closeBtn = document.querySelector('.modal-close-btn');
        this.enrollBtn = document.querySelector('.modal-enroll-btn');
        
        this.programsData = {
            web: {
                title: 'WEB DEVELOPMENT',
                description: 'Полный курс веб-разработки от основ до продвинутых технологий',
                duration: '12 месяцев',
                price: '150,000 ₽',
                level: 'Начинающий - Продвинутый',
                content: {
                    modules: [
                        'HTML5 & CSS3 Fundamentals',
                        'JavaScript ES6+ & TypeScript',
                        'React.js & Redux',
                        'Node.js & Express',
                        'MongoDB & SQL',
                        'REST API & GraphQL',
                        'Docker & Deployment'
                    ],
                    projects: [
                        'Интерактивный лендинг',
                        'SPA приложение на React',
                        'Full-stack веб-приложение',
                        'API сервис с аутентификацией',
                        'Дипломный проект'
                    ]
                },
                tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'Git', 'Docker'],
                requirements: 'Базовые знания компьютера, желание изучать программирование'
            },
            ai: {
                title: 'ARTIFICIAL INTELLIGENCE & ML',
                description: 'Глубокое погружение в машинное обучение и искусственный интеллект',
                duration: '18 месяцев',
                price: '200,000 ₽',
                level: 'Средний - Эксперт',
                content: {
                    modules: [
                        'Python для Data Science',
                        'Математика для ML',
                        'Machine Learning алгоритмы',
                        'Deep Learning & Neural Networks',
                        'Computer Vision',
                        'Natural Language Processing',
                        'MLOps & Production'
                    ],
                    projects: [
                        'Предиктивная модель',
                        'Система распознавания изображений',
                        'Чат-бот с NLP',
                        'Рекомендательная система',
                        'AI стартап проект'
                    ]
                },
                tech: ['Python', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'OpenCV', 'Jupyter', 'AWS'],
                requirements: 'Знание математики, основы Python, аналитическое мышление'
            },
            security: {
                title: 'CYBERSECURITY & ETHICAL HACKING',
                description: 'Этичный хакинг и кибербезопасность для защиты цифрового мира',
                duration: '15 месяцев',
                price: '180,000 ₽',
                level: 'Средний - Эксперт',
                content: {
                    modules: [
                        'Основы информационной безопасности',
                        'Network Security & Protocols',
                        'Penetration Testing',
                        'Web Application Security',
                        'Malware Analysis',
                        'Digital Forensics',
                        'Security Operations Center'
                    ],
                    projects: [
                        'Аудит безопасности сети',
                        'Пентест веб-приложения',
                        'Анализ вредоносного ПО',
                        'Система мониторинга угроз',
                        'Bug Bounty программа'
                    ]
                },
                tech: ['Kali Linux', 'Metasploit', 'Burp Suite', 'Wireshark', 'Python', 'Bash', 'Docker', 'AWS'],
                requirements: 'Знание сетей, основы Linux, программирование на Python'
            },
            mobile: {
                title: 'MOBILE APP DEVELOPMENT',
                description: 'Разработка мобильных приложений для iOS и Android',
                duration: '14 месяцев',
                price: '160,000 ₽',
                level: 'Начинающий - Продвинутый',
                content: {
                    modules: [
                        'React Native Fundamentals',
                        'Flutter & Dart',
                        'Native iOS (Swift)',
                        'Native Android (Kotlin)',
                        'Mobile UI/UX Design',
                        'Backend для мобильных',
                        'App Store Deployment'
                    ],
                    projects: [
                        'Todo приложение',
                        'Социальная сеть',
                        'E-commerce приложение',
                        'AR/VR приложение',
                        'Стартап приложение'
                    ]
                },
                tech: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Node.js', 'MongoDB', 'Git'],
                requirements: 'Основы программирования, знание JavaScript или ООП'
            },
            cloud: {
                title: 'CLOUD TECHNOLOGIES & DEVOPS',
                description: 'Облачные технологии и автоматизация процессов разработки',
                duration: '16 месяцев',
                price: '190,000 ₽',
                level: 'Средний - Эксперт',
                content: {
                    modules: [
                        'AWS/Azure/GCP Fundamentals',
                        'Docker & Kubernetes',
                        'Infrastructure as Code',
                        'CI/CD Pipelines',
                        'Monitoring & Logging',
                        'Microservices Architecture',
                        'Site Reliability Engineering'
                    ],
                    projects: [
                        'Контейнеризация приложения',
                        'Kubernetes кластер',
                        'CI/CD пайплайн',
                        'Мониторинг система',
                        'Cloud-native приложение'
                    ]
                },
                tech: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'Prometheus', 'Grafana', 'Linux'],
                requirements: 'Опыт программирования, знание Linux, понимание сетей'
            },
            gamedev: {
                title: 'GAME DEVELOPMENT',
                description: 'Создание игр от концепции до релиза',
                duration: '20 месяцев',
                price: '170,000 ₽',
                level: 'Начинающий - Продвинутый',
                content: {
                    modules: [
                        'Unity Engine Basics',
                        'C# для разработки игр',
                        'Unreal Engine & C++',
                        '3D Modeling & Animation',
                        'Game Design & Mechanics',
                        'Mobile Game Development',
                        'VR/AR Game Development'
                    ],
                    projects: [
                        '2D платформер',
                        '3D экшен игра',
                        'Мобильная игра',
                        'VR опыт',
                        'Инди игра для Steam'
                    ]
                },
                tech: ['Unity', 'Unreal Engine', 'C#', 'C++', 'Blender', 'Photoshop', 'Git', 'Steam'],
                requirements: 'Базовые навыки программирования, творческое мышление'
            }
        };
        
        this.init();
    }
    
    init() {
        // Bind program buttons
        document.querySelectorAll('.card-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const program = e.target.getAttribute('data-program');
                if (program) {
                    this.openModal(program);
                }
            });
        });
        
        // Bind close buttons
        this.closeBtn.addEventListener('click', () => this.closeModal());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });
        
        // Bind enroll button
        this.enrollBtn.addEventListener('click', () => {
            this.closeModal();
            this.scrollToContact();
            new NotificationSystem().show('Отлично! Заполните форму ниже для записи на курс.', 'success');
        });
        
        // Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.closeModal();
            }
        });
    }
    
    openModal(programKey) {
        const program = this.programsData[programKey];
        if (!program) return;
        
        this.modalTitle.textContent = program.title;
        
        const techTags = program.tech.map(tech => 
            `<span class="tech-tag">${tech}</span>`
        ).join('');
        
        const modulesList = program.content.modules.map(module => 
            `<li>${module}</li>`
        ).join('');
        
        const projectsList = program.content.projects.map(project => 
            `<li>${project}</li>`
        ).join('');
        
        this.modalBody.innerHTML = `
            <h2>${program.title}</h2>
            <p>${program.description}</p>
            
            <div class="course-info">
                <h4>📚 Информация о курсе</h4>
                <p><span class="highlight">Длительность:</span> ${program.duration}</p>
                <p><span class="highlight">Стоимость:</span> ${program.price}</p>
                <p><span class="highlight">Уровень:</span> ${program.level}</p>
            </div>
            
            <h3>🛠️ Технологический стек</h3>
            <div class="tech-stack">
                ${techTags}
            </div>
            
            <h3>📖 Программа обучения</h3>
            <ul>
                ${modulesList}
            </ul>
            
            <h3>🚀 Практические проекты</h3>
            <ul>
                ${projectsList}
            </ul>
            
            <div class="requirements">
                <h4>⚠️ Требования</h4>
                <p>${program.requirements}</p>
            </div>
        `;
        
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    closeModal() {
        this.modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    scrollToContact() {
        document.getElementById('contact').scrollIntoView({ 
            behavior: 'smooth' 
        });
    }
}

// Notification System
class NotificationSystem {
    constructor() {
        this.notification = document.getElementById('notification');
        this.icon = this.notification.querySelector('.notification-icon');
        this.text = this.notification.querySelector('.notification-text');
        this.close = this.notification.querySelector('.notification-close');
        
        this.close.addEventListener('click', () => this.hide());
    }
    
    show(message, type = 'success') {
        this.notification.className = `notification ${type}`;
        this.text.textContent = message;
        
        this.notification.classList.remove('hidden');
        setTimeout(() => {
            this.notification.classList.add('show');
        }, 100);
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            this.hide();
        }, 5000);
    }
    
    hide() {
        this.notification.classList.remove('show');
        setTimeout(() => {
            this.notification.classList.add('hidden');
        }, 300);
    }
}

// Form Handler
class FormHandler {
    constructor() {
        this.form = document.querySelector('.contact-form');
        this.notification = new NotificationSystem();
        if (this.form) {
            this.init();
        }
    }
    
    init() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
        
        // Add floating label effect
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (input.value) {
                    input.classList.add('has-value');
                } else {
                    input.classList.remove('has-value');
                }
            });
        });
    }
    
    async handleSubmit() {
        const submitBtn = this.form.querySelector('.form-submit');
        const originalText = submitBtn.textContent;
        const formData = new FormData(this.form);
        
        // Validate form
        if (!this.validateForm()) {
            this.notification.show('Пожалуйста, заполните все обязательные поля', 'error');
            return;
        }
        
        // Simulate loading
        submitBtn.innerHTML = '<span>ОТПРАВЛЯЕМ...</span>';
        submitBtn.disabled = true;
        
        try {
            // Simulate API call
            await this.sendForm(formData);
            
            submitBtn.innerHTML = '<span>ОТПРАВЛЕНО!</span>';
            submitBtn.style.background = 'linear-gradient(45deg, #00cc35, #00ff41)';
            
            this.notification.show('Спасибо! Ваша заявка принята. Мы свяжемся с вами в ближайшее время.', 'success');
            
            setTimeout(() => {
                submitBtn.innerHTML = `<span>${originalText}</span>`;
                submitBtn.disabled = false;
                submitBtn.style.background = 'linear-gradient(45deg, var(--primary-color), #00cc35)';
                this.form.reset();
            }, 3000);
            
        } catch (error) {
            this.notification.show('Произошла ошибка при отправке. Попробуйте позже.', 'error');
            submitBtn.innerHTML = `<span>${originalText}</span>`;
            submitBtn.disabled = false;
        }
    }
    
    validateForm() {
        const requiredFields = this.form.querySelectorAll('[required]');
        for (let field of requiredFields) {
            if (!field.value.trim()) {
                return false;
            }
        }
        return true;
    }
    
    async sendForm(formData) {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Log form data (in real app, send to server)
        console.log('Form submitted:', Object.fromEntries(formData));
        
        // Simulate random success/failure (90% success rate)
        if (Math.random() < 0.1) {
            throw new Error('Network error');
        }
    }
}

// Loading Screen
class LoadingScreen {
    constructor() {
        this.createLoadingScreen();
    }
    
    createLoadingScreen() {
        const loading = document.createElement('div');
        loading.innerHTML = `
            <div id="loading-screen" style="
                position: fixed;
                top: 0;
                left: 0;
                width: 100vw;
                height: 100vh;
                background: #0a0a0a;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                font-family: 'Orbitron', monospace;
            ">
                <div style="
                    font-size: 2rem;
                    color: #00ff41;
                    margin-bottom: 2rem;
                    text-shadow: 0 0 20px #00ff41;
                ">CYBERSCHOOL</div>
                <div style="
                    width: 300px;
                    height: 4px;
                    background: #333;
                    border-radius: 2px;
                    overflow: hidden;
                ">
                    <div id="loading-bar" style="
                        width: 0%;
                        height: 100%;
                        background: linear-gradient(90deg, #00ff41, #00d4ff);
                        border-radius: 2px;
                        transition: width 0.3s ease;
                    "></div>
                </div>
                <div id="loading-text" style="
                    margin-top: 1rem;
                    color: #666;
                    font-family: 'Source Code Pro', monospace;
                ">Initializing...</div>
            </div>
        `;
        
        document.body.appendChild(loading);
        
        this.animate();
    }
    
    animate() {
        const loadingBar = document.getElementById('loading-bar');
        const loadingText = document.getElementById('loading-text');
        const messages = [
            'Initializing...',
            'Loading matrix...',
            'Connecting to mainframe...',
            'Decrypting data...',
            'System ready!'
        ];
        
        let progress = 0;
        let messageIndex = 0;
        
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            
            loadingBar.style.width = progress + '%';
            
            if (messageIndex < messages.length) {
                loadingText.textContent = messages[messageIndex];
                messageIndex++;
            }
            
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    document.getElementById('loading-screen').style.opacity = '0';
                    setTimeout(() => {
                        document.getElementById('loading-screen').remove();
                    }, 500);
                }, 500);
            }
        }, 300);
    }
}

// Cyber Cursor Effect
class CyberCursor {
    constructor() {
        this.cursor = document.createElement('div');
        this.cursor.className = 'cyber-cursor';
        this.cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid #00ff41;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            mix-blend-mode: difference;
            transition: transform 0.1s ease;
        `;
        
        document.body.appendChild(this.cursor);
        this.bindEvents();
    }
    
    bindEvents() {
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX - 10 + 'px';
            this.cursor.style.top = e.clientY - 10 + 'px';
        });
        
        document.addEventListener('mousedown', () => {
            this.cursor.style.transform = 'scale(0.8)';
            this.cursor.style.borderColor = '#ff0040';
        });
        
        document.addEventListener('mouseup', () => {
            this.cursor.style.transform = 'scale(1)';
            this.cursor.style.borderColor = '#00ff41';
        });
    }
}

// Sound Effects (Optional)
class SoundEffects {
    constructor() {
        this.sounds = {};
        this.init();
    }
    
    init() {
        // Create audio context for sound effects
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Add sound to buttons
        document.querySelectorAll('button, .nav-link').forEach(element => {
            element.addEventListener('mouseenter', () => this.playHoverSound());
            element.addEventListener('click', () => this.playClickSound());
        });
    }
    
    playHoverSound() {
        this.createBeep(800, 0.1, 0.05);
    }
    
    playClickSound() {
        this.createBeep(600, 0.2, 0.1);
    }
    
    createBeep(frequency, duration, volume) {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        oscillator.type = 'square';
        
        gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + duration);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Add blink animation to CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes blink {
            0%, 50% { border-color: transparent; }
            51%, 100% { border-color: #00ff41; }
        }
        
        .nav-menu.active {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(10, 10, 10, 0.98);
            padding: 2rem;
            border-top: 1px solid var(--border-color);
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    `;
    document.head.appendChild(style);
    
    // Initialize all components
    new LoadingScreen();
    
    setTimeout(() => {
        new MatrixRain();
        new TerminalSimulation();
        new Navigation();
        new SmoothScroll();
        new ScrollAnimations();
        new FormHandler();
        new ModalHandler();
        new CyberCursor();
        // new SoundEffects(); // Uncomment to enable sound effects
        
        // Add glitch effect to buttons
        document.querySelectorAll('.glitch').forEach(el => {
            const glitch = new GlitchEffect(el);
            el.addEventListener('mouseenter', () => glitch.glitch());
        });
        
        // Handle hero buttons
        const startBtn = document.querySelector('.btn-primary');
        const learnMoreBtn = document.querySelector('.btn-secondary');
        const notification = new NotificationSystem();
        
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                document.getElementById('programs').scrollIntoView({ behavior: 'smooth' });
                notification.show('Посмотрите наши программы обучения ниже!', 'success');
            });
        }
        
        if (learnMoreBtn) {
            learnMoreBtn.addEventListener('click', () => {
                document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
                notification.show('Узнайте больше о CyberSchool!', 'success');
            });
        }
        
        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.matrixRain) {
                window.matrixRain.resize();
            }
        });
    }, 1500);
});

// Make matrix rain globally accessible for resize
let matrixRain;
window.addEventListener('load', () => {
    if (!matrixRain) {
        matrixRain = new MatrixRain();
        window.matrixRain = matrixRain;
    }
});

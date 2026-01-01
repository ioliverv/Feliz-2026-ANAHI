import { starMessages } from './data.js';
import { setIntensity, launchMassiveFireworks } from './fireworks.js';


let canvas, ctx;
let stars = [];
let collectedStars = 0;
let isActive = false;

export function initBackgroundStars() {
    const container = document.getElementById('bg-stars');
    if (!container) return;
    const starCount = 200;
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'bg-star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        const size = Math.random() * 3 + 1;
        star.style.width = size + 'px'; star.style.height = size + 'px';
        star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
        star.style.setProperty('--delay', (Math.random() * 5) + 's');
        container.appendChild(star);
    }
}

export function initStars() {
    // Show instruction text first
    const instructionText = document.querySelector('#phase-stars .instruction-text');
    if (instructionText) {
        instructionText.classList.remove('visible');
        void instructionText.offsetWidth; // Trigger reflow
        instructionText.classList.add('visible');
    }

    // Wait for text to be visible for a bit before spawning stars
    // Animation is 6s total, visible until 75% (4.5s).
    // We start stars slightly before it fully fades out for a smooth transition.
    setTimeout(() => {
        startStarGame();
    }, 4000);
}


let sceneAlpha = 0;

function startStarGame() {
    isActive = true;
    canvas = document.getElementById('star-canvas');
    if (!canvas) return;

    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);

    sceneAlpha = 0; // Reset fade-in
    stars = [];

    const isMobile = window.innerWidth < 768;
    const STAR_COUNT = 12;
    // Mobile: Less padding (30px), closer stars (60px). Desktop: 80px, 120px.
    const padding = isMobile ? 30 : 80;
    const minDistance = isMobile ? 60 : 120; // Minimum distance between stars

    // Generate stars with minimum spacing
    for (let i = 0; i < STAR_COUNT; i++) {
        let x, y;
        let validPosition = false;
        let attempts = 0;

        while (!validPosition && attempts < 100) {
            x = padding + Math.random() * (canvas.width - padding * 2);
            y = padding + Math.random() * (canvas.height - padding * 2);

            // Check distance from all existing stars
            validPosition = true;
            for (let star of stars) {
                const dist = Math.hypot(star.x - x, star.y - y);
                if (dist < minDistance) {
                    validPosition = false;
                    break;
                }
            }
            attempts++;
        }

        let msg = "✨";
        if (starMessages && starMessages.length > 0) {
            msg = starMessages[i % starMessages.length];
        }

        stars.push(new Star(true, msg, x, y));
    }

    animateStars();
    canvas.removeEventListener('click', handleStarClick); // Ensure clean slate
    canvas.addEventListener('click', handleStarClick);
}

function resize() {
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
}

function handleStarClick(e) {
    if (!isActive) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    stars.forEach(star => {
        if (star.isTarget && !star.found) {
            // Increased hit area
            const dist = Math.hypot(star.x - x, star.y - y);
            if (dist < 50) {
                star.found = true;
                collectedStars++;
                showFloatingText(star.message, star.x, star.y);
                if (collectedStars >= stars.length) { // Check against total generated
                    setTimeout(() => {
                        isActive = false;

                        // Transition to Particle Message (Final)
                        const currentPhase = document.getElementById('phase-stars');
                        const nextPhase = document.getElementById('phase-particle');

                        currentPhase.classList.remove('active');
                        currentPhase.classList.add('hidden');

                        nextPhase.classList.remove('hidden');
                        void nextPhase.offsetWidth;
                        nextPhase.classList.add('active');

                        import('./particle-text.js').then(module => {
                            const message = "SOLO TÚ, YO\nY ESTA CANCIÓN... ✨";

                            // Initialize text
                            module.initParticleText(message);

                            // 1. Wait 2 seconds after text appears
                            setTimeout(() => {
                                const restartContainer = document.getElementById('restart-container');
                                const songBtn = document.getElementById('song-btn');

                                if (restartContainer && songBtn) {
                                    restartContainer.style.display = 'block';
                                    restartContainer.classList.add('visible');

                                    songBtn.style.display = 'inline-block';
                                    songBtn.style.visibility = 'visible';
                                    songBtn.style.opacity = '1';

                                    songBtn.addEventListener('click', () => {
                                        const bgMusic = document.getElementById('bg-music');
                                        if (bgMusic) {
                                            // Gradual Fade Out
                                            const fadeAudio = setInterval(() => {
                                                if (bgMusic.volume > 0.05) {
                                                    bgMusic.volume -= 0.05;
                                                } else {
                                                    clearInterval(fadeAudio);
                                                    bgMusic.volume = 0;
                                                    window.location.href = 'song.html?autoplay=true';
                                                }
                                            }, 100); // 100ms * 20 steps = 2 seconds fade
                                        } else {
                                            window.location.href = 'song.html?autoplay=true';
                                        }
                                    });
                                }

                                // Increase fireworks intensity for the finale
                                import('./fireworks.js').then(fw => {
                                    fw.setIntensity('high');
                                });

                            }, 2000);
                        });
                    }, 2000); // Close initial setTimeout
                }
            }
        } // Close isTarget check
    }); // Close forEach
}

function animateStars() {
    if (!isActive) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Smooth entry fade-in
    if (sceneAlpha < 1) {
        sceneAlpha += 0.005; // Very smooth fade in
        if (sceneAlpha > 1) sceneAlpha = 1;
    }

    ctx.save();
    ctx.globalAlpha = sceneAlpha;
    stars.forEach(s => s.draw());
    ctx.restore();

    requestAnimationFrame(animateStars);
}

class Star {
    constructor(isTarget = false, message = "", x, y) {
        this.x = x || Math.random() * window.innerWidth;
        this.y = y || Math.random() * window.innerHeight;
        this.size = isTarget ? 6 : Math.random() * 2; // Bigger target stars
        this.isTarget = isTarget;
        this.message = message;
        this.found = false;
        this.alpha = Math.random();
        this.blinkSpeed = 0.02;

        // New Magical Colors
        const colors = ['#FFD700', '#FFFACD', '#E6E6FA', '#F0E68C'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    draw() {
        if (this.isTarget && this.found) return;

        ctx.save();
        ctx.translate(this.x, this.y);

        // Pulse effect for targets
        if (this.isTarget) {
            const pulse = 1 + Math.sin(Date.now() * 0.005) * 0.2;
            ctx.scale(pulse, pulse);
            ctx.shadowBlur = 15;
            ctx.shadowColor = this.color;
            ctx.fillStyle = this.color;
        } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
            ctx.shadowBlur = 0;
        }

        ctx.beginPath();
        // Draw Elegant 4-pointed Star (Sparkle shape)
        const spikes = 4;
        const outerRadius = this.size * 2.5; // Long points
        const innerRadius = this.size * 0.4; // Very thin center for minimalism

        for (let i = 0; i < spikes * 2; i++) {
            const r = (i % 2 === 0) ? outerRadius : innerRadius;
            const angle = (Math.PI / spikes) * i;
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();

        // Optional: Add a subtle center glow or core
        ctx.beginPath();
        ctx.arc(0, 0, innerRadius * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha + 0.2})`;
        ctx.fill();

        ctx.restore();
    }
}

function showFloatingText(text, x, y) {
    const el = document.createElement('div');
    el.className = 'floating-msg';
    el.innerText = text;
    document.body.appendChild(el);

    // Trigger reflow to enable transition
    void el.offsetWidth;
    el.classList.add('visible');

    setTimeout(() => {
        el.classList.remove('visible');
        el.classList.add('hiding');
        setTimeout(() => el.remove(), 1000); // Wait for fade out
    }, 2500);
}

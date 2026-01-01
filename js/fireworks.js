import { fireworkPhrases } from './data.js';

let fireworksActive = false;
let fireworks = [];
let particles = [];
let canvas, ctx, textContainer;
let isLooping = false;
let spawnChance = 0.02; // Default
let intensity = 'normal'; // normal, low, high

export function initFireworks() {
    canvas = document.getElementById('fireworks-canvas');
    ctx = canvas.getContext('2d');
    textContainer = document.getElementById('fireworks-text-container');

    window.addEventListener('resize', resizeFireworks);
    resizeFireworks();

    // Interaction Effects
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
}

function handleMouseMove(e) {
    // Cursor Trail
    const x = e.clientX;
    const y = e.clientY;

    // Gold and White palette
    const colors = ['#FFD700', '#FFFFFF', '#FFecb3', '#F0F8FF'];

    // Add 4 particles as requested
    for (let i = 0; i < 4; i++) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        particles.push(new Particle(x, y, color, 1.5));
    }

    ensureLoop();
}

function handleClick(e) {
    // Click Firework Explosion
    createParticles(e.clientX, e.clientY, `hsl(${Math.random() * 360}, 100%, 70%)`, true);
    ensureLoop();
}

function ensureLoop() {
    if (!isLooping) {
        loopFireworks();
    }
}

function resizeFireworks() {
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
}

export function startFireworks() {
    fireworksActive = true;
    ensureLoop();
}

export function stopFireworks() {
    fireworksActive = false;
}

export function forceStopFireworks() {
    fireworksActive = false;
    isLooping = false;
    fireworks = [];
    particles = [];
    if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

export function setIntensity(level) {
    intensity = level;
    if (level === 'low') {
        spawnChance = 0.005; // Very rare, just ambience
    } else if (level === 'high') {
        spawnChance = 0.08; // Lots of fireworks!
    } else {
        spawnChance = 0.02; // Normal
    }
}

export function launchMassiveFireworks() {
    // Create HUGE fireworks finale
    createRandomFirework(true);
    createRandomFirework(true);

    // Rapid fire for 8 seconds
    for (let i = 0; i < 40; i++) {
        setTimeout(() => createRandomFirework(Math.random() > 0.7), i * 200);
    }
}

function createRandomFirework(isBig = false) {
    const x = Math.random() * canvas.width;
    const y = canvas.height;
    const targetY = Math.random() * (canvas.height * 0.5); // Go higher
    const palette = ['#ffffff', '#f0f0f0', '#ffd700', '#c0c0c0'];
    const color = palette[Math.floor(Math.random() * palette.length)];
    fireworks.push(new Firework(x, y, targetY, color, isBig));
    ensureLoop();
}

function loopFireworks() {
    if (!fireworksActive && particles.length === 0 && fireworks.length === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear one last time? 
        isLooping = false;
        return;
    }

    isLooping = true;
    requestAnimationFrame(loopFireworks);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (fireworksActive && Math.random() < spawnChance) {
        // Low intensity = smaller/simpler fireworks usually
        const bigChance = intensity === 'high' ? 0.3 : (intensity === 'low' ? 0.0 : 0.1);
        createRandomFirework(Math.random() < bigChance);
    }

    // Update & Draw Fireworks
    for (let i = fireworks.length - 1; i >= 0; i--) {
        fireworks[i].update(i);
        fireworks[i].draw();
    }

    // Update & Draw Particles
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update(i);
        particles[i].draw();
    }
}

class Firework {
    constructor(x, y, targetY, color, isBig = false) {
        this.x = x; this.y = y; this.targetY = targetY; this.color = color;
        this.isBig = isBig;
        this.velocity = { x: (Math.random() - 0.5) * 2, y: -12 - Math.random() * 5 }; // Faster up
        this.friction = 0.98; this.gravity = 0.2; this.opacity = 1;
    }
    update(index) {
        this.velocity.x *= this.friction; this.velocity.y += this.gravity;
        this.x += this.velocity.x; this.y += this.velocity.y;
        if (this.velocity.y >= 0 || this.y <= this.targetY) {
            fireworks.splice(index, 1);
            createParticles(this.x, this.y, this.color, this.isBig);
            if (this.isBig && Math.random() > 0.6) showFireworkText(this.x, this.y);
        }
    }
    draw() {
        ctx.save(); ctx.globalAlpha = this.opacity; ctx.beginPath();
        const size = this.isBig ? 4 : 2;
        ctx.arc(this.x, this.y, size, 0, Math.PI * 2); ctx.fillStyle = this.color; ctx.fill(); ctx.restore();
    }
}

function createParticles(x, y, color, isBig) {
    const count = isBig ? 150 : 30; // Fewer for cursor trail/click unless big
    const speedMult = isBig ? 12 : 6;

    // If not 'isBig' (meaning cursor click or trail), maybe fewer/smaller?
    // But 'handleClick' passes true for isBig?
    // Let's adjust handleClick to pass true so it's a nice explosion.

    for (let i = 0; i < count; i++) particles.push(new Particle(x, y, color, speedMult));
}

class Particle {
    constructor(x, y, color, speedBase) {
        this.x = x; this.y = y; this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * speedBase;
        this.velocity = { x: Math.cos(angle) * velocity, y: Math.sin(angle) * velocity };
        this.alpha = 1;
        this.decay = Math.random() * 0.02 + 0.01; // Faster decay for better performance
    }
    update(index) {
        this.velocity.x *= 0.95; this.velocity.y *= 0.95; this.velocity.y += 0.05;
        this.x += this.velocity.x; this.y += this.velocity.y; this.alpha -= this.decay;
        if (this.alpha <= 0) particles.splice(index, 1);
    }
    draw() {
        ctx.save(); ctx.globalAlpha = this.alpha; ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2); ctx.fillStyle = this.color; ctx.fill(); ctx.restore();
    }
}

function showFireworkText(x, y) {
    const text = fireworkPhrases[Math.floor(Math.random() * fireworkPhrases.length)];
    const el = document.createElement('div');
    el.className = 'fw-text';
    el.innerText = text;
    el.style.left = (x - 100) + 'px';
    el.style.top = y + 'px';
    textContainer.appendChild(el);
    setTimeout(() => el.remove(), 3000);
}

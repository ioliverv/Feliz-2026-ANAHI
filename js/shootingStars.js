
const canvasId = 'shooting-stars-canvas';
let canvas, ctx;
let shootingStars = [];
let width, height;

class ShootingStar {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height * 0.5; // Start mostly in top half
        this.len = Math.random() * 80 + 10;
        this.speed = Math.random() * 10 + 6;
        this.size = Math.random() * 1 + 0.1;
        // Shooting angle: mostly diagonal down-right or down-left
        // Let's randomize between -45 (left) and 45 (right) degrees relative to vertical?
        // Actually shooting stars usually go across. Let's say top-left to bottom-right mostly.
        this.angle = Math.PI / 4; // 45 degrees

        // Randomize speed and length a bit more
        this.dx = this.speed * Math.cos(this.angle);
        this.dy = this.speed * Math.sin(this.angle);

        this.life = 0;
        this.waitTime = Math.random() * 500; // wait before shooting
        this.active = false;
    }

    update() {
        if (this.waitTime > 0) {
            this.waitTime--;
            return;
        }

        this.active = true;
        this.x += this.dx;
        this.y += this.dy;
        this.life++;

        // Reset if out of bounds
        if (this.x > width + this.len || this.y > height + this.len) {
            this.reset();
        }
    }

    draw() {
        if (!this.active) return;

        ctx.save();
        ctx.globalAlpha = Math.random();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = this.size;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.len * Math.cos(this.angle), this.y - this.len * Math.sin(this.angle));
        ctx.stroke();
        ctx.restore();
    }
}

export function initShootingStars() {
    // Create canvas if it doesn't exist
    if (!document.getElementById(canvasId)) {
        canvas = document.createElement('canvas');
        canvas.id = canvasId;
        document.body.prepend(canvas); // Put it at the very start to be background
    } else {
        canvas = document.getElementById(canvasId);
    }

    ctx = canvas.getContext('2d');

    resize();
    window.addEventListener('resize', resize);

    // Create a few shooting stars
    for (let i = 0; i < 3; i++) {
        shootingStars.push(new ShootingStar());
    }

    animate();
}

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}

function animate() {
    ctx.clearRect(0, 0, width, height);

    // Chance to spawn a new one if we have few active? 
    // Actually the class manages its own reset/wait.

    shootingStars.forEach(star => {
        star.update();
        star.draw();
    });

    requestAnimationFrame(animate);
}

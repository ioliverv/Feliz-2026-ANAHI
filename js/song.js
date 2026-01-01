import { initBackgroundStars } from './stars.js';
import { initFireworks, startFireworks, setIntensity } from './fireworks.js';

// --- 1. SHOOTING STARS LOGIC (Simplified) ---
const initShootingStars = () => {
    const canvas = document.createElement('canvas');
    canvas.id = 'shooting-stars-canvas';
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    let w, h;

    const resize = () => { w = window.innerWidth; h = window.innerHeight; canvas.width = w; canvas.height = h; };
    window.addEventListener('resize', resize);
    resize();

    const stars = [];
    class Star {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * w; this.y = Math.random() * h * 0.5;
            this.len = Math.random() * 80 + 10; this.speed = Math.random() * 10 + 6;
            this.size = Math.random() * 1 + 0.1; this.waitTime = Math.random() * 500;
            this.active = false; this.angle = Math.PI / 4;
        }
        update() {
            if (this.waitTime-- > 0) return;
            this.active = true; this.x += this.speed; this.y += this.speed;
            if (this.x > w + this.len || this.y > h + this.len) this.reset();
        }
        draw() {
            if (!this.active) return;
            ctx.save(); ctx.globalAlpha = Math.random(); ctx.strokeStyle = '#fff';
            ctx.lineWidth = this.size; ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x - this.len, this.y - this.len);
            ctx.stroke(); ctx.restore();
        }
    }
    for (let i = 0; i < 3; i++) stars.push(new Star());

    const animate = () => {
        ctx.clearRect(0, 0, w, h);
        stars.forEach(s => { s.update(); s.draw(); });
        requestAnimationFrame(animate);
    };
    animate();
};

// --- LYRICS DATA ---
const lyricsData = [
    { time: 7, text: "I hope you're having a really lovely time\n(Espero que la estés pasando muy bonito 💛)" },
    { time: 10, text: "This is for you, made especially thinking of you\n(Esto es especialmente para ti ✨)" },
    { time: 12, text: "I hope this brings a smile to your face\n(Para sacarte una sonrisa 🤗)" },
    { time: 15, text: "Talk, let's have conversations in the dark\n(Hablemos, tengamos conversaciones en la oscuridad)" },
    { time: 21, text: "World is sleeping, I'm awake with you\n(El mundo duerme, yo estoy despierto contigo)" },
    { time: 26, text: "With you\n(Contigo)" },
    { time: 31, text: "Watch movies that we've both already seen\n(Mirar películas que ambos ya hemos visto)" },
    { time: 36, text: "I ain't even looking at the screen, it's true\n(Ni siquiera estoy mirando la pantalla, es verdad)" },
    { time: 41, text: "I got my eyes on you\n(Tengo mis ojos puestos en ti)" },
    { time: 45, text: "And you say that you're not worthy\n(Y dices que no lo vales)" },
    { time: 49, text: "You get hung up on your flaws\n(Te obsesionas con tus defectos)" },
    { time: 53, text: "Well, in my eyes, you are perfect as you are\n(Bueno, en mis ojos, eres perfecta tal como eres)" },
    { time: 61, text: "I won't ever try to change you, change you\n(Nunca intentaré cambiarte, cambiarte)" },
    { time: 65, text: "I will always want the same you, same you\n(Siempre querré lo mismo de ti, lo mismo de ti)" },
    { time: 69, text: "Swear on everything I pray to\n(Juro por todo a lo que rezo)" },
    { time: 72, text: "That I won't break your heart\n(Que no te romperé el corazón)" },
    { time: 76, text: "I'll be there when you get lonely, lonely\n(Estaré allí cuando te sientas sola, sola)" },
    { time: 80, text: "Keep the secrets that you told me, told me\n(Guardaré los secretos que me contaste)" },
    { time: 84, text: "And your love is all you owe me\n(Y tu amor es todo lo que me debes)" },
    { time: 87, text: "And I won't break your heart\n(Y no te romperé el corazón)" },
    { time: 95, text: "On Sunday mornings we sleep in until noon\n(Los domingos por la mañana dormimos hasta el mediodía)" },
    { time: 100, text: "Well, I could sleep forever next to you\n(Bueno, podría dormir para siempre junto a ti)" },
    { time: 105, text: "Next to you\n(Junto a ti)" },
    { time: 109, text: "And we, we got places we both gotta be\n(Y tenemos lugares donde ambos tenemos que estar)" },
    { time: 116, text: "But there ain't nothing I would rather do\n(Pero no hay nada que prefiera hacer)" },
    { time: 121, text: "Than blow off all my plans for you\n(Que cancelar todos mis planes por ti)" },
    { time: 124, text: "And you say that you're not worthy\n(Y dices que no lo vales)" },
    { time: 129, text: "And get hung up on your flaws\n(Y te obsesionas con tus defectos)" },
    { time: 133, text: "But in my eyes you are perfect as you are\n(Pero en mis ojos eres perfecta tal como eres)" },
    { time: 138, text: "As you are\n(Tal como eres)" },
    { time: 140, text: "I won't ever try to change you, change you\n(Nunca intentaré cambiarte, cambiarte)" },
    { time: 145, text: "I will always want the same you, same you\n(Siempre querré lo mismo de ti, lo mismo de ti)" },
    { time: 149, text: "Swear on everything I pray to\n(Juro por todo a lo que rezo)" },
    { time: 152, text: "That I won't break your heart\n(Que no te romperé el corazón)" },
    { time: 155, text: "I'll be there when you get lonely, lonely\n(Estaré allí cuando te sientas sola, sola)" },
    { time: 160, text: "Keep the secrets that you told me, told me\n(Guardaré los secretos que me contaste)" },
    { time: 163, text: "And your love is all you owe me\n(Y tu amor es todo lo que me debes)" },
    { time: 166, text: "And I won't break your heart\n(Y no te romperé el corazón)" },
    { time: 171, text: "When no one seems to notice\n(Cuando nadie parece notarlo)" },
    { time: 175, text: "And your days they seem so hard\n(Y tus días parecen tan difíciles)" },
    { time: 179, text: "My darling, you should know this\n(Mi amor, debes saber esto)" },
    { time: 183, text: "My love is everywhere you are\n(Mi amor está donde quiera que estés)" },
    { time: 188, text: "I won't ever try to change you, change you\n(Nunca intentaré cambiarte, cambiarte)" },
    { time: 192, text: "I will always want the same you, same you\n(Siempre querré lo mismo de ti, lo mismo de ti)" },
    { time: 195, text: "Swear on everything I pray to\n(Juro por todo a lo que rezo)" },
    { time: 199, text: "That I won't break your heart\n(Que no te romperé el corazón)" },
    { time: 203, text: "I'll be there when you get lonely, lonely\n(Estaré allí cuando te sientas sola, sola)" },
    { time: 206, text: "Keep the secrets that you told me, told me\n(Guardaré los secretos que me dijistes, me dijistes)" },
    { time: 210, text: "And your love is all you owe me\n(Y tu amor es todo lo que me debes)" },
    { time: 213, text: "And I won't break your heart\n(Y yo no romperé tu corazón)" },
    { time: 217, text: "With lots of love and made just for you 🥂\n(Con mucho cariño y hecho solo para ti 🥂 ANAHI 💛)" },
    { time: 229, text: "I won't break your heart\n(No romperé tu corazón)" }
];

let lyricContainer;
let currentLyricIndex = -1;
let syncInterval;
let finaleTriggered = false;

function initLyrics() {
    if (!document.getElementById('lyrics-overlay')) {
        lyricContainer = document.createElement('div');
        lyricContainer.id = 'lyrics-overlay';
        lyricContainer.className = 'hidden';
        document.body.appendChild(lyricContainer);
    } else {
        lyricContainer = document.getElementById('lyrics-overlay');
    }
}

function startLyricsFlow() {
    if (lyricContainer) {
        lyricContainer.classList.remove('hidden');
        lyricContainer.classList.add('visible');
    }

    // High precision loop
    const audio = document.getElementById('bg-music');

    const loop = () => {
        // Update first
        updateLyrics(audio.currentTime);

        if (audio.paused || audio.ended) {
            cancelAnimationFrame(syncInterval);
            return;
        }
        syncInterval = requestAnimationFrame(loop);
    };
    cancelAnimationFrame(syncInterval);
    syncInterval = requestAnimationFrame(loop);
}

function updateLyrics(time) {
    // FINALE CHECK (335s)
    if (time >= 335 && !finaleTriggered) {
        finaleTriggered = true;
        showFinale();
        return;
    }

    const FADE_OFFSET = 0;

    let activeIndex = -1;
    for (let i = 0; i < lyricsData.length; i++) {
        if (time >= lyricsData[i].time - FADE_OFFSET) {
            activeIndex = i;
        } else {
            break;
        }
    }

    if (activeIndex !== currentLyricIndex) {
        currentLyricIndex = activeIndex;
        if (currentLyricIndex !== -1) {
            displayLyric(lyricsData[currentLyricIndex].text);
        }
    }
}

function showFinale() {
    if (!lyricContainer) return;

    const allLines = lyricContainer.querySelectorAll('.lyric-line');
    allLines.forEach(line => {
        line.classList.add('exit');
        setTimeout(() => line.remove(), 1000);
    });

    const finaleDiv = document.createElement('div');
    finaleDiv.className = 'lyric-line enter';
    finaleDiv.style.flexDirection = 'column';
    finaleDiv.style.gap = '2rem';

    finaleDiv.innerHTML = `
        <div class="lyric-float-wrapper">
            <div class="lyric-es" style="font-size: 3.5rem; text-align: center;">
                FELIZ AÑO NUEVO 💫2026 💛 ANAHI 💛
            </div>
        </div>
        <div style="opacity: 0; animation: fadeIn 2s ease forwards 2s;">
            <button id="restart-journey-btn" class="glow-button" style="font-size: 1.2rem; padding: 1rem 3rem; pointer-events: auto; cursor: pointer;">
                ¿Empezamos de nuevo?✨
            </button>
        </div>
    `;

    lyricContainer.appendChild(finaleDiv);

    requestAnimationFrame(() => {
        finaleDiv.offsetHeight;
        finaleDiv.classList.remove('enter');
        finaleDiv.classList.add('active');
    });

    setTimeout(() => {
        const btn = document.getElementById('restart-journey-btn');
        if (btn) {
            btn.addEventListener('click', () => {
                window.location.href = 'index.html';
            });
        }
    }, 100);
}

function displayLyric(text) {
    if (!lyricContainer) return;

    const allLines = lyricContainer.querySelectorAll('.lyric-line');
    allLines.forEach(line => {
        line.classList.remove('active');
        line.classList.remove('enter');
        line.classList.add('exit');
        setTimeout(() => line.remove(), 1000);
    });

    const parts = text.split('\n');
    const englishText = parts[0];
    const spanishText = parts.length > 1 ? parts[1].replace(/[()]/g, '') : '';

    const span = document.createElement('div');
    span.className = 'lyric-line enter';

    span.innerHTML = `
        <div class="lyric-float-wrapper">
            <div class="lyric-es">${spanishText}</div>
            <div class="lyric-en">${englishText}</div>
        </div>
    `;

    lyricContainer.appendChild(span);

    requestAnimationFrame(() => {
        span.offsetHeight;
        span.classList.remove('enter');
        span.classList.add('active');
    });
}

// --- MAIN INITIALIZATION ---
export function initSongPage() {
    const audio = document.getElementById('bg-music');

    // 1. Init Standard Stars
    initBackgroundStars();

    // 2. Extra atmosphere
    initShootingStars();
    initLyrics();

    // 3. Fireworks
    initFireworks();
    startFireworks();
    setIntensity('low');

    // Auto-play logic
    const playSong = () => {
        audio.play().then(() => {
            startLyricsFlow();
        }).catch(e => {
            console.log("Autoplay blocked, waiting for interaction");
            document.body.addEventListener('click', () => {
                audio.play();
                startLyricsFlow();
            }, { once: true });
        });
    };

    // Ensure finale triggers on end
    audio.addEventListener('ended', () => {
        if (!finaleTriggered) {
            finaleTriggered = true;
            showFinale();
        }
    });

    // Attempt play immediately
    setTimeout(playSong, 500);
}

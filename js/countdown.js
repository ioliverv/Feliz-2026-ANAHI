import { playMusic } from './audio.js';
import { startFireworks, launchMassiveFireworks, stopFireworks, forceStopFireworks, setIntensity } from './fireworks.js';
import { initStars } from './stars.js';
import { initTypewriter } from './typewriter.js';

export function initCountdown() {
    const startCountBtn = document.getElementById('start-count-btn');
    const timerDisplay = document.getElementById('timer');
    const digitContainer = document.getElementById('last-digit-container');
    const mainContainer = document.querySelector('.countdown-container');
    let countdownValue = 10;

    if (!startCountBtn) return;

    startCountBtn.addEventListener('click', () => {
        startCountBtn.style.display = 'none';
        playMusic();

        const countdownInterval = setInterval(() => {
            countdownValue--;
            timerDisplay.textContent = `00:00:0${countdownValue}`;
            if (countdownValue <= 0) {
                clearInterval(countdownInterval);
                timerDisplay.textContent = "";
                triggerNewYearAnimation(mainContainer, digitContainer);
            }
        }, 1000);
    });
}


function triggerNewYearAnimation(mainContainer, digitContainer) {
    mainContainer.classList.add('animate-rope-drop');
    setTimeout(() => {
        mainContainer.classList.add('animate-pull-up');
        setTimeout(() => {
            digitContainer.classList.add('drop-in');
            startFireworks();
            launchMassiveFireworks();

            // Auto-transition to Stars after 10 seconds (allowing fireworks to play out)
            setTimeout(transitionToStars, 10000);
        }, 600);
    }, 800);
}

function transitionToStars() {
    // FORCE STOP FIREWORKS to allow smooth scroll animation
    // Keep fireworks running but low intensity for ambience
    setIntensity('low');
    startFireworks(); // Ensure they are running

    const currentPhase = document.getElementById('phase-countdown');
    const nextPhase = document.getElementById('phase-scroll');

    currentPhase.classList.add('hidden');
    currentPhase.classList.remove('active');

    nextPhase.classList.remove('hidden');

    // Trigger reflow
    void nextPhase.offsetWidth;

    nextPhase.classList.add('active');

    // Start typewriter effect for the letter
    setTimeout(() => {
        initTypewriter();
    }, 500);

    // Fireworks continue (as requested previously, or tapered off by naturally stopping launch)
}


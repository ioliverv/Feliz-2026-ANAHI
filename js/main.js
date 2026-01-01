import { initCountdown } from './countdown.js';
import { initFireworks } from './fireworks.js';
import { initBackgroundStars, initStars } from './stars.js';
import { initShootingStars } from './shootingStars.js';
import { initCards } from './cards.js';
import { initTypewriter } from './typewriter.js';

document.addEventListener('DOMContentLoaded', () => {
    initFireworks();
    initBackgroundStars();
    initShootingStars();
    initCountdown();
    initCards();

    // Scroll Phase Transition with roll-up and comet exit animation
    const scrollBtn = document.getElementById('scroll-next-btn');
    if (scrollBtn) {
        scrollBtn.onclick = () => {
            console.log('Scroll button clicked - starting comet exit animation');
            const currentPhase = document.getElementById('phase-scroll');
            const nextPhase = document.getElementById('phase-cards');

            if (currentPhase) {
                // Start exit animation
                currentPhase.classList.add('exiting');
                console.log('Added exiting class to trigger smooth fade animation');

                // After animation completes, hide scroll phase and show next phase
                setTimeout(() => {
                    currentPhase.classList.remove('active');
                    currentPhase.classList.remove('exiting');
                    currentPhase.classList.add('hidden');
                    console.log('Scroll phase hidden');

                    if (nextPhase) {
                        nextPhase.classList.remove('hidden');
                        void nextPhase.offsetWidth;
                        nextPhase.classList.add('active');
                        console.log('Cards phase activated');
                    }
                }, 2800); // Wait for animations to complete (1.5s roll up + 1.2s delay for fade)
            }
        };
        console.log('Scroll button click handler registered');
    } else {
        console.warn('Scroll button not found');
    }

    // Restart Logic
    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            window.location.reload(); // Simple full reload is cleanest to reset all canvas states and variables
        });
    }
});

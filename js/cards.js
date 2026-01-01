
export function initCards() {
    // Add click event to all cards
    const cards = document.querySelectorAll('.flip-card');
    cards.forEach(card => {
        card.addEventListener('click', function () {
            const inner = this.querySelector('.flip-card-inner');

            // Check if already flipped to toggle back immediately or animate?
            // Let's assume zoom is primarily for the "reveal".

            // Simple flip toggle
            this.classList.toggle('flipped');
        });

        // Clone icon to back if not already there
        const frontIcon = card.querySelector('.flip-card-front .card-icon');
        const back = card.querySelector('.flip-card-back');
        if (frontIcon && back && !back.querySelector('.card-icon')) {
            const backIcon = frontIcon.cloneNode(true);
            backIcon.style.marginBottom = '1rem'; // spacing
            backIcon.style.fontSize = '3rem'; // slightly smaller? or same
            back.insertBefore(backIcon, back.firstChild);
        }
    });

    // Final Button Logic
    const finalBtn = document.getElementById('final-btn');
    if (finalBtn) {
        finalBtn.onclick = () => {
            const currentPhase = document.getElementById('phase-cards');
            const nextPhase = document.getElementById('phase-stars');

            currentPhase.classList.remove('active');
            currentPhase.classList.add('hidden');

            nextPhase.classList.remove('hidden');
            // Trigger reflow
            void nextPhase.offsetWidth;
            nextPhase.classList.add('active');

            // Initialize stars
            import('./stars.js').then(module => {
                module.initStars();
            });
        };
    }
}

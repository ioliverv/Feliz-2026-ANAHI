// Replaces canvas particle text with DOM-based Cinematic Blur effect

export function initParticleText(message, onComplete) {
    // 1. Clean up canvas if it exists (we won't use it)
    const canvas = document.getElementById('particle-text-canvas');
    if (canvas) canvas.style.display = 'none';

    // 2. Get Container
    const container = document.getElementById('particle-text-container');
    if (!container) return;

    // Clear previous if any
    const existing = container.querySelector('.cinematic-blur-container');
    if (existing) existing.remove();

    // 3. Create Text Structure
    const textContainer = document.createElement('div');
    textContainer.className = 'cinematic-blur-container';

    // Split message by newlines
    const lines = message.split('\n');

    lines.forEach((lineText, index) => {
        const lineEl = document.createElement('span');
        lineEl.className = 'cinematic-line';
        lineEl.textContent = lineText;
        textContainer.appendChild(lineEl);
    });

    container.appendChild(textContainer);

    // 4. Trigger Animations (Staggered)
    const lineElements = textContainer.querySelectorAll('.cinematic-line');

    lineElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, index * 800 + 500); // 500ms initial delay, 800ms stagger
    });

    // 5. Handle "Next Step" (Button Appear)
    // Wait for last animation + buffer
    const totalTime = (lines.length * 800) + 2500;

    setTimeout(() => {
        const restartContainer = document.getElementById('restart-container');
        const songBtn = document.getElementById('song-btn');

        if (restartContainer) {
            restartContainer.style.display = 'block';
            restartContainer.classList.add('visible');
        }

        if (songBtn) {
            songBtn.style.display = 'inline-block';
            songBtn.style.visibility = 'visible';
            songBtn.style.opacity = '1';
        }

        if (onComplete) onComplete();

        // Optional: Increase firework intensity slightly for atmosphere
        import('./fireworks.js').then(fw => fw.setIntensity('medium'));

    }, totalTime);
}

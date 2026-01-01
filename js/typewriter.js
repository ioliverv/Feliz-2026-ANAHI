
const TYPING_SPEED = 25; // Target ms per character (lower is faster)

export function initTypewriter() {
    const scrollContent = document.querySelector('.scroll-content');
    if (!scrollContent) return;

    const paragraphs = Array.from(scrollContent.querySelectorAll('p'));
    const signature = scrollContent.querySelector('.scroll-signature');
    const nextBtn = document.getElementById('scroll-next-btn');

    // Emojis for decoration: Cups 🥂, Stars ⭐/🌟, Hearts ❤️/💖
    const emojis = ['🥂', '⭐', '🌟', '❤️', '💖', '🥂', '✨'];

    function spawnDecorations() {
        // We append to scroll-body (parent) so they stay fixed on the paper while text scrolls
        const scrollBody = document.querySelector('.scroll-body');
        if (!scrollBody) return;

        // Fixed positions for "corners and center" feel + some randoms
        // Format: [top%, left%]
        const positions = [
            [5, 5], [5, 90],   // Top corners
            [95, 5], [95, 90], // Bottom corners
            [45, 10], [55, 85], // Mid-sides
            [20, 80], [75, 15], // Random filler
            [15, 20], [80, 70]
        ];

        positions.forEach(pos => {
            const emoji = document.createElement('span');
            emoji.classList.add('permanent-emoji');

            // Pick random emoji
            emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];

            emoji.style.top = pos[0] + '%';
            emoji.style.left = pos[1] + '%';

            // Randomize size and animation speed for variety
            emoji.style.fontSize = (Math.random() * 1.5 + 1.2) + 'rem'; // 1.2rem - 2.7rem
            emoji.style.animationDuration = `2s, ${Math.random() * 2 + 2}s`; // Entry duration, Pulse duration

            scrollBody.appendChild(emoji);
        });
    }

    // Initialize: Hide content
    paragraphs.forEach(p => {
        p.dataset.text = p.innerText;
        p.innerText = '';
        p.style.opacity = '1';
    });

    if (signature) signature.style.opacity = '0';
    if (nextBtn) {
        nextBtn.style.opacity = '0';
        nextBtn.style.pointerEvents = 'none';
        nextBtn.classList.remove('show');
    }

    let currentParagraphIndex = 0;

    // WAIT for CSS animation: 0.5s delay + 2.5s duration + 1.0s PAUSE = 4000ms
    setTimeout(() => {
        startTypingLoop();
        // Add permanent decorations
        spawnDecorations();
    }, 4000);

    // --- High Performance Typing Engine ---

    let lastTime = 0;
    let charAccumulator = 0;
    let isTyping = true;
    let currentP = null;
    let currentText = '';
    let charIndex = 0;
    let animationFrameId = null;

    function startTypingLoop() {
        if (currentParagraphIndex >= paragraphs.length) {
            showSignatureAndButton();
            return;
        }

        // Setup first paragraph
        currentP = paragraphs[currentParagraphIndex];
        currentText = currentP.dataset.text;
        currentP.classList.add('typing');
        charIndex = 0;

        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(gameLoop);
    }

    function gameLoop(currentTime) {
        if (!isTyping) return;

        const deltaTime = currentTime - lastTime;
        lastTime = currentTime;

        // Cap deltaTime to prevent huge jumps if tab was inactive
        const safeDelta = Math.min(deltaTime, 100);

        charAccumulator += safeDelta;

        let charsTypedThisFrame = 0;

        // Process characters based on accumulated time
        while (charAccumulator >= TYPING_SPEED) {
            charAccumulator -= TYPING_SPEED;

            if (charIndex < currentText.length) {
                currentP.textContent += currentText.charAt(charIndex);
                charIndex++;
                charsTypedThisFrame++;
            } else {
                // Paragraph finished
                finishParagraph();
                return; // Stop processing this frame, wait for next paragraph delay
            }
        }

        // SMART AUTO-SCROLL: Only check once per frame if we verified typed something
        if (charsTypedThisFrame > 0) {
            // Buffer of 150px to allow reading history without snapping back repeatedly
            const distanceToBottom = scrollContent.scrollHeight - scrollContent.scrollTop - scrollContent.clientHeight;
            if (distanceToBottom < 150) {
                scrollContent.scrollTop = scrollContent.scrollHeight;
            }
        }

        animationFrameId = requestAnimationFrame(gameLoop);
    }

    function finishParagraph() {
        if (currentP) currentP.classList.remove('typing');

        currentParagraphIndex++;

        if (currentParagraphIndex >= paragraphs.length) {
            isTyping = false;
            showSignatureAndButton();
        } else {
            // Pause between paragraphs
            cancelAnimationFrame(animationFrameId);
            setTimeout(() => {
                // Prepare next paragraph
                currentP = paragraphs[currentParagraphIndex];
                currentText = currentP.dataset.text;
                currentP.classList.add('typing');
                charIndex = 0;
                charAccumulator = 0; // Reset accumulator for fresh start
                lastTime = performance.now();

                animationFrameId = requestAnimationFrame(gameLoop);
            }, 350); // 350ms pause between paragraphs
        }
    }

    function showSignatureAndButton() {
        if (signature) {
            signature.style.transition = 'opacity 1s ease';
            signature.style.opacity = '1';
        }

        if (nextBtn) {
            setTimeout(() => {
                nextBtn.classList.add('show');
                nextBtn.style.opacity = '1';
                nextBtn.style.pointerEvents = 'auto';

                // Final scroll to show button
                scrollContent.scrollTo({
                    top: scrollContent.scrollHeight,
                    behavior: 'smooth'
                });
            }, 800);
        }
    }
}

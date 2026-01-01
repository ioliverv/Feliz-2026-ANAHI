let isPlaying = false;
const bgMusic = document.getElementById('bg-music');

export function playMusic(fadeIn = false) {
    if (!isPlaying && bgMusic) {
        bgMusic.volume = fadeIn ? 0 : 0.5; // Start at 0 if fade-in requested
        bgMusic.play()
            .then(() => {
                console.log("Music started successfully");
                isPlaying = true;
                if (fadeIn) {
                    // Fade in over 3 seconds
                    let vol = 0;
                    const interval = setInterval(() => {
                        vol += 0.05;
                        if (vol >= 1.0) { // Target volume 100% for finale
                            vol = 1.0;
                            clearInterval(interval);
                        }
                        bgMusic.volume = vol;
                    }, 150);
                }
            })
            .catch(e => console.warn("Audio playback failed (interaction required?):", e));
    }
}

export function stopMusic() {
    if (bgMusic) {
        bgMusic.pause();
        bgMusic.currentTime = 0;
        isPlaying = false;
    }
}

export function changeTrack(src) {
    if (bgMusic) {
        stopMusic();
        const source = bgMusic.querySelector('source');
        if (source) {
            source.src = src;
            bgMusic.load(); // Reload audio element with new source
        }
    }
}

export function initAudio() {
    // Just ensuring element exists, logic is mostly in playMusic called by interactions
}

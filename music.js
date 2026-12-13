const MusicV7 = (() => {

    const audio = new Audio("./music.mp3");

    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = "auto";

    function start() {
        if (!audio.paused) return;

        audio.play().catch(() => {});
    }

    function stop() {
        audio.pause();
    }

    function volume(value) {
        audio.volume = Math.max(0, Math.min(1, value));
    }

    return { start, stop, volume };

})();

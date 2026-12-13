const MusicV7 = (() => {
    let ctx, master, timer;
    let enabled = false;
    let step = 0;

    const chords = [
        [261.63, 329.63, 392, 523.25],
        [220, 261.63, 329.63, 440],
        [174.61, 220, 261.63, 349.23],
        [196, 246.94, 293.66, 392]
    ];

    function note(freq, start, duration, volume, type) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = type;
        osc.frequency.value = freq;

        filter.type = "lowpass";
        filter.frequency.value = 1800;

        gain.gain.setValueAtTime(.0001, start);
        gain.gain.exponentialRampToValueAtTime(
            volume, start + .35
        );
        gain.gain.exponentialRampToValueAtTime(
            .0001, start + duration
        );

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(master);

        osc.start(start);
        osc.stop(start + duration + .1);
    }

    function play() {
        if (!enabled || !ctx) return;

        const chord = chords[step % chords.length];
        const t = ctx.currentTime + .1;

        chord.forEach(freq => {
            note(freq, t, 5.5, .025, "sine");
        });

        chord.forEach((freq, i) => {
            note(
                freq * 2,
                t + i * .85,
                2.5,
                .018,
                "triangle"
            );
        });

        note(chord[0] / 2, t, 5, .035, "sine");

        step++;
    }

    async function start() {
        if (enabled) return;

        try {
            if (!ctx) {
                ctx = new (
                    window.AudioContext ||
                    window.webkitAudioContext
                )();

                master = ctx.createGain();
                master.gain.value = .35;
                master.connect(ctx.destination);
            }

            await ctx.resume();

            enabled = true;
            master.gain.setTargetAtTime(
                .35, ctx.currentTime, .5
            );

            play();
            timer = setInterval(play, 5000);

        } catch (e) {
            console.warn("Music:", e);
        }
    }

    function stop() {
        enabled = false;
        clearInterval(timer);

        if (ctx && master) {
            master.gain.setTargetAtTime(
                0, ctx.currentTime, .2
            );
        }
    }

    function volume(value) {
        if (master) {
            master.gain.value =
                Math.max(0, Math.min(1, value));
        }
    }

    return { start, stop, volume };
})();

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicToggle({ audioRef }) {
    const [playing, setPlaying] = useState(() => {
        const a = audioRef?.current;
        return Boolean(a && !a.paused && !a.muted);
    });

    useEffect(() => {
        const a = audioRef?.current;
        if (!a) return undefined;
        const sync = () => setPlaying(!a.paused && !a.muted);
        sync();
        a.addEventListener("play", sync);
        a.addEventListener("pause", sync);
        a.addEventListener("volumechange", sync);
        a.addEventListener("ended", sync);
        return () => {
            a.removeEventListener("play", sync);
            a.removeEventListener("pause", sync);
            a.removeEventListener("volumechange", sync);
            a.removeEventListener("ended", sync);
        };
    }, [audioRef]);

    const toggle = () => {
        const a = audioRef?.current;
        if (!a) return;
        if (!a.paused && !a.muted) {
            a.pause();
            setPlaying(false);
        } else {
            a.muted = false;
            a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        }
    };

    return (
        <motion.button
            type="button"
            data-testid="music-toggle"
            aria-label={playing ? "Mute music" : "Unmute music"}
            title={playing ? "Mute music" : "Unmute music"}
            aria-pressed={!playing}
            onClick={toggle}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            className="music-toggle"
        >
            <span className={`vinyl ${playing ? "spinning" : ""}`}>
                {playing ? <Volume2 size={17} /> : <VolumeX size={17} />}
            </span>
        </motion.button>
    );
}

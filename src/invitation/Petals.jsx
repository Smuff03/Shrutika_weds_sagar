import { useMemo } from "react";

export default function Petals({ count = 10 }) {
    const petals = useMemo(
        () =>
            Array.from({ length: count }, (_, i) => {
                const duration = 9 + Math.random() * 7;
                return {
                    id: i,
                    left: Math.random() * 96,
                    delay: -(Math.random() * duration),
                    duration,
                    size: 16 + Math.random() * 14,
                    drift: Math.random() * 70 - 35,
                };
            }),
        [count]
    );
    return (
        <div className="petals-overlay" aria-hidden="true" data-testid="petals-overlay">
            {petals.map((p) => (
                <img
                    key={p.id}
                    src="/images/petal.png"
                    alt=""
                    draggable={false}
                    className="petal"
                    style={{
                        left: `${p.left}%`,
                        width: p.size,
                        height: "auto",
                        animationDuration: `${p.duration}s`,
                        animationDelay: `${p.delay}s`,
                        "--drift": `${p.drift}px`,
                    }}
                />
            ))}
        </div>
    );
}

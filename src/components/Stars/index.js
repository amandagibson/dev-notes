import styles from "./styles.module.css";

// Seeded random numbers, so the server-rendered HTML and the browser
// draw the same sky (no hydration mismatch, no jumping stars).
function seeded(seed) {
  return () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
}

const rnd = seeded(7);

const STARS = Array.from({ length: 110 }, () => ({
  left: rnd() * 100,
  top: rnd() * 100,
  size: rnd() < 0.85 ? 2 : 3,
  opacity: 0.5 + rnd() * 0.5,
  duration: 2 + rnd() * 3,
  delay: -rnd() * 3,
}));

const SPARKLES = [
  [8, 18],
  [86, 30],
  [14, 78],
  [92, 72],
  [60, 10],
  [36, 88],
].map(([left, top]) => ({ left, top, duration: 3 + rnd() * 2 }));

/** Twinkling pixel stars and a few sparkles; fills its positioned parent. */
export default function Stars() {
  return (
    <div className={styles.sky} aria-hidden="true">
      {STARS.map((s, i) => (
        <span
          key={i}
          className={styles.star}
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className={styles.sparkle}
          style={{ left: `${s.left}%`, top: `${s.top}%`, animationDuration: `${s.duration}s` }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

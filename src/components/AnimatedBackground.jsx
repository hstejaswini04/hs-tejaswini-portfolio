
import { useEffect, useRef } from 'react';
import '../styles/background.css';

export default function AnimatedBackground() {
  const backgroundRef = useRef(null);

  useEffect(() => {
    const background = backgroundRef.current;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    let frame;

    const handlePointer = (event) => {
      if (reducedMotion.matches) return;

      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth) * 100;
        const y = (event.clientY / window.innerHeight) * 100;

        background.style.setProperty('--mouse-x', `${x}%`);
        background.style.setProperty('--mouse-y', `${y}%`);
      });
    };

    window.addEventListener('pointermove', handlePointer, {
      passive: true
    });

    return () => {
      window.removeEventListener('pointermove', handlePointer);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      className="ambient-background"
      aria-hidden="true"
    >

      <div className="ocean-light light-one" />
      <div className="ocean-light light-two" />
      <div className="ocean-light light-three" />

      <svg
        className="ocean-waves"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>

          <linearGradient
            id="oceanGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#9bc8de"
              stopOpacity="0.02"
            />

            <stop
              offset="50%"
              stopColor="#a9d5e9"
              stopOpacity="0.35"
            />

            <stop
              offset="100%"
              stopColor="#78abc6"
              stopOpacity="0.02"
            />
          </linearGradient>

          <filter id="waterBlur">
            <feGaussianBlur stdDeviation="24" />
          </filter>

        </defs>

        <g filter="url(#waterBlur)">

          <path
            className="water-wave wave-one"
            d="M-200 240 Q150 -100 650 180 T1650 100
               L1650 320 Q1050 470 650 300
               T-200 460 Z"
            fill="url(#oceanGradient)"
          />

          <path
            className="water-wave wave-two"
            d="M-200 650 Q250 280 750 560
               T1650 450 L1650 720
               Q1100 950 650 720
               T-200 920 Z"
            fill="url(#oceanGradient)"
          />

          <path
            className="water-wave wave-three"
            d="M1000 -200 Q350 250 1000 600
               T1600 1100"
            fill="none"
            stroke="#b1d8e9"
            strokeWidth="90"
            opacity="0.12"
          />

        </g>
      </svg>

      <div className="cursor-light" />
      <div className="ocean-overlay" />

    </div>
  );
}

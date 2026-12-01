
import '../styles/oceanDivider.css';

const wavePath = `
  M 0 50
  C 50 10, 150 10, 200 50
  S 350 90, 400 50
  S 550 10, 600 50
  S 750 90, 800 50
  S 950 10, 1000 50
  S 1150 90, 1200 50
  S 1350 10, 1400 50
  S 1550 90, 1600 50
`;

export default function OceanDivider() {
  return (
    <div
      className="ocean-divider"
      aria-hidden="true"
    >

      <div className="ocean-divider-glow" />

      <div className="ocean-wave-layer ocean-wave-first">
        <svg
          viewBox="0 0 1600 100"
          preserveAspectRatio="none"
        >
          <path d={wavePath} />
        </svg>
      </div>

      <div className="ocean-wave-layer ocean-wave-second">
        <svg
          viewBox="0 0 1600 100"
          preserveAspectRatio="none"
        >
          <path d={wavePath} />
        </svg>
      </div>

      <div className="ocean-wave-layer ocean-wave-third">
        <svg
          viewBox="0 0 1600 100"
          preserveAspectRatio="none"
        >
          <path d={wavePath} />
        </svg>
      </div>

      <div className="ocean-divider-shimmer" />

    </div>
  );
}

export default function Logo({ className = "h-9 w-9" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Agni Sparks logo"
    >
      <defs>
        <linearGradient id="agniFlame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5d78a" />
          <stop offset="55%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#ff6b35" />
        </linearGradient>
      </defs>

      <circle cx="24" cy="24" r="23" fill="#3d0a12" stroke="#d4af37" strokeWidth="1.5" />

      <g stroke="#d4af37" strokeWidth="1.6" strokeLinecap="round">
        <line x1="24" y1="4" x2="24" y2="9" />
        <line x1="24" y1="39" x2="24" y2="44" />
        <line x1="4" y1="24" x2="9" y2="24" />
        <line x1="39" y1="24" x2="44" y2="24" />
        <line x1="10.2" y1="10.2" x2="13.6" y2="13.6" />
        <line x1="34.4" y1="34.4" x2="37.8" y2="37.8" />
        <line x1="10.2" y1="37.8" x2="13.6" y2="34.4" />
        <line x1="34.4" y1="13.6" x2="37.8" y2="10.2" />
      </g>

      <path
        d="M24 12c3.6 4.4 6.6 8 6.6 12.4a6.6 6.6 0 1 1-13.2 0C17.4 20 20.4 16.4 24 12Z"
        fill="url(#agniFlame)"
      />
      <path
        d="M24 20c1.6 2.1 2.8 3.8 2.8 5.9a2.8 2.8 0 1 1-5.6 0c0-2.1 1.2-3.8 2.8-5.9Z"
        fill="#3d0a12"
        opacity="0.55"
      />
    </svg>
  );
}

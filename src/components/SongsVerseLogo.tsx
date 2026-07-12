export default function SongsVerseLogo({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="svGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      {/* Hexagonal frame - representing "verse" */}
      <path
        d="M24 3 L41 13 L41 35 L24 45 L7 35 L7 13 Z"
        stroke="url(#svGrad)"
        strokeWidth="2"
        fill="none"
      />
      {/* Sound waves inside */}
      <path
        d="M16 24 Q16 16 24 16 Q32 16 32 24 Q32 32 24 32 Q16 32 16 24"
        stroke="url(#svGrad)"
        strokeWidth="1.5"
        fill="none"
        opacity="0.4"
      />
      {/* Musical note */}
      <path
        d="M21 14 L21 28 Q21 31 18 31 Q15 31 15 28 Q15 25 18 25 Q20 25 21 26 L21 14 L31 12 L31 24 Q31 27 28 27 Q25 27 25 24 Q25 21 28 21 Q30 21 31 22 L31 12 Z"
        fill="url(#svGrad)"
      />
    </svg>
  );
}

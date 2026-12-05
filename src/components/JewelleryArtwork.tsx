import type { ArtworkKind } from '../utils/jewelleryLinks';

interface JewelleryArtworkProps {
  kind: ArtworkKind;
}

export function JewelleryArtwork({ kind }: JewelleryArtworkProps) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#241E14_0%,#111110_72%)]">
      {/* Subtle architectural corner framing lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#D4AF37]/20"
      />
      <svg
        viewBox="0 0 320 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-4/5 w-4/5 transition-transform duration-700 ease-out group-hover:scale-105"
      >
        <defs>
          <linearGradient id={`goldGrad-${kind}`} x1="0" y1="0" x2="320" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3E5BA" />
            <stop offset="45%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9A7426" />
          </linearGradient>
          <radialGradient id={`glow-${kind}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="160" cy="120" r="88" fill={`url(#glow-${kind})`} />

        {kind === 'necklaces' && (
          <g stroke={`url(#goldGrad-${kind})`} strokeLinecap="round" strokeLinejoin="round">
            <path d="M88 52 C102 126, 130 156, 160 156 C190 156, 218 126, 232 52" strokeWidth="2.2" />
            <path d="M98 56 C112 118, 134 142, 160 142 C186 142, 208 118, 222 56" strokeWidth="1.2" opacity="0.7" />
            {[114, 128, 143, 160, 177, 192, 206].map((x, idx) => {
              const offset = Math.abs(idx - 3);
              const y = 158 - offset * 8;
              return <circle key={x} cx={x} cy={y} r={idx === 3 ? 4.5 : 3} strokeWidth="1.5" fill="#181510" />;
            })}
            <path d="M160 163 L172 182 L160 202 L148 182 Z" strokeWidth="1.8" fill="#1E1912" />
            <path d="M160 169 L166 182 L160 195 L154 182 Z" strokeWidth="1.2" fill="#F3E5BA" fillOpacity="0.25" />
            <circle cx="160" cy="210" r="3" strokeWidth="1.5" />
          </g>
        )}

        {kind === 'rings' && (
          <g stroke={`url(#goldGrad-${kind})`} strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="160" cy="146" rx="54" ry="38" strokeWidth="3.5" />
            <ellipse cx="160" cy="146" rx="46" ry="31" strokeWidth="1.2" opacity="0.65" />
            {/* Prong setting */}
            <path d="M142 110 L148 92 L172 92 L178 110" strokeWidth="1.8" />
            {/* Solitaire diamond silhouette */}
            <polygon
              points="160,54 186,74 176,94 144,94 134,74"
              strokeWidth="2"
              fill="#F3E5BA"
              fillOpacity="0.14"
            />
            <path d="M134 74 H186 M144 94 L160 54 L176 94 M147 64 L160 94 L173 64" strokeWidth="1.1" opacity="0.85" />
            {/* Accent halo dots */}
            <circle cx="116" cy="126" r="2.2" fill="#E7D39F" />
            <circle cx="204" cy="126" r="2.2" fill="#E7D39F" />
          </g>
        )}

        {kind === 'earrings' && (
          <g stroke={`url(#goldGrad-${kind})`} strokeLinecap="round" strokeLinejoin="round">
            {/* Left chandbali */}
            <circle cx="114" cy="68" r="10" strokeWidth="1.8" />
            <circle cx="114" cy="68" r="4" strokeWidth="1.2" />
            <path d="M90 112 A28 28 0 1 0 138 112 A20 20 0 1 1 90 112 Z" strokeWidth="2" fill="#F3E5BA" fillOpacity="0.1" />
            <circle cx="114" cy="108" r="6" strokeWidth="1.5" />
            {[98, 108, 114, 120, 130].map((x, idx) => (
              <g key={`l-${x}`}>
                <line x1={x} y1={136 + (idx === 2 ? 4 : 0)} x2={x} y2={150 + (idx === 2 ? 6 : 0)} strokeWidth="1.2" />
                <circle cx={x} cy={154 + (idx === 2 ? 6 : 0)} r="2.5" strokeWidth="1.2" fill="#E7D39F" fillOpacity="0.35" />
              </g>
            ))}

            {/* Right chandbali */}
            <circle cx="206" cy="68" r="10" strokeWidth="1.8" />
            <circle cx="206" cy="68" r="4" strokeWidth="1.2" />
            <path d="M182 112 A28 28 0 1 0 230 112 A20 20 0 1 1 182 112 Z" strokeWidth="2" fill="#F3E5BA" fillOpacity="0.1" />
            <circle cx="206" cy="108" r="6" strokeWidth="1.5" />
            {[190, 200, 206, 212, 222].map((x, idx) => (
              <g key={`r-${x}`}>
                <line x1={x} y1={136 + (idx === 2 ? 4 : 0)} x2={x} y2={150 + (idx === 2 ? 6 : 0)} strokeWidth="1.2" />
                <circle cx={x} cy={154 + (idx === 2 ? 6 : 0)} r="2.5" strokeWidth="1.2" fill="#E7D39F" fillOpacity="0.35" />
              </g>
            ))}
          </g>
        )}

        {kind === 'bangles' && (
          <g stroke={`url(#goldGrad-${kind})`} strokeLinecap="round" strokeLinejoin="round">
            {/* Layered stacked kadas */}
            <ellipse cx="146" cy="112" rx="64" ry="38" transform="rotate(-12 146 112)" strokeWidth="4" />
            <ellipse cx="146" cy="112" rx="56" ry="31" transform="rotate(-12 146 112)" strokeWidth="1.2" opacity="0.7" />

            <ellipse cx="172" cy="134" rx="64" ry="38" transform="rotate(-8 172 134)" strokeWidth="5.5" />
            <ellipse
              cx="172"
              cy="134"
              rx="55"
              ry="31"
              transform="rotate(-8 172 134)"
              strokeWidth="1.4"
              strokeDasharray="3 5"
            />
            {/* Engraved clasp motif */}
            <circle cx="222" cy="118" r="5" fill="#181510" strokeWidth="1.8" />
            <circle cx="222" cy="118" r="2" fill="#F3E5BA" />
          </g>
        )}
      </svg>
    </div>
  );
}

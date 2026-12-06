import './SectionDivider.css';

export default function SectionDivider({ align = 'right' }) {
  return (
    <div className="section-divider" aria-hidden="true">
      <div className="section-divider__line" />
      <div className={`section-divider__webs section-divider__webs--${align}`}>
        {(align === 'left' || align === 'both') && (
          <svg
            viewBox="0 0 180 90"
            className="section-divider__svg section-divider__svg--left"
          >
            <g stroke="rgba(225, 29, 46, 0.45)" strokeWidth="1" fill="none">
              <path d="M0 0 L150 22 M0 0 L110 56 M0 0 L52 84" />
              <path d="M44 6 Q40 25 22 36" stroke="rgba(61, 214, 255, 0.35)" />
              <path d="M92 14 Q80 46 38 64" stroke="rgba(61, 214, 255, 0.28)" />
            </g>
          </svg>
        )}
        {(align === 'right' || align === 'both') && (
          <svg
            viewBox="0 0 180 90"
            className="section-divider__svg section-divider__svg--right"
          >
            <g stroke="rgba(61, 214, 255, 0.42)" strokeWidth="1" fill="none">
              <path d="M180 0 L30 22 M180 0 L70 56 M180 0 L128 84" />
              <path d="M136 6 Q140 25 158 36" stroke="rgba(225, 29, 46, 0.42)" />
              <path d="M88 14 Q100 46 142 64" stroke="rgba(225, 29, 46, 0.32)" />
            </g>
          </svg>
        )}
      </div>
      <span className="section-divider__node" />
    </div>
  );
}

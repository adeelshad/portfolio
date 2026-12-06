import { useReducedMotion } from '../hooks/useReducedMotion';
import { useScrollProgress } from '../hooks/useScrollProgress';
import './ScrollSpider.css';

export default function ScrollSpider() {
  const reducedMotion = useReducedMotion();
  const progress = useScrollProgress();

  if (reducedMotion) return null;

  const percent = `${(progress * 100).toFixed(2)}%`;

  return (
    <div className="scroll-spider" aria-hidden="true">
      <div className="scroll-spider__track">
        <span className="scroll-spider__anchor scroll-spider__anchor--top" />
        <div className="scroll-spider__silk" style={{ height: percent }} />
        <div className="scroll-spider__crawler" style={{ top: percent }}>
          <svg viewBox="0 0 32 32" className="scroll-spider__icon">
            <g stroke="#f3f5ff" strokeWidth="1.6" strokeLinecap="round" fill="none">
              <path d="M12 13 L5 7 L3 10" />
              <path d="M12 16 L4 15 L2 19" />
              <path d="M12 19 L5 23 L4 27" />
              <path d="M20 13 L27 7 L29 10" />
              <path d="M20 16 L28 15 L30 19" />
              <path d="M20 19 L27 23 L28 27" />
            </g>
            <ellipse cx="16" cy="12" rx="3" ry="2.8" fill="#e11d2e" />
            <ellipse cx="16" cy="19" rx="4" ry="4.8" fill="#e11d2e" stroke="#f3f5ff" strokeWidth="1.2" />
            <circle cx="14.7" cy="11.5" r="0.7" fill="#3dd6ff" />
            <circle cx="17.3" cy="11.5" r="0.7" fill="#3dd6ff" />
          </svg>
        </div>
        <span className="scroll-spider__anchor scroll-spider__anchor--bottom" />
      </div>
    </div>
  );
}

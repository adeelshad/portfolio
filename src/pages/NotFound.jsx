import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-heading">
      <div className="container">
        <div className="not-found__panel comic-panel">
          <svg
            className="not-found__web"
            viewBox="0 0 180 180"
            aria-hidden="true"
          >
            <g stroke="rgba(61, 214, 255, 0.3)" strokeWidth="1.2" fill="none">
              <path d="M180 0 L24 44 M180 0 L68 106 M180 0 L130 162" />
              <path d="M126 16 Q126 52 146 76 Q165 96 178 105" />
              <path d="M78 30 Q92 80 120 112 Q146 140 174 152" />
            </g>
          </svg>

          <span className="section-kicker">ERROR 404</span>
          <h1 id="not-found-heading" className="comic-heading not-found__title">
            Caught in the wrong web
          </h1>
          <p className="not-found__text">
            This page does not exist or may have moved. Head back to the home page.
          </p>
          <Link to="/" className="btn btn-primary spider-sense">
            Back to Home -&gt;
          </Link>
        </div>
      </div>
    </section>
  );
}

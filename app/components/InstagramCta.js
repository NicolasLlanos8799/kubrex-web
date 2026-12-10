export default function InstagramCta() {
  return (
    <a className="works-insta" href="https://www.instagram.com/kubrex.oficial/" target="_blank" rel="noopener noreferrer">
      <svg className="works-insta-icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
      <span className="works-insta-copy">
        <strong>Mirá más trabajos en Instagram</strong>
        <small>@kubrex.oficial</small>
      </span>
      <span className="works-insta-go">Seguinos</span>
    </a>
  );
}

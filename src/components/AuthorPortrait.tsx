import { author } from '../data/author';

/** Shows the author photo when one is configured, otherwise a friendly placeholder. */
export function AuthorPortrait({ size }: { size: 'sm' | 'lg' }) {
  if (author.photo) {
    return <img className={`portrait portrait--${size}`} src={author.photo} alt={`Portrait of ${author.name}`} />;
  }
  return (
    <div className={`portrait portrait--${size} portrait--placeholder`} role="img" aria-label="Author photo placeholder">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="47" r="22" fill="#F6B9A6" />
        <path d="M20 112c4-24 20-38 40-38s36 14 40 38" fill="#F69073" />
      </svg>
      {size === 'lg' && <span className="portrait__note">Photo coming soon</span>}
    </div>
  );
}

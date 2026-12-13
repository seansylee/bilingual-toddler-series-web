import { Link } from 'react-router-dom';
import mark from '../assets/logo-mark.webp';

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="logo" onClick={onClick} aria-label="Bilingual Toddler Series — home">
      <img src={mark} alt="" width={38} height={44} />
      <span className="logo__type">
        <span className="logo__top">Bilingual</span>
        <span className="logo__bottom">
          <em>Toddler</em> Series
        </span>
      </span>
    </Link>
  );
}

import { Link } from 'react-router-dom';
import { site } from '../config/site';
import { Logo } from './Logo';
import { SocialLinks } from './SocialLinks';
import { ExternalIcon } from './Icons';

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p className="footer__tagline">{site.tagline}</p>
          <SocialLinks />
        </div>
        <nav aria-label="Footer">
          <h2 className="footer__heading">Explore</h2>
          <ul className="footer__list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/#books">Our Books</Link></li>
            <li><Link to="/about">About the Author</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="footer__heading">Shop &amp; connect</h2>
          <ul className="footer__list">
            <li>
              <a href={site.amazonStorefront} target="_blank" rel="noopener noreferrer">
                Amazon author store <ExternalIcon size={14} />
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer__base">
        <p>© {year} {site.author}. All rights reserved.</p>
        <p lang="ko" className="footer__ko">한 단어씩, 함께 자라요.</p>
      </div>
    </footer>
  );
}

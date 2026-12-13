import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFound() {
  useDocumentTitle('Page not found — Bilingual Toddler Series');
  return (
    <section className="section notfound">
      <div className="container">
        <p lang="ko" className="notfound__ko">어디 있지?</p>
        <h1 className="section__title">We couldn’t find that page.</h1>
        <p className="section__lede">Let’s head back to the books.</p>
        <Link className="btn btn--primary" to="/">Back to home</Link>
      </div>
    </section>
  );
}

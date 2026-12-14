import { Link } from 'react-router-dom';
import { author } from '../data/author';
import { books } from '../data/books';
import { site } from '../config/site';
import { AuthorPortrait } from '../components/AuthorPortrait';
import { SocialLinks } from '../components/SocialLinks';
import { ArrowIcon, Blob } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { Phrase } from '../components/Phrase';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function About() {
  useDocumentTitle(`About ${author.name} — ${site.brand}`);
  const home = books[1];
  return (
    <>
      <section className="about-hero">
        <div className="container about-hero__grid">
          <div className="about-hero__photo">
            <Blob className="about-hero__blob" color="#FDEBE4" variant={1} />
            <AuthorPortrait size="lg" />
          </div>
          <div>
            <p className="eyebrow">About the author</p>
            <h1 className="about-hero__title">
              {author.name}
              {author.nameKo && <span lang="ko" className="about-hero__ko">{author.nameKo}</span>}
            </h1>
            <p className="about-hero__role">Author of the {site.brand}</p>
            <div className="prose">
              {author.bio.map((p) => (
                <p key={p}><Phrase text={p} /></p>
              ))}
            </div>
            <SocialLinks variant="pill" className="about-hero__social" />
          </div>
        </div>
      </section>

      <section className="section about-story" aria-labelledby="story-heading">
        <div className="container about-story__grid">
          <Reveal>
            <p className="eyebrow">The inspiration</p>
            <h2 id="story-heading" className="section__title">Why the Bilingual Toddler Series?</h2>
            <div className="prose">
              {author.inspiration.map((p) => (
                <p key={p}><Phrase text={p} /></p>
              ))}
            </div>
          </Reveal>
          <Reveal className="about-story__art" delay={100}>
            <img src={home.illustration} alt="Illustration from My Home: a cut-away view of a cozy house with two children waving outside." width={1100} height={694} loading="lazy" />
          </Reveal>
        </div>
      </section>

      <section className="section about-books" aria-labelledby="about-books-heading">
        <div className="container">
          <div className="about-books__head">
            <h2 id="about-books-heading" className="section__title">Books by {author.name.split(' ')[0]}</h2>
            <Link to="/#books" className="text-link">
              See the full collection <ArrowIcon size={16} />
            </Link>
          </div>
          <ul className="mini-books">
            {books.map((b) => (
              <li key={b.slug}>
                <a href={b.amazonUrl} target="_blank" rel="noopener noreferrer" className="mini-book" style={{ ['--tint' as string]: b.tint }}>
                  <img src={b.cover} alt="" width={900} height={900} loading="lazy" />
                  <span className="mini-book__title">{b.title}</span>
                  <span className="mini-book__cta">Shop on Amazon</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

import type { CSSProperties } from 'react';
import type { Book } from '../data/books';
import { ExternalIcon } from './Icons';
import { Phrase } from './Phrase';

export function BookCard({ book }: { book: Book }) {
  const style = { '--accent': book.accent, '--tint': book.tint } as CSSProperties;
  return (
    <article className="book" style={style} aria-labelledby={`${book.slug}-title`}>
      <a className="book__cover-link" href={book.amazonUrl} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
        <div className="book__stage">
          <img
            className="book__cover"
            src={book.cover}
            alt=""
            width={900}
            height={900}
            loading="lazy"
            decoding="async"
          />
        </div>
      </a>
      <div className="book__body">
        <p className="book__meta">
          <span className="book__badge">Book {book.number}</span>
          <span>{book.wordCount} words · {book.subtitle}</span>
        </p>
        <h3 id={`${book.slug}-title`} className="book__title">
          {book.title}
          {book.koreanTitle && <span lang="ko" className="book__title-ko">{book.koreanTitle}</span>}
        </h3>
        <p className="book__desc"><Phrase text={book.description} /></p>
        <ul className="book__words" aria-label={`Sample words from ${book.title}`}>
          {book.sampleWords.map((w) => (
            <li key={w.ko}>
              <span lang="ko" className="book__word-ko">{w.ko}</span>
              <span className="book__word-en">{w.en}</span>
            </li>
          ))}
        </ul>
        <a className="btn btn--primary book__cta" href={book.amazonUrl} target="_blank" rel="noopener noreferrer">
          Shop on Amazon <ExternalIcon />
          <span className="sr-only"> — {book.title} paperback (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}

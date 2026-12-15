import { Link } from 'react-router-dom';
import { books, totalWords } from '../data/books';
import { author } from '../data/author';
import { site } from '../config/site';
import { BookCard } from '../components/BookCard';
import { Reveal } from '../components/Reveal';
import { SocialLinks } from '../components/SocialLinks';
import { ArrowIcon, Blob, YouTubeIcon } from '../components/Icons';
import { AuthorPortrait } from '../components/AuthorPortrait';
import { Phrase } from '../components/Phrase';

const [family, home, body, clothes] = books;
const youtube = site.social.find((s) => s.id === 'youtube')!;

const floatingWords = [
  { ko: '엄마', en: 'Mom', color: family.accent, pos: 'a' },
  { ko: '집', en: 'House', color: home.accent, pos: 'b' },
  { ko: '눈', en: 'Eye', color: body.accent, pos: 'c' },
  { ko: '양말', en: 'Socks', color: clothes.accent, pos: 'd' },
];

const pillars = [
  {
    ko: '첫걸음',
    en: 'First steps',
    title: 'Start with what they know',
    text: 'Open My Clothes to the hat. Your little one already knows what it is. Now you have a Korean word to try together: 모자.',
    color: family.tint,
    accent: family.accent,
  },
  {
    ko: '함께',
    en: 'Together',
    title: 'Learn alongside your child',
    text: 'Curious how 모자 sounds? Scan the QR code in the book, listen to the read-along, and say it together. If you’re learning Korean too, you get to discover the word right alongside your child.',
    color: home.tint,
    accent: home.accent,
  },
  {
    ko: '나눔',
    en: 'Sharing',
    title: 'Share a word with someone you love',
    text: 'Let your little one pick their favorite word from the book and show the picture to someone they love. They can teach them 모자 and invite them to say it too.',
    color: body.tint,
    accent: body.accent,
  },
  {
    ko: '매일',
    en: 'Every day',
    title: 'Find the word off the page',
    text: 'The next time you’re heading out, hold up their hat and say 모자. One day, they might spot it by the door and say it before you do.',
    color: clothes.tint,
    accent: clothes.accent,
  },
];

export function Home() {
  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">
              <span className="hero__eyebrow-mark">
                <span lang="ko">가</span> <span aria-hidden="true">·</span> A
              </span>
              <span className="nowrap">Korean–English</span> first words for toddlers
            </p>
            <h1 className="hero__title">
              Little books.
              <br />
              <span className="hero__title-accent">Big connections.</span>
            </h1>
            <p className="hero__lede">
              Discover everyday Korean words with your little one. Whether Korean is part of your family’s story or something
              you’re curious about, these books help you learn together and give little ones new ways to connect with the
              people they love, <span className="nowrap">one page at a time.</span>
            </p>
            <div className="hero__actions">
              <Link to="/#books" className="btn btn--primary btn--lg">
                Explore Our Books <ArrowIcon />
              </Link>
              {youtube.url && (
                <a href={youtube.url} className="btn btn--ghost btn--lg" target="_blank" rel="noopener noreferrer">
                  <YouTubeIcon /> Watch read-alongs
                </a>
              )}
            </div>
            <dl className="hero__facts">
              <div>
                <dt>Books</dt>
                <dd>{books.length}</dd>
              </div>
              <div>
                <dt>First words</dt>
                <dd>{totalWords}</dd>
              </div>
              <div>
                <dt>Read-along</dt>
                <dd>QR in every book</dd>
              </div>
            </dl>
          </div>

          <div className="hero__art">
            <Blob className="hero__blob" color="#FDEBE4" variant={0} />
            <Blob className="hero__blob hero__blob--2" color="#E4F3F2" variant={2} />
            <img
              className="hero__img"
              src={family.illustration}
              alt="Illustration from My Family: a smiling family of four in front of their house, the children holding a toy house and a teddy bear."
              width={987}
              height={706}
              fetchPriority="high"
            />
            {floatingWords.map((w) => (
              <span key={w.ko} className={`word-chip word-chip--${w.pos}`} style={{ ['--chip' as string]: w.color }} aria-hidden="true">
                <span lang="ko">{w.ko}</span>
                <small>{w.en}</small>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Books ───────────── */}
      <section id="books" className="section books-section" aria-labelledby="books-heading">
        <div className="container">
          <Reveal className="section__head">
            <p className="eyebrow">The collection</p>
            <h2 id="books-heading" className="section__title">Our Books</h2>
            <p className="section__lede">
              Four square picture books, each built around one familiar part of a toddler’s world. Start anywhere — every book
              stands on its own.
            </p>
          </Reveal>
          <div className="books-grid">
            {books.map((b, i) => (
              <Reveal key={b.slug} delay={(i % 2) * 90}>
                <BookCard book={b} />
              </Reveal>
            ))}
          </div>
          <p className="books-section__more">
            See every format on the{' '}
            <a href={site.amazonStorefront} target="_blank" rel="noopener noreferrer">
              Amazon author store
            </a>
            .
          </p>
        </div>
      </section>

      {/* ───────────── Inside the books ───────────── */}
      <section className="section inside" aria-labelledby="inside-heading">
        <div className="container inside__grid">
          <Reveal className="inside__copy">
            <p className="eyebrow">A peek inside</p>
            <h2 id="inside-heading" className="section__title">One word. One picture. Two languages.</h2>
            <p className="section__lede">Every page follows the same gentle rhythm, so little ones know what comes next.</p>
            <ol className="steps">
              <li>
                <span className="steps__n" style={{ background: family.tint, color: '#B45A3F' }}>1</span>
                <div>
                  <strong>See it</strong> — a clear photo of something from everyday life.
                </div>
              </li>
              <li>
                <span className="steps__n" style={{ background: home.tint, color: '#2F7C7A' }}>2</span>
                <div>
                  <strong>Say it</strong> — the Korean word in big, friendly Hangeul, with <span className="nowrap">romanization underneath</span>.
                </div>
              </li>
              <li>
                <span className="steps__n" style={{ background: body.tint, color: '#94640F' }}>3</span>
                <div>
                  <strong>Share it</strong> — the English meaning, so the whole family can read along.
                </div>
              </li>
              <li>
                <span className="steps__n" style={{ background: clothes.tint, color: '#1F7593' }}>4</span>
                <div>
                  <strong>Hear it</strong> — scan the QR code inside each book for a <span className="nowrap">Korean–English</span> <span className="nowrap">read-along video</span>.
                </div>
              </li>
            </ol>
          </Reveal>
          <div className="inside__pages">
            {books.map((b, i) => (
              <Reveal key={b.slug} className="inside__page" delay={i * 80}>
                <figure style={{ ['--accent' as string]: b.accent }}>
                  <img src={b.samplePage.src} alt={b.samplePage.alt} width={770} height={770} loading="lazy" />
                  <figcaption>{b.title}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Brand intro ───────────── */}
      <section className="section mission" aria-labelledby="mission-heading">
        <div className="container">
          <div className="mission__head">
            <Reveal className="mission__art">
              <Blob className="mission__blob" color={body.tint} variant={1} />
              <img src={body.illustration} alt="Illustration from My Body: two children stretching their arms out wide on the grass." width={965} height={797} loading="lazy" />
            </Reveal>
            <Reveal className="mission__copy">
              <p className="eyebrow">Why the series</p>
              <h2 id="mission-heading" className="section__title">
                Growing up bilingual, <span className="nowrap">one word at a time</span>
              </h2>
              <p className="section__lede">
                Sometimes Korean starts with something as ordinary as the hat by the door. Here’s how one word from My Clothes can
                become part of your day together.
              </p>
            </Reveal>
          </div>
          <ul className="pillars">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} className="pillar" delay={i * 70}>
                <span className="pillar__ko" style={{ background: p.color, color: 'var(--ink)' }}>
                  <span className="pillar__dot" style={{ background: p.accent }} />
                  <span lang="ko">{p.ko}</span>
                  <span className="pillar__en">— {p.en}</span>
                </span>
                <h3>{p.title}</h3>
                <p><Phrase text={p.text} /></p>
              </Reveal>
            ))}
          </ul>
          <Reveal as="p" className="mission__outro">
            All four books follow the same simple rhythm. Pick the one your little one would be most excited to open, then build on
            what feels familiar as you explore family, home, body and clothes.
          </Reveal>
        </div>
      </section>

      {/* ───────────── Author teaser ───────────── */}
      <section className="section author-teaser" aria-labelledby="author-heading">
        <div className="container">
          <Reveal className="author-teaser__card">
            <AuthorPortrait size="sm" />
            <div>
              <p className="eyebrow">Meet the author</p>
              <h2 id="author-heading" className="author-teaser__name">{author.name}</h2>
              <p><Phrase text={author.shortIntro} /></p>
              <Link to="/about" className="text-link">
                Read the story behind the books <ArrowIcon size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Social ───────────── */}
      <section className="section social-cta" aria-labelledby="social-heading">
        <div className="container social-cta__inner">
          <img className="social-cta__art" src={clothes.illustration} alt="" width={1100} height={731} loading="lazy" />
          <Reveal className="social-cta__copy">
            <p className="eyebrow">Keep the words going</p>
            <h2 id="social-heading" className="section__title">Learn along with us</h2>
            <p className="section__lede">
              Watch the <span className="nowrap">read-along</span> videos, practice pronunciation together and follow along for new books as the series grows.
            </p>
            <SocialLinks variant="pill" />
          </Reveal>
        </div>
      </section>
    </>
  );
}

import familyCover from '../assets/books/family-cover.webp';
import homeCover from '../assets/books/home-cover.webp';
import bodyCover from '../assets/books/body-cover.webp';
import clothesCover from '../assets/books/clothes-cover.webp';
import familyArt from '../assets/books/family-illustration.webp';
import homeArt from '../assets/books/home-illustration.webp';
import bodyArt from '../assets/books/body-illustration.webp';
import clothesArt from '../assets/books/clothes-illustration.webp';
import familyPage from '../assets/pages/family-halmeoni.webp';
import homePage from '../assets/pages/home-geureut.webp';
import bodyPage from '../assets/pages/body-eolgul.webp';
import clothesPage from '../assets/pages/clothes-moja.webp';

export interface Word {
  ko: string;
  romanized: string;
  en: string;
}

export interface Book {
  slug: string;
  number: number;
  title: string;
  /** Subtitle exactly as printed on the cover. */
  subtitle: string;
  /**
   * Korean title, if one is ever printed on the book. The current editions
   * carry an English title only, so this is left empty rather than invented.
   */
  koreanTitle?: string;
  description: string;
  wordCount: number;
  sampleWords: Word[];
  cover: string;
  illustration: string;
  samplePage: { src: string; alt: string };
  /** Verified against the product page title on Amazon (paperback). */
  amazonUrl: string;
  /** Accent sampled from the "Book N" badge on each cover. */
  accent: string;
  /** Soft tint of the accent for backgrounds. */
  tint: string;
}

export const books: Book[] = [
  {
    slug: 'my-family',
    number: 1,
    title: 'My Family',
    subtitle: 'Korean-English',
    description:
      'Twenty words for the people who matter most — from 엄마 and 아빠 to grandparents, aunts, uncles and cousins. It also explains the words Korean children use for older siblings, which change depending on who is speaking.',
    wordCount: 20,
    sampleWords: [
      { ko: '엄마', romanized: 'eomma', en: 'Mom' },
      { ko: '아빠', romanized: 'appa', en: 'Dad' },
      { ko: '할머니', romanized: 'halmeoni', en: 'Grandma' },
    ],
    cover: familyCover,
    illustration: familyArt,
    samplePage: { src: familyPage, alt: 'Inside My Family: 할머니 [halmeoni], Grandma' },
    amazonUrl: 'https://www.amazon.com/dp/B0HRRM1RGB',
    accent: '#F69073',
    tint: '#FDEBE4',
  },
  {
    slug: 'my-home',
    number: 2,
    title: 'My Home',
    subtitle: 'Korean-English',
    description:
      'A room-by-room tour of the house in 36 words. Little ones go from the front door and shoe cabinet to the living room, bedroom, kitchen and bathroom, naming everyday things like 소파, 침대 and 숟가락 along the way.',
    wordCount: 36,
    sampleWords: [
      { ko: '소파', romanized: 'sopa', en: 'Sofa' },
      { ko: '침대', romanized: 'chimdae', en: 'Bed' },
      { ko: '숟가락', romanized: 'sutgarak', en: 'Spoon' },
    ],
    cover: homeCover,
    illustration: homeArt,
    samplePage: { src: homePage, alt: 'Inside My Home: 그릇 [geureut], Bowl' },
    amazonUrl: 'https://www.amazon.com/dp/B0HRRP2M6R',
    accent: '#7EC4C3',
    tint: '#E4F3F2',
  },
  {
    slug: 'my-body',
    number: 3,
    title: 'My Body',
    subtitle: 'Korean-English',
    description:
      'From 머리 and 눈 all the way down to 발가락, 27 words for naming the body. Point, touch and say each one together — it makes a natural game for bath time, getting dressed or a quick wiggle break.',
    wordCount: 27,
    sampleWords: [
      { ko: '머리', romanized: 'meori', en: 'Head' },
      { ko: '눈', romanized: 'nun', en: 'Eye' },
      { ko: '발가락', romanized: 'balgarak', en: 'Toes' },
    ],
    cover: bodyCover,
    illustration: bodyArt,
    samplePage: { src: bodyPage, alt: 'Inside My Body: 얼굴 [eolgul], Face' },
    amazonUrl: 'https://www.amazon.com/dp/B0HS3DJ6VP',
    accent: '#F2B243',
    tint: '#FDF1D9',
  },
  {
    slug: 'my-clothes',
    number: 4,
    title: 'My Clothes',
    subtitle: 'Korean-English',
    description:
      'Twenty-three words for what little ones wear, from 청바지 for everyday play to 장화 for splashing in puddles and 잠옷 for getting cozy at bedtime. Say the words together as your little one gets dressed.',
    wordCount: 23,
    sampleWords: [
      { ko: '청바지', romanized: 'cheongbaji', en: 'Jeans' },
      { ko: '장화', romanized: 'janghwa', en: 'Rain boots' },
      { ko: '잠옷', romanized: 'jamot', en: 'Pajamas' },
    ],
    cover: clothesCover,
    illustration: clothesArt,
    samplePage: { src: clothesPage, alt: 'Inside My Clothes: 모자 [moja], Hat' },
    amazonUrl: 'https://www.amazon.com/dp/B0HS3V7SFK',
    accent: '#4EBDDE',
    tint: '#E0F2F8',
  },
];

export const totalWords = books.reduce((n, b) => n + b.wordCount, 0);

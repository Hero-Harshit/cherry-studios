export type StatueOption = {
  id: string;
  label: string;
  src: string;
  alt: string;
};

export const STATUES: StatueOption[] = [
  {
    id: 'david',
    label: 'David Marble',
    src: '/images/greek-statue.webp',
    alt: 'Classical Greek David marble bust',
  },
  {
    id: 'apollo-hero',
    label: 'Apollo Statue',
    src: '/images/greek-statue-2.webp',
    alt: 'Full-body classical Greek marble statue leaning on an Ionic column',
  },
  {
    id: 'helios',
    label: 'Helios Marble',
    src: '/images/greek-statue-3.webp',
    alt: 'Dramatic upward-gazing classical Greek marble statue',
  },
  {
    id: 'bronze-youth',
    label: 'Bronze Youth',
    src: '/images/greek-statue-4.webp',
    alt: 'Classical Greek bronze sculpture bust with inlaid eyes',
  },
  {
    id: 'heracles',
    label: 'Heracles Marble',
    src: '/images/greek-statue-5.webp',
    alt: 'Full-body classical bearded Greek marble warrior statue',
  },
  {
    id: 'titan-marble',
    label: 'Titan Marble',
    src: '/images/greek-statue-6.webp',
    alt: 'Roaring bearded classical Greek marble warrior bust with raised fists',
  },
  {
    id: 'hermes',
    label: 'Hermes Marble',
    src: '/images/greek-statue-7.webp',
    alt: 'Full-body classical Greek marble statue of Hermes with draped cloak and outstretched hand',
  },
  {
    id: 'aphrodite',
    label: 'Aphrodite Marble',
    src: '/images/greek-statue-8.webp',
    alt: 'Classical Greek marble Aphrodite sculpture holding floral drapery from top to bottom',
  },
  {
    id: 'kallipygos',
    label: 'Kallipygos Marble',
    src: '/images/greek-statue-9.webp',
    alt: 'Classical alabaster-marble Venus Kallipygos sculpture seen from behind lifting flowing drapery',
  },
  {
    id: 'muse-ivory',
    label: 'Muse Ivory',
    src: '/images/greek-statue-10.webp',
    alt: 'Full-body cream-ivory classical Muse sculpture with flowing hair on a round pedestal',
  },
];

export const DEFAULT_STATUE_INDEX = 2;

export const getStatueThumbSrc = (src: string) => src.replace('/images/', '/images/thumbs/');

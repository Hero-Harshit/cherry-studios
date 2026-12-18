export type FounderProfile = {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  accent: string;
  avatar: string;
};

export const FOUNDERS: FounderProfile[] = [
  {
    id: 'founder-01',
    name: 'Founder 01',
    role: 'Co-Founder & Creative Lead',
    bio: 'Shapes visual worlds, 3D direction, and memorable brand stories.',
    skills: ['Direction', '3D & Motion', 'Brand'],
    accent: '#F3A7C4',
    avatar: '/images/founders/founder-01.webp',
  },
  {
    id: 'founder-02',
    name: 'Anshul K.',
    role: 'Co-Founder & Tech Lead',
    bio: 'Turns ideas into scalable digital experiences.',
    skills: ['Development', 'AI / ML', 'Strategy'],
    accent: '#F7B7CE',
    avatar: '/images/founders/founder-02.webp',
  },
  {
    id: 'founder-03',
    name: 'Founder 03',
    role: 'Co-Founder & Production Lead',
    bio: 'Crafts rhythmic edits, soundscapes, and visual storytelling.',
    skills: ['Video', 'Editing', 'Sound'],
    accent: '#EBCB63',
    avatar: '/images/founders/founder-03.webp',
  },
];

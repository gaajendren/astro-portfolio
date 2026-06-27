export interface Skill {
  id: string;
  label: string;
  /** Tailwind border/text color token used for the trigger card. */
  accent: 'yellow' | 'blue' | 'pink' | 'green';
  /** Hex used for the drawer title/handle, since those are set via inline style, not Tailwind classes. */
  hex: string;
  tech: string[];
}

export const skills: Skill[] = [
  {
    id: 'skill-ai',
    label: 'AI Developer',
    accent: 'yellow',
    hex: '#facc15',
    tech: ['YOLO', 'DeepSort', 'Face Recognition'],
  },
  {
    id: 'skill-backend',
    label: 'Backend Developer',
    accent: 'blue',
    hex: '#60a5fa',
    tech: ['Laravel', 'PHP', 'MySQL'],
  },
  {
    id: 'skill-frontend',
    label: 'Frontend Developer',
    accent: 'pink',
    hex: '#f472b6',
    tech: ['JavaScript', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'skill-mobile',
    label: 'Mobile Developer',
    accent: 'green',
    hex: '#4ade80',
    tech: ['Java (Android)'],
  },
];

/** Static Tailwind class lookup — avoids dynamic `border-${accent}-400` strings the Tailwind v4 scanner can't see. */
export const accentClasses: Record<Skill['accent'], { border: string; text: string }> = {
  yellow: { border: 'border-yellow-400', text: 'text-yellow-400' },
  blue: { border: 'border-blue-400', text: 'text-blue-400' },
  pink: { border: 'border-pink-400', text: 'text-pink-400' },
  green: { border: 'border-green-400', text: 'text-green-400' },
};

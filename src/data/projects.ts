export interface ProjectTag {
  label: string;
  /** Tailwind color token shared by bg/text/hover/dark variants, e.g. "blue", "teal". */
  color: 'blue' | 'yellow' | 'teal' | 'red' | 'purple' | 'green';
}

export interface Project {
  id: string;
  title: string;
  href: string;
  image: string;
  tags: ProjectTag[];
  /** Image object-position / fit utility classes (varies per screenshot crop in the original design). */
  imageClass: string;
  /** Spacing from the previous sticky card ("mt-8" for the first row, "mt-32" afterwards). */
  marginClass: string;
}

export const projects: Project[] = [
  {
    id: 'card1',
    title: 'Deep Learning Occupancy Management System',
    href: 'https://github.com/gaajendren/library_occupancy',
    image: '/1.png',
    imageClass: 'object-cover object-top w-full h-full',
    marginClass: 'mt-8',
    tags: [
      { label: 'Laravel', color: 'blue' },
      { label: 'Flask', color: 'teal' },
      { label: 'AI', color: 'red' },
    ],
  },
  {
    id: 'card6',
    title: 'Mobile Repair Management System',
    href: 'https://github.com/gaajendren/Repair-phone-management-system',
    image: '/5.png',
    imageClass: 'object-cover object-top w-full h-full',
    marginClass: 'mt-8',
    tags: [{ label: 'Laravel', color: 'blue' }],
  },
  {
    id: 'card3',
    title: 'Real Time Messaging System',
    href: 'https://github.com/gaajendren/chat-messaging',
    image: '/2.png',
    imageClass: 'object-cover object-left md:object-bottom w-full h-full',
    marginClass: 'mt-32',
    tags: [
      { label: 'Laravel', color: 'blue' },
      { label: 'Reverb', color: 'yellow' },
    ],
  },
  {
    id: 'card4',
    title: '3rd Printing Marketplace',
    href: 'https://github.com/gaajendren/3rd_marketplace',
    image: '/3.png',
    imageClass: 'object-cover md:object-fill object-top w-full h-full',
    marginClass: 'mt-32',
    tags: [
      { label: 'Laravel', color: 'blue' },
      { label: 'Vue', color: 'teal' },
    ],
  },
  {
    id: 'card5',
    title: 'Dress Printing System',
    href: 'https://github.com/gaajendren/e-commerce',
    image: '/4.png',
    imageClass: 'object-cover object-top w-full h-full',
    marginClass: 'mt-32',
    tags: [{ label: 'PHP', color: 'blue' }],
  },
];

/** Tailwind class sets per tag color — kept as a lookup so new colors are a one-line addition. */
export const tagColorClasses: Record<ProjectTag['color'], string> = {
  blue: 'bg-blue-100 text-blue-800 hover:bg-blue-200 focus:bg-blue-200 dark:text-blue-400 dark:bg-blue-800/30 dark:hover:bg-blue-800/20 dark:focus:bg-blue-800/20',
  yellow: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200 focus:bg-yellow-200 dark:text-yellow-500 dark:bg-yellow-800/30 dark:hover:bg-yellow-800/20 dark:focus:bg-yellow-800/20',
  teal: 'bg-teal-100 text-teal-800 hover:bg-teal-200 focus:bg-teal-200 dark:text-teal-500 dark:bg-teal-800/30 dark:hover:bg-teal-800/20 dark:focus:bg-teal-800/20',
  red: 'bg-red-100 text-red-800 hover:bg-red-200 focus:bg-red-200 dark:text-red-500 dark:bg-red-800/30 dark:hover:bg-red-800/20 dark:focus:bg-red-800/20',
  purple: 'bg-purple-100 text-purple-800 hover:bg-purple-200 focus:bg-purple-200 dark:text-purple-500 dark:bg-purple-800/30 dark:hover:bg-purple-800/20 dark:focus:bg-purple-800/20',
  green: 'bg-green-100 text-green-800 hover:bg-green-200 focus:bg-green-200 dark:text-green-500 dark:bg-green-800/30 dark:hover:bg-green-800/20 dark:focus:bg-green-800/20',
};

export interface Entry {
  title: string;
  org: string;
  period: string;
  details?: string;
}

export const education: Entry[] = [
  // TODO: add the PhD here, e.g.
  // { title: 'PhD in Physics', org: 'NTNU', period: '2026 – present' },
  {
    title: 'MSc, Computational Science: Physics',
    org: 'University of Oslo',
    period: '2024 – present', // TODO: set end year when completed
  },
  {
    title: 'Theoretical Physics (MSc programme, not completed)',
    org: 'Uppsala University',
    period: '2023 – 2024',
  },
  {
    title: 'BSc, Physics',
    org: 'University of Oslo',
    period: '2020 – 2023',
  },
];

export const research: Entry[] = [
  {
    title: 'Summer Research Assistant',
    org: 'Institute for Energy Technology (IFE)',
    period: '2025',
    details: 'Machine learning on satellite data.',
  },
  {
    title: 'Summer Research Assistant',
    org: 'University of Oslo',
    period: '2023',
    details: 'Experimental research on porous media.',
  },
];

export const industry: Entry[] = [
  {
    title: 'Summer Full-Stack Developer',
    org: 'Norwegian Tax Administration (Skatteetaten)',
    period: '2024',
    details: 'Frontend development in React and TypeScript; backend in Java.',
  },
  {
    title: 'Landscape Gardener',
    org: 'Tangen Uteanlegg AS',
    period: '2020 – 2022',
  },
  {
    title: 'Vehicle Preparation',
    org: 'Sulland Mo',
    period: '2019 – 2020',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'C/C++', 'TypeScript/JavaScript', 'Java'] },
  { group: 'Scientific computing', items: ['PyTorch', 'OpenMP', 'MPI'] },
  { group: 'Tools', items: ['Git', 'Docker', 'React'] },
];

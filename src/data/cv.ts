export interface Entry {
  title: string;
  org: string;
  period: string;
  details?: string;
}

export const education: Entry[] = [
  {
    title: 'PhD, Physics',
    org: 'PoreLab, Norwegian University of Science and Technology (NTNU)',
    period: '2026 – present',
    details: 'Kinematics of multiphase flow in porous media with lattice Boltzmann and finite element methods.',
  },
  {
    title: 'MSc, Computational Science: Physics',
    org: 'University of Oslo',
    period: '2024 – 2026',
    details:
      'Thesis: Predicting transport properties of porous media using neural networks. Supervised by E. Flekkøy, G. Linga, P. Reis and H. A. Sveinsson.',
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

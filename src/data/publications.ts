export interface Publication {
  authors: string[]; // as printed; your own name is set in bold automatically
  title: string;
  venue: string; // journal, 'arXiv preprint', 'Master's thesis, University of Oslo', ...
  year: number;
  kind: 'article' | 'preprint' | 'thesis' | 'talk' | 'poster';
  links: { label: string; href: string }[];
  note?: string;
}

export const SELF = 'Vargdal';

// Newest first.
export const publications: Publication[] = [
  {
    authors: ['S. S. Vargdal'],
    title: 'Predicting transport properties of porous media using neural networks',
    venue: 'Master’s thesis, University of Oslo',
    year: 2026,
    kind: 'thesis',
    note: 'Supervised by E. Flekkøy, G. Linga, P. Reis and H. A. Sveinsson.',
    links: [
      {
        label: 'Record',
        href: 'https://nva.sikt.no/registration/019fdb82a8cc-9d1e3a09-11cf-4ea4-8f96-6d50f905f73c',
      },
    ],
  },
  {
    authors: ['S. Vargdal', 'P. Reis', 'H. A. Sveinsson', 'G. Linga'],
    title:
      'Neural networks for predicting permeability tensors of 2D porous media: comparison of convolution- and transformer-based architectures',
    venue: 'arXiv:2512.01517 [physics.flu-dyn]',
    year: 2025,
    kind: 'preprint',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2512.01517' },
      { label: 'PDF', href: 'https://arxiv.org/pdf/2512.01517' },
    ],
  },
];

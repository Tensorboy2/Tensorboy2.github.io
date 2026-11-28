// Short dated updates for the front page, newest first. Links are optional.
export interface NewsItem {
  date: string; // free text, e.g. 'Dec 2025'
  text: string;
  href?: string;
}

export const news: NewsItem[] = [
  {
    date: '2026', // TODO: month you started
    text: 'Started as a PhD candidate at PoreLab, NTNU.',
    href: 'https://porelab.no',
  },
  {
    date: 'May 2026',
    text: 'Completed my master’s thesis at the University of Oslo on predicting transport properties of porous media with neural networks.',
    href: 'https://nva.sikt.no/registration/019fdb82a8cc-9d1e3a09-11cf-4ea4-8f96-6d50f905f73c',
  },
  {
    date: 'Dec 2025',
    text: 'Preprint on arXiv: comparing convolution- and transformer-based networks for predicting permeability tensors.',
    href: 'https://arxiv.org/abs/2512.01517',
  },
];

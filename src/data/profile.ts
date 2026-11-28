// Who I am and where to find me. Empty strings are not rendered.
// The front-page text itself lives in src/content/intro.md.

export const profile = {
  name: 'Sigurd Sønvisen Vargdal',
  position: 'PhD candidate in physics',
  affiliation: 'PoreLab, NTNU',
  description:
    'PhD candidate at PoreLab, NTNU, working on multiphase flow in porous media with lattice Boltzmann and finite element methods.',
  // Path under /public, e.g. '/cv.pdf'. Leave empty to hide the download link.
  cvPdf: '',
  links: [
    // TODO: confirm you want your email on the public site (it is already listed on your NTNU page)
    { label: 'Email', href: 'mailto:sigurd.s.vargdal@ntnu.no' },
    { label: 'NTNU', href: 'https://www.ntnu.no/ansatte/sigurd.s.vargdal' },
    { label: 'GitHub', href: 'https://github.com/Tensorboy2' },
    { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Sigurd-Vargdal' },
    // TODO: add ORCID / Google Scholar when you have them
    // { label: 'ORCID', href: 'https://orcid.org/0000-...' },
  ],
};

export interface Publication {
  title: string;
  authors: string; // e.g. 'S. S. Vargdal, A. N. Other'
  venue: string; // journal, conference, or 'Master's thesis, University of Oslo'
  year: number;
  url?: string; // DOI or PDF link
  kind: 'paper' | 'preprint' | 'thesis' | 'talk' | 'poster';
}

// Newest first.
export const publications: Publication[] = [];

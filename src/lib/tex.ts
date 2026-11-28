import katex from 'katex';

/** Render TeX to HTML at build time, so no math JavaScript ships to the browser. */
export const tex = (source: string, display = false) =>
  katex.renderToString(source, { displayMode: display, throwOnError: true, output: 'htmlAndMathml' });

/** APS-style author list: "A, B, C, and D" / "A and B". */
export function apsAuthors(authors: string[]) {
  if (authors.length <= 2) return authors.join(' and ');
  return `${authors.slice(0, -1).join(', ')}, and ${authors[authors.length - 1]}`;
}

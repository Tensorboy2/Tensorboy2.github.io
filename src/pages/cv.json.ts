// Machine-readable CV, generated from the same data as the CV page.
// Used by the museum (tensorboy2.github.io/home), so it can never drift out of date.
import { profile } from '../data/profile';
import { education, research, industry, skills } from '../data/cv';
import { publications } from '../data/publications';

export function GET() {
  const { name, position, affiliation } = profile;
  const body = { name, position, affiliation, education, research, industry, skills, publications };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json' } });
}

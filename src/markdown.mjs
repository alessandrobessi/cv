import { formatDateRange } from './template.mjs';

// Single-column plaintext/Markdown version for pasting into application forms.
export function renderMarkdown(data) {
  const { basics, summary, experience = [], education = [], skills = [], projects = [], publications, languages = [] } = data;
  const out = [];
  const push = (...lines) => out.push(...lines);

  push(`# ${basics.name}`, '', `**${basics.title}**`, '');
  push([basics.location, basics.email, basics.phone].filter(Boolean).join(' | '));
  push((basics.links || []).map((l) => `${l.label}: ${l.url}`).join(' | '), '');

  if (summary) push('## Professional Summary', '', summary.trim(), '');

  if (skills.length) {
    push('## Technical Skills', '');
    for (const g of skills) push(`- **${g.category}:** ${g.items.join(', ')}`);
    push('');
  }

  if (experience.length) {
    push('## Professional Experience', '');
    for (const job of experience) {
      push(`### ${job.role} | ${job.company}`, '');
      push([formatDateRange(job.startDate, job.endDate), job.location].filter(Boolean).join(' | '));
      if (job.focus) push(`*${job.focus}*`);
      push('');
      if (job.summary) push(job.summary, '');
      if (job.highlights?.length) {
        for (const h of job.highlights) push(`- ${h}`);
        push('');
      }
    }
  }

  if (projects.length) {
    push('## Selected Projects', '');
    for (const p of projects) push(`- **${p.name}** (${p.url}): ${p.description}`);
    push('');
  }

  if (education.length) {
    push('## Education', '');
    for (const e of education)
      push(`- **${e.degree}, ${e.field}**: ${[e.institution, e.location].filter(Boolean).join(', ')} (${formatDateRange(e.startDate, e.endDate)})`);
    push('');
  }

  if (publications?.items?.length) {
    push('## Selected Publications', '');
    if (publications.metrics) push(publications.metrics, '');
    for (const t of publications.items) push(`- "${t}"`);
    if (publications.scholarUrl) push('', `Full list: ${publications.scholarUrl}`);
    push('');
  }

  if (languages.length) push('## Languages', '', languages.join(', '), '');

  return out.join('\n');
}

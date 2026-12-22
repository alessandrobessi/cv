const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// "2017-03" -> "Mar 2017"; "2016" and "Present" pass through unchanged.
export function formatDate(value) {
  const match = /^(\d{4})-(\d{2})$/.exec(String(value ?? ''));
  return match ? `${MONTHS[Number(match[2]) - 1]} ${match[1]}` : String(value ?? '');
}

export function formatDateRange(startDate, endDate) {
  if (startDate && endDate) return `${formatDate(startDate)} – ${formatDate(endDate)}`;
  return formatDate(startDate || endDate || '');
}

function renderLinks(links = []) {
  return links
    .map((link) => `<a href="${escapeHtml(link.url)}">${escapeHtml(link.label)}</a>`)
    .join('<span class="sep">·</span>');
}

function renderContact(basics) {
  const parts = [];
  if (basics.location) parts.push(escapeHtml(basics.location));
  if (basics.email)
    parts.push(`<a href="mailto:${escapeHtml(basics.email)}">${escapeHtml(basics.email)}</a>`);
  if (basics.phone) parts.push(escapeHtml(basics.phone));
  return parts.join('<span class="sep">·</span>');
}

function renderList(items = []) {
  if (!items.length) return '';
  return `<ul>
        ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n        ')}
      </ul>`;
}

function renderExperience(experience = []) {
  return experience
    .map(
      (job) => `
    <div class="entry">
      <div class="entry-header">
        <h3 class="entry-title">${escapeHtml(job.role)} · ${escapeHtml(job.company)}</h3>
        <span class="entry-dates">${escapeHtml(formatDateRange(job.startDate, job.endDate))}</span>
      </div>
      <div class="entry-subtitle">${[job.focus && `<em>${escapeHtml(job.focus)}</em>`, job.location && escapeHtml(job.location)].filter(Boolean).join(' · ')}</div>
      ${job.summary ? `<p>${escapeHtml(job.summary)}</p>` : ''}
      ${renderList(job.highlights)}
    </div>`
    )
    .join('\n');
}

function renderEducation(education = []) {
  return education
    .map(
      (edu) => `
    <div class="entry compact">
      <div class="entry-header">
        <h3 class="entry-title">${escapeHtml(edu.degree)}, ${escapeHtml(edu.field)}</h3>
        <span class="entry-dates">${escapeHtml(formatDateRange(edu.startDate, edu.endDate))}</span>
      </div>
      <div class="entry-subtitle">${[edu.institution, edu.location].filter(Boolean).map(escapeHtml).join(' · ')}</div>
    </div>`
    )
    .join('\n');
}

function renderSkills(skills = []) {
  return skills
    .map(
      (group) => `
    <p class="skill-group"><span class="skill-category">${escapeHtml(group.category)}:</span> ${(group.items || []).map(escapeHtml).join(', ')}</p>`
    )
    .join('\n');
}

function renderProjects(projects = []) {
  return `<ul class="projects">
      ${projects
        .map(
          (project) =>
            `<li><a class="project-name" href="${escapeHtml(project.url)}">${escapeHtml(project.name)}</a> — ${escapeHtml(project.description)}${
              project.site ? ` <a href="${escapeHtml(project.site)}">(read online)</a>` : ''
            }</li>`
        )
        .join('\n      ')}
    </ul>`;
}

function renderPublications(publications) {
  return `${publications.metrics ? `<p>${escapeHtml(publications.metrics)}</p>` : ''}
    <ul class="projects">
      ${(publications.items || []).map((title) => `<li>“${escapeHtml(title)}”</li>`).join('\n      ')}
    </ul>
    ${publications.scholarUrl ? `<p class="note">Full list: <a href="${escapeHtml(publications.scholarUrl)}">Google Scholar</a></p>` : ''}`;
}

function section(title, body) {
  return body ? `<section>
      <h2>${title}</h2>
      ${body}
    </section>` : '';
}

export function renderResume(data) {
  const { basics, summary, experience, education, skills, projects, publications, languages } = data;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(basics.name)} — ${escapeHtml(basics.title)}</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="resume">
    <header class="header">
      <h1>${escapeHtml(basics.name)}</h1>
      <p class="title">${escapeHtml(basics.title)}</p>
      <p class="contact">${renderContact(basics)}</p>
      ${basics.links ? `<p class="contact links">${renderLinks(basics.links)}</p>` : ''}
      <a class="download-pdf no-print" href="cv.pdf">Download PDF</a>
    </header>

    ${section('Professional Summary', summary && `<p>${escapeHtml(summary.trim())}</p>`)}
    ${section('Technical Skills', skills?.length && renderSkills(skills))}
    ${section('Professional Experience', experience?.length && renderExperience(experience))}
    ${section('Selected Projects', projects?.length && renderProjects(projects))}
    ${section('Education', education?.length && renderEducation(education))}
    ${section('Selected Publications', publications?.items?.length && renderPublications(publications))}
    ${section('Languages', languages?.length && `<p>${languages.map(escapeHtml).join(', ')}</p>`)}
  </main>
</body>
</html>
`;
}

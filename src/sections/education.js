import { safe } from '../utils/dom.js';

// Use the same year centres as the publication bars, including years with no papers.
export function degreeTrack(degrees, first, years, c) {
  const periods = [...degrees].sort((a,b) => a.start_year - b.start_year);
  return `<div class="degree-track" role="group" aria-label="${safe(c.educationHigher)}"
      style="--columns:${2 * years}">
    ${periods.map(d => {
      const start = 2 * (d.start_year - first) + 2;
      const end = 2 * (d.end_year - first) + 2;
      return `<button type="button" class="${d.key}" data-start="${d.start_year}" data-end="${d.end_year}" style="grid-column:${start}/${end}"
        aria-label="${safe(d.level)} · ${d.start_year}–${d.end_year}"
        aria-controls="study-${d.key}" aria-expanded="false">
        <span>${safe(d.label)}</span>
      </button>`;
    }).join('')}
  </div>`;
}

export function degreeDetails(d, c) {
  return `<div class="credential">
    <h4>${safe(d.level)} · ${d.start_year}–${d.end_year}</h4>
    <p>${safe(d.institution)} · ${safe(d.specialty)}</p>
    ${d.educational_program ? `<p>${safe(c.educationProgram)} · ${safe(d.educational_program)}</p>` : ''}
    ${d.research_focus ? `<p>${safe(c.educationFocus)} ${safe(d.research_focus)}</p>` : ''}
    <p><b>${safe(c.educationDiploma)} ${safe(d.diploma_id)}</b> · ${safe(d.graduation_details)}</p>
  </div>`;
}

export function secondaryEducation(certificates, c) {
  if (!certificates.length) return '';
  const years = certificates.map(d => Number(d.graduation_year));
  const medal = certificates.find(d => d.achievements);
  return `<details class="study honor foundation" name="research-entries">
    <summary>
      <span class="school-years">${Math.min(...years)}–${Math.max(...years)}</span>
      <strong>${safe(c.educationFoundation)}</strong>
      <span>${medal ? `<i class="fas fa-medal" aria-hidden="true"></i> ${safe(medal.achievements)} · ${medal.graduation_year}` : ''}</span>
    </summary>
    <div class="study-body">
      ${certificates.map(d => `<div class="credential">
        <h4>${d.graduation_year} · ${safe(d.level)}</h4>
        <p>${safe(c.educationCertificate)} ${safe(d.certificate_id)} · ${safe(d.graduation_details)}</p>
      </div>`).join('')}
    </div>
  </details>`;
}

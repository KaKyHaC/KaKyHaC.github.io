import { $, $$, safe } from '../utils/dom.js';
import { copy } from '../modules/copy.js';
import { getLang } from '../i18n/index.js';
import { degreeTrack, degreeDetails, secondaryEducation } from './education.js';
import '../research.css';

export function getApaCitation(p) {
  const authorsStr = (p.authors || []).join(', ');
  const titleStr = p.title.endsWith('.') ? p.title : p.title + '.';
  const sourceStr = p.source ? `${p.source}${p.details ? ', ' + p.details : ''}.` : '';
  const doiStr = p.doi ? ` https://doi.org/${p.doi}` : '';
  return `${authorsStr} (${p.year}). ${titleStr} ${sourceStr}${doiStr}`.trim();
}

export function renderResearch(data, education) {
  let activeResearchYear = 'all';
  let activeResearchPublisher = 'all';
  let researchSearchQuery = '';
  const t = data.timeline;
  const uk = getLang() === 'uk';
  const c = copy();
  const rl = c.researchHub || {};
  const profileIcons = { Scopus: 'fas fa-graduation-cap', ORCID: 'fas fa-id-card', Google_Scholar: 'fas fa-search' };

  const profilesEl = $('#academic-profiles');
  if (profilesEl) {
    profilesEl.innerHTML = Object.entries(data.academic_profiles || {}).map(([name, url]) => {
      const icon = profileIcons[name] || 'fas fa-external-link-alt';
      const label = name.replace('_', ' ');
      return `<a href="${url}" target="_blank" rel="noopener" class="academic-profile-link"><i class="${icon}" aria-hidden="true"></i> <span>${safe(label)}</span> ↗</a>`;
    }).join('');
  }

  const container = $('#research-container');
  if (!container) return;

  const diss = data.dissertation || {};
  const patent = (data.patents || [])[0] || {};
  const monograph = (data.monographs || [])[0] || {};
  const allPubs = data.publications || [];
  const awards = data.awards_and_honors || [];

  const degrees = education?.higher_education?.degrees || [];
  const certificates = education?.secondary_education?.certificates || [];
  const first = Math.min(...allPubs.map(p => p.year), ...degrees.map(d => d.start_year));
  const latest = Math.max(...allPubs.map(p => p.year), ...degrees.map(d => d.end_year));
  const activity = Array.from({length: latest-first+1},(_,i)=>({
    year: first+i, count: allPubs.filter(p=>Number(p.year)===first+i).length
  }));
  const peak = Math.max(1,...activity.map(item=>item.count));
  const recentYears = activity.filter(item=>item.year>2020).map(item=>String(item.year)).reverse();
  const yearChips = [
    {
      id: '2014-2020',
      label: '2014–2020',
    },
    {
      id: 'all',
      label: rl.allYears || 'All years',
    }
  ];

  const publisherCounts = {
    all: allPubs.length,
    IEEE: allPubs.filter(p => p.publisher === 'IEEE').length,
    Springer: allPubs.filter(p => p.publisher === 'Springer').length,
    Journal: allPubs.filter(p => p.type === 'Journal').length
  };

  const renderPubsList = () => {
    const listEl = $('#research-pubs-list');
    const countEl = $('#research-count-label');
    if (!listEl) return;

    let filtered = allPubs.filter(p => {
      if (activeResearchYear !== 'all') {
        if (activeResearchYear === '2014-2020') {
          if (p.year > 2020) return false;
        } else if (String(p.year) !== String(activeResearchYear)) {
          return false;
        }
      }
      if (activeResearchPublisher !== 'all') {
        if (activeResearchPublisher === 'IEEE' && p.publisher !== 'IEEE') return false;
        if (activeResearchPublisher === 'Springer' && p.publisher !== 'Springer') return false;
        if (activeResearchPublisher === 'Journal' && p.type !== 'Journal') return false;
      }
      if (researchSearchQuery) {
        const q = researchSearchQuery.toLowerCase();
        const text = [p.title, p.source, p.details, ...(p.authors || []), String(p.year)].join(' ').toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });

    if (countEl) countEl.textContent = `${filtered.length} / ${allPubs.length}`;

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="research-empty-state"><i class="fas fa-search" aria-hidden="true"></i><p>${safe(rl.empty || 'No publications match your search criteria.')}</p></div>`;
      return;
    }

    const renderLedgerRow = (p, showYearBadge = true) => {
      const pubClass = p.publisher === 'IEEE' ? 'pub-badge-ieee' : p.publisher === 'Springer' ? 'pub-badge-springer' : 'pub-badge-journal';
      const pubIcon = p.publisher === 'IEEE' ? 'fas fa-microchip' : p.publisher === 'Springer' ? 'fas fa-book' : 'fas fa-scroll';
      const citation = getApaCitation(p);
      const authorsPreview = (p.authors || []).map(a => {
        const isMe = /Barannik D|Бараннік Д|Баранник Д/i.test(a);
        return isMe ? `<strong class="pub-author-me">${safe(a)}</strong>` : `<span>${safe(a)}</span>`;
      }).join(', ');

      return `
        <article class="ledger-item" data-id="${p.id}">
          <div class="ledger-row">
            <div class="ledger-col-meta">
              <span class="ledger-id">#${p.id}</span>
              ${showYearBadge ? `<span class="ledger-year-pill">${p.year}</span>` : ''}
              <span class="pub-badge ${pubClass}"><i class="${pubIcon}" aria-hidden="true"></i> ${safe(p.publisher)}</span>
            </div>
            <div class="ledger-col-main">
              <h4 class="ledger-title">${safe(p.title)}</h4>
              <div class="ledger-authors-preview">${authorsPreview}</div>
            </div>
            <div class="ledger-col-actions">
              ${p.doi ? `<a href="https://doi.org/${p.doi}" target="_blank" rel="noopener" class="ledger-doi-pill" title="DOI: ${safe(p.doi)}" onclick="event.stopPropagation()"><span>DOI</span> <i class="fas fa-external-link-alt" aria-hidden="true"></i></a>` : ''}
              <button class="ledger-expand-icon" type="button" aria-label="${safe(p.title)}" aria-expanded="false" aria-controls="ledger-drawer-${p.id}"><i class="fas fa-chevron-down" aria-hidden="true"></i></button>
            </div>
          </div>
          <div id="ledger-drawer-${p.id}" class="ledger-drawer" hidden>
            <div class="ledger-drawer-content">
              <div class="ledger-detail-row">
                <span class="ledger-detail-label"><i class="fas fa-users" aria-hidden="true"></i> ${uk ? 'Співавтори:' : 'Authors:'}</span>
                <p class="ledger-detail-value">${authorsPreview}</p>
              </div>
              <div class="ledger-detail-row">
                <span class="ledger-detail-label"><i class="fas fa-bookmark" aria-hidden="true"></i> ${uk ? 'Видання:' : 'Venue:'}</span>
                <p class="ledger-detail-value"><em>${safe(p.source)}</em>${p.details ? ', ' + safe(p.details) : ''}</p>
              </div>
              <div class="ledger-drawer-actions">
                <button type="button" class="ledger-copy-citation-btn" data-citation="${safe(citation)}">
                  <i class="fas fa-quote-right" aria-hidden="true"></i> <span>${safe(rl.copyCitation || 'Copy citation')}</span>
                </button>
                ${p.doi ? `<a href="https://doi.org/${p.doi}" target="_blank" rel="noopener" class="ledger-doi-drawer-btn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> <span>${safe(rl.viewDoi || 'Open DOI')} (${safe(p.doi)})</span></a>` : ''}
              </div>
            </div>
          </div>
        </article>
      `;
    };

    if (activeResearchYear === 'all' && !researchSearchQuery) {
      let html = '';
      recentYears.forEach(yr => {
        const yrPubs = filtered.filter(p => String(p.year) === yr);
        if (!yrPubs.length) return;
        html += `
          <div class="ledger-year-divider">
            <div class="ledger-year-divider-inner">
              <span class="ledger-year-heading">${yr}</span>
              <span class="ledger-year-count">${yrPubs.length} ${safe(rl.publications || 'publications')}</span>
            </div>
          </div>
          ${yrPubs.map(p => renderLedgerRow(p, false)).join('')}
        `;
      });
      const olderPubs = filtered.filter(p => p.year <= 2020);
      if (olderPubs.length) {
        html += `
          <div class="ledger-year-divider">
            <div class="ledger-year-divider-inner">
              <span class="ledger-year-heading">2014–2020</span>
              <span class="ledger-year-count">${olderPubs.length} ${safe(rl.publications || 'publications')} · ${uk ? 'Ранні наукові праці' : 'Foundational Research'}</span>
            </div>
          </div>
          ${olderPubs.map(p => renderLedgerRow(p, true)).join('')}
        `;
      }
      listEl.innerHTML = html;
    } else {
      const showYearBadge = activeResearchYear === '2014-2020' || Boolean(researchSearchQuery);
      listEl.innerHTML = filtered.map(p => renderLedgerRow(p, showYearBadge)).join('');
    }

    listEl.querySelectorAll('.ledger-row').forEach(row => {
      const item = row.closest('.ledger-item');
      const drawer = item?.querySelector('.ledger-drawer');
      const button = row.querySelector('.ledger-expand-icon');
      const toggle = () => {
        const isExpanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!isExpanded));
        row.classList.toggle('is-expanded', !isExpanded);
        if (drawer) drawer.hidden = isExpanded;
      };
      row.addEventListener('click', e => {
        if (e.target.closest('a')) return;
        toggle();
      });
    });

    listEl.querySelectorAll('.ledger-copy-citation-btn').forEach(btn => {
      btn.addEventListener('click', async e => {
        e.stopPropagation();
        const citation = btn.dataset.citation;
        try {
          await navigator.clipboard.writeText(citation);
          const span = btn.querySelector('span');
          if (span) {
            const orig = span.textContent;
            span.textContent = rl.copied || 'Copied!';
            btn.classList.add('is-copied');
            setTimeout(() => {
              span.textContent = orig;
              btn.classList.remove('is-copied');
            }, 2000);
          }
        } catch (err) {
          console.error(err);
        }
      });
    });
  };

  const research = [
    { work: diss, tone: 'thesis', label: 'PhD', marker: t.defense, topic: t.thesisTopic, degree: degrees.find(d => d.key === 'thesis'),
      meta: [diss.type, diss.author, diss.specialty],
      project: 'image-compression', link: t.images },
    { work: patent, tone: 'patent', label: t.patent, topic: t.patentTopic,
      meta: [patent.type, patent.patent_number, patent.issue_date, patent.bulletin, patent.authors.join(', ')],
      project: 'libpolycodec', link: 'LibPolyCodec' },
    { work: monograph, tone: 'book', label: t.book, topic: t.bookTopic,
      meta: [monograph.publisher, monograph.authors.join(', ')] }
  ];

  const milestones = [
    ...research,
    ...degrees.filter(d => d.key !== 'thesis').map(degree => ({
      degree, tone: degree.key, label: degree.label, topic: degree.specialty,
      work: { year: Number(degree.end_year) }
    }))
  ].sort((a,b) => b.work.year - a.work.year);

  const entry = ({ work, tone, label, topic, meta, project, link, degree }) => `
    <details class="study ${tone}" ${degree ? `id="study-${tone}"` : ''} name="research-entries">
      <summary>
        <time>${work.year}</time>
        <strong>${safe(label)}${work === patent ? ` <small>${safe(work.patent_number)}</small>` : ''}</strong>
        <span>${safe(topic)}</span>
        ${degree?.honours ? `<b class="honours">★ ${safe(c.educationHonours)}</b>` : ''}
        ${project ? `<a href="/projects/${project}/">${safe(link)} ↗</a>` : ''}
      </summary>
      <div class="study-body">
        ${meta?.length ? `<h4>${safe(work.title)}</h4><p>${safe(meta.join(' · '))}</p>` : ''}
        ${work.description ? `<p>${safe(work.description)}</p>` : ''}
        ${degree ? degreeDetails(degree,c) : ''}
      </div>
    </details>`;

  container.innerHTML = `
    <div class="trend-scroll"><div class="trend-panel">
    <div class="publication-trend reveal">
      <div class="trend-total"><strong>${allPubs.length}</strong> ${safe(t.total)}
        <small>${safe(t.browse)}</small>
      </div>
      <div class="activity" role="group" aria-label="${uk?'Публікації за роками':'Publications by year'}">
        ${activity.map(({year,count}, i) => {
          const milestone = research.find(m => m.work.year === year);
          const marker = milestone?.marker || milestone?.label;
          const caption = milestone?.marker
            ? `<span class="defense-label">${safe(marker)}</span><span class="defense-short">${safe(milestone.label)}</span>`
            : safe(marker || '');
          return `<button type="button" data-year="${year}" aria-controls="publication-archive" aria-pressed="false"
            class="${milestone?.tone || ''}" style="--share:${100*count/peak}%;--step:${i}"
            aria-label="${year} · ${safe(t.total)} — ${count}${milestone ? ' · '+safe(marker) : ''}" ${count?'':'disabled'}>
            ${milestone ? `<span class="trend-marker">${caption}</span>` : ''}
            <span class="trend-bar"><b>${count}</b></span>
            <time><span>${String(year).slice(0,2)}</span>${String(year).slice(2)}</time>
          </button>`;
        }).join('')}
      </div>
      ${degreeTrack(degrees, first, activity.length, c)}
    </div>
    <div class="studies" role="group" aria-label="${safe(rl.coreMilestones)}">
      ${milestones.map(entry).join('')}
    </div>
    </div></div>
    ${awards.length ? `<h3 class="eyebrow study-honors">${safe(rl.awardsTitle)}</h3>
      ${awards.map(work => entry({work, tone:'honor', label:work.role,
        topic:work.title, meta:[]})).join('')}` : ''}
    ${secondaryEducation(certificates,c)}
    <details id="publication-archive">
      <summary><span>${safe(t.explore.replace('{n}',allPubs.length))} →</span><span>${safe(t.close)} ↑</span></summary>
    <div class="research-archive-block">
      <div class="research-archive-header">
        <div>
          <span class="eyebrow">${uk ? 'Реєстр наукових праць' : 'Scientific Works Registry'}</span>
          <h3 class="research-archive-title">${safe(rl.archiveTitle || 'Scientific Publications Archive')}</h3>
          <p class="research-archive-subtitle">${safe(rl.archiveSubtitle || '68 peer-reviewed publications across 12 years of research.')}</p>
        </div>
        <div class="research-archive-count-badge">
          <i class="fas fa-file-alt"></i> <span id="research-count-label" role="status"></span>
        </div>
      </div>

      <div class="research-toolbar">
        <label class="research-search">
          <i class="fas fa-search" aria-hidden="true"></i>
          <input type="search" id="research-search-input" aria-label="${uk ? 'Пошук публікацій' : 'Search publications'}" placeholder="${safe(rl.searchPlaceholder || 'Search publications, topics, authors, or venues…')}" value="${safe(researchSearchQuery)}" autocomplete="off">
        </label>
        <div class="research-filter-pills">
          <div class="research-years-pills" role="group" aria-label="${uk ? 'Фільтр за роками' : 'Filter by year'}">
            <select id="archive-year" aria-label="${uk ? 'Рік публікації' : 'Publication year'}">
              ${[...yearChips].reverse().map(({id,label})=>`<option value="${id}">${safe(label)}</option>`).join('')}
              ${activity.filter(a=>a.count).reverse().map(({year})=>`<option>${year}</option>`).join('')}
            </select>
          </div>
          <div class="research-publisher-pills" role="group" aria-label="${uk ? 'Фільтр видавництв' : 'Filter by publisher'}">
            ${['all', 'IEEE', 'Springer', 'Journal'].map(pub => {
              const label = pub === 'all' ? (rl.allPublishers || 'All venues') : pub === 'Journal' ? t.journals : pub;
              const count = publisherCounts[pub] || 0;
              const isActive = activeResearchPublisher === pub;
              return `<button type="button" aria-pressed="${isActive}" class="research-chip ${isActive ? 'active' : ''}" data-pub="${pub}"><span>${label}</span> <span class="research-chip-count">${count}</span></button>`;
            }).join('')}
          </div>
        </div>
      </div>

      <div id="research-pubs-list" class="research-pubs-list" aria-live="polite"></div>
    </div>
    </details>
  `;

  $$('.degree-track button').forEach(button => {
    const row = document.getElementById(button.getAttribute('aria-controls'));
    row.addEventListener('toggle', () => button.setAttribute('aria-expanded', String(row.open)));
    button.addEventListener('click', () => {
      row.open = !row.open;
      if (!row.open) return;
      row.querySelector('summary').focus({preventScroll:true});
      row.scrollIntoView({block:'nearest'});
    });
  });

  const archive = $('#publication-archive');
  const yearSelect = $('#archive-year');
  const bars = $$('.activity button');
  const syncYear = () => {
    yearSelect.value = activeResearchYear;
    bars.forEach(bar => bar.setAttribute('aria-pressed',
      String(archive.open && bar.dataset.year === activeResearchYear)));
  };
  archive.addEventListener('toggle', () => {
    if (archive.open) {
      renderPubsList();
    } else {
      resetFilters('all');
    }
    syncYear();
  });

  const searchInput = $('#research-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      researchSearchQuery = e.target.value.trim();
      renderPubsList();
    });
  }

  yearSelect.addEventListener('change', () => {
    activeResearchYear = yearSelect.value;
    syncYear();
    renderPubsList();
  });

  function resetFilters(year) {
    activeResearchYear = year;
    activeResearchPublisher = 'all';
    searchInput.value = researchSearchQuery = '';
    syncPublishers();
  }

  bars.forEach(bar => bar.addEventListener('click', () => {
    resetFilters(bar.dataset.year);
    if (archive.open) renderPubsList();
    archive.open = true;
    syncYear();
    yearSelect.focus({preventScroll:true});
    archive.scrollIntoView({block:'start'});
  }));

  function syncPublishers() {
    $$('.research-publisher-pills .research-chip').forEach(b => {
      const selected = b.dataset.pub === activeResearchPublisher;
      b.classList.toggle('active', selected);
      b.setAttribute('aria-pressed', String(selected));
    });
  }

  $$('.research-publisher-pills .research-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      activeResearchPublisher = btn.dataset.pub;
      syncPublishers();
      renderPubsList();
    });
  });
}

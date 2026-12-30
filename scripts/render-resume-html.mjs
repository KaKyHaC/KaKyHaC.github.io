import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import experience from '../locales/en/experience.js';
import education from '../locales/en/education.js';
import research from '../locales/en/research.js';
import projectData from '../locales/en/projects.js';
import {
    summaries, proofPoints, recentIndependent, career,
    aiSkills, androidMiddleSkills, androidSkills, softwareSkills,
    projects, additionalEngineering, languages
} from '../src/resume/content.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
const link = (url, label) => `<a href="${esc(url)}">${esc(label)}</a>`;
const section = (title, body, className = '') => `<section class="${esc(className)}"><h2>${esc(title)}</h2>${body}</section>`;
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const date = value => value === 'Present' ? value : `${months[Number(value.split('.')[0]) - 1]} ${value.split('.')[1]}`;
const period = item => `${date(item.start_date)} – ${date(item.end_date)}`;

const getJob = company => {
    const found = experience.find(item => item.company_name === company);
    if (!found) throw new Error(`Missing employer: ${company}`);
    return found;
};

const getProject = id => {
    const found = projectData.find(item => item.id === id);
    if (!found) throw new Error(`Missing project: ${id}`);
    return found;
};

const richBullets = items => `<ul>${items.map(item => `<li><strong>${esc(item.lead)}</strong> ${esc(item.text)}</li>`).join('')}</ul>`;

function jobArticle(company, items, { compact = false, roleOverride = null, companyOverride = null } = {}) {
    const job = getJob(company);
    return `<article class="experience-item${compact ? ' compact' : ''}">
        <div class="article-heading"><h3>${esc(companyOverride || job.company_name)}</h3><p class="job-title">${esc(roleOverride || job.role)}</p></div>
        <p class="meta">${esc(period(job))}</p>${richBullets(items)}
    </article>`;
}

function recentArticle(variantKey, items) {
    return `<article class="experience-item">
        <div class="article-heading"><h3>${esc(recentIndependent.company)}</h3><p class="job-title">${esc(recentIndependent.roles[variantKey])}</p></div>
        <p class="meta">${esc(recentIndependent.period)}</p>${richBullets(items)}
    </article>`;
}

function projectArticles(items) {
    return items.map(item => {
        const project = getProject(item.id);
        const url = project.playStoreLink || project.liveLink || project.githubLink || `https://dvbarannik.github.io/projects/${project.id}/`;
        const cleanRole = item.roleOverride || String(project.role || '').replace(/^Solo\s+/i, '');
        const bulletsHtml = `<ul>${item.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>`;
        const stackHtml = item.stack ? `<p class="project-stack"><strong>Stack:</strong> ${esc(item.stack)}</p>` : '';
        return `<article class="project-item">
            <div class="project-header">
                <div class="project-header-left"><h3>${link(url, project.title.replaceAll('—', '-'))}</h3><p class="job-title">${esc(cleanRole)}</p></div>
                <span class="project-date">${esc(item.dateOverride || project.date.replaceAll(' - ', ' – '))}</span>
            </div>
            ${bulletsHtml}${stackHtml}
        </article>`;
    }).join('');
}

const skillsHtml = skills => `<dl class="skills-list">${skills.map(([name, value]) => `<div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>`;
const degrees = education.higher_education.degrees;
const educationHtml = degrees.map(degree => `<p class="degree"><strong>${esc(degree.level)} · ${esc(degree.specialty)}</strong><br><span>${esc(degree.institution)} · ${esc(degree.start_year)}–${esc(degree.end_year)}</span></p>`).join('');
const currentAcademic = getJob('KhNUIA');
const formerAcademic = getJob('MITI');
const teachingHtml = `<p class="credential"><strong>${esc(currentAcademic.company_name)} · ${esc(currentAcademic.role)}</strong><br><span>${esc(period(currentAcademic))}</span></p>
<p class="credential"><strong>${esc(formerAcademic.company_name)} · ${esc(formerAcademic.role)}</strong><br><span>${esc(period(formerAcademic))}</span></p>`;
const patent = research.patents[0];
const pubCount = Array.isArray(research.publications) ? research.publications.length : 0;
const monographCount = Array.isArray(research.monographs) ? research.monographs.length : 0;
const scopusUrl = research.academic_profiles?.Scopus;
const orcidUrl = research.academic_profiles?.ORCID;
const profileLinks = [
    scopusUrl ? link(scopusUrl, 'Scopus') : null,
    orcidUrl ? link(orcidUrl, 'ORCID') : null
].filter(Boolean).join(' · ');
const researchHtml = `<p class="research-copy">PhD research in steganographic coding and secure video transmission (${pubCount} academic publications, ${monographCount} monograph${profileLinks ? ` · ${profileLinks}` : ''}). Co-inventor of utility model patent <strong>${esc(patent.patent_number)}</strong> (${esc(patent.year)}): ${esc(patent.title)}.</p>`;

const contact = `<p class="availability">Ukraine · Remote (EU / Worldwide) · B2B</p>
<p class="contacts">${link('mailto:d.v.barannik@gmail.com','d.v.barannik@gmail.com')} · ${link('tel:+380661748228','+380 66 174 82 28')} · ${link('https://t.me/dima_barannik','t.me/dima_barannik')}<br>${link('https://dvbarannik.github.io/','dvbarannik.github.io')} · ${link('https://www.linkedin.com/in/dmitry-barannik','linkedin.com/in/dmitry-barannik')} · ${link('https://github.com/KaKyHaC','github.com/KaKyHaC')} · ${link('https://play.google.com/store/apps/dev?id=7572188664286438813','Google Play')}</p>`;

function header(variantKey, title) {
    const proofs = proofPoints[variantKey].map(([value, label]) => `<div><strong>${esc(value)}</strong><span>${esc(label)}</span></div>`).join('');
    return `<header>
            <div class="header-row">
                <div class="header-main">
                    <h1>Dmytro Barannik</h1>
                    <p class="role">${esc(title)}</p>
                    ${contact}
                </div>
                <img class="header-avatar" src="avatar.jpg" alt="Dmytro Barannik">
            </div>
        </header>
        ${section('Profile', `<p class="summary">${esc(summaries[variantKey])}</p>`, 'profile-section')}
        <div class="proof-strip" aria-label="Selected evidence">${proofs}</div>`;
}

function page(body, number, total, title) {
    const right = total === 1 ? 'dvbarannik.github.io' : `Page ${number} of ${total}`;
    return `<div class="resume-page"><div class="page-content">${body}</div><footer><span>Dmytro Barannik · ${esc(title)}</span><span>${esc(right)}</span></footer></div>`;
}

function aiPages() {
    const title = 'AI-First Product Engineer';
    const pageOne = header('ai', title)
        + section('Core skills', skillsHtml(aiSkills), 'skills-compact')
        + section('Experience',
            recentArticle('ai', recentIndependent.aiBullets)
            + jobArticle('MEGOGO', career.MEGOGO.compact, { compact: true })
            + jobArticle('CHI Software', career['CHI Software'].compactAi, { compact: true })
            + '<p class="compact-footer-line"><strong>Earlier Commercial Engineering (2017–2020):</strong> Android &amp; Flutter applications at Nitrix Studio and embedded Android/Java systems (Software Engineering Company, NDA).</p>')
        + section('Education & languages',
            `<p class="compact-footer-line"><strong>PhD in Electronic Communications & Radio Engineering</strong> · NURE (2020–2025) · Associate Professor, KhNUIA.<br><strong>Languages:</strong> ${esc(languages)}</p>`,
            'closing-section');
    return page(pageOne, 1, 1, title);
}

function androidMiddlePages() {
    const title = 'Android Developer';
    const pageOne = header('androidMiddle', title)
        + section('Core skills', skillsHtml(androidMiddleSkills), 'skills-compact')
        + section('Experience',
            recentArticle('androidMiddle', recentIndependent.androidMiddleBullets)
            + jobArticle('MEGOGO', career.MEGOGO.middle, { compact: true })
            + jobArticle('CHI Software', career['CHI Software'].middle, { compact: true, roleOverride: career['CHI Software'].middleRole })
            + '<p class="compact-footer-line"><strong>Earlier Commercial Experience (2017–2020):</strong> Native Android &amp; Flutter apps (ExoPlayer, Android Auto/TV) at Nitrix Studio and embedded Android/Java dashboards.</p>')
        + section('Education & languages',
            `<p class="compact-footer-line"><strong>Master's Degree in Computer Engineering (With Honours)</strong> · NURE (2018–2019).<br><strong>Languages:</strong> ${esc(languages)}</p>`,
            'closing-section');
    return page(pageOne, 1, 1, title);
}

function androidSeniorPages() {
    const title = 'Senior Android Developer';
    const pageOne = header('android', title)
        + section('Core skills', skillsHtml(androidSkills), 'skills-compact')
        + section('Experience',
            recentArticle('android', recentIndependent.androidBullets)
            + jobArticle('MEGOGO', career.MEGOGO.android)
            + jobArticle('CHI Software', career['CHI Software'].android));

    const pageTwo = section('Earlier commercial experience',
            jobArticle('Nitrix Studio', career['Nitrix Studio'].shared, { compact: true })
            + jobArticle('IT Company', career['IT Company'].shared, { compact: true, companyOverride: 'Software Engineering Company (NDA)' }))
        + section('Additional published products', projectArticles(projects.androidSecondary), 'projects-section')
        + section('Education', educationHtml, 'education-section')
        + section('Teaching & applied research', teachingHtml + researchHtml, 'credentials-section')
        + section('Additional engineering & languages', `<p>${esc(additionalEngineering)}</p><p><strong>Languages:</strong> ${esc(languages)}</p>`, 'closing-section');
    return page(pageOne, 1, 2, title) + page(pageTwo, 2, 2, title);
}

function softwarePages() {
    const title = 'Software Engineer';
    const pageOne = header('software', title)
        + section('Core skills', skillsHtml(softwareSkills), 'skills-compact')
        + section('Experience',
            recentArticle('software', recentIndependent.softwareBullets)
            + jobArticle('MEGOGO', career.MEGOGO.software, { compact: true })
            + jobArticle('CHI Software', career['CHI Software'].software, { compact: true }));

    const pageTwo = section('Earlier commercial experience',
            jobArticle('Nitrix Studio', career['Nitrix Studio'].shared, { compact: true })
            + jobArticle('IT Company', career['IT Company'].shared, { compact: true, companyOverride: 'Software Engineering Company (NDA)' }))
        + section('Selected engineering projects', projectArticles(projects.softwareSecondary), 'projects-section')
        + section('Education', educationHtml, 'education-section')
        + section('Teaching & applied research', teachingHtml + researchHtml, 'credentials-section')
        + section('Languages', `<p>${esc(languages)}</p>`, 'closing-section');
    return page(pageOne, 1, 2, title) + page(pageTwo, 2, 2, title);
}

export function renderResumeHtml() {
    const variants = [
        ['ai one-page', 'ai.html', 'AI-First Product Engineer', aiPages()],
        ['android-middle one-page', 'android-middle.html', 'Android Developer', androidMiddlePages()],
        ['android', 'android.html', 'Senior Android Developer', androidSeniorPages()],
        ['software', 'staff.html', 'Software Engineer', softwarePages()]
    ];
    for (const [bodyClass, filename, title, pages] of variants) {
        const html = `<!doctype html>\n<!-- Generated by scripts/render-resume-html.mjs; edit content.mjs or source locale data. -->\n<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Dmytro Barannik - ${title} CV</title><link rel="stylesheet" href="resume-common.css"></head><body class="${bodyClass}"><main>${pages}</main></body></html>\n`;
        fs.writeFileSync(path.join(root, 'src/resume', filename), html);
    }
}

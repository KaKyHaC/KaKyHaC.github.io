import { getProjects } from './projects.js';

export function getProjectsForSkill(skillName, usageText) {
  const projects = getProjects();
  const sEsc = skillName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regExact = new RegExp('(^|[\\s/,+()])' + sEsc + '($|[\\s/,+()])', 'i');
  return projects.filter(p => {
    const hasTech = (p.technologies || []).some(t => regExact.test(t) || t.toLowerCase() === skillName.toLowerCase());
    const hasTag = (p.tags || []).some(t => regExact.test(t) || t.toLowerCase() === skillName.toLowerCase());
    const hasTitle = regExact.test(p.title);
    const pMainTitle = p.title.split('—')[0].trim();
    const hasUsage = usageText && (
      usageText.toLowerCase().includes(pMainTitle.toLowerCase()) ||
      (p.id && usageText.toLowerCase().includes(p.id.toLowerCase()))
    );
    return hasTech || hasTag || hasTitle || hasUsage;
  });
}

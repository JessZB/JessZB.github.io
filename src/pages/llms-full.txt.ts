import type { APIRoute } from 'astro';
import identity from '../data/identity.json';
import { projects } from '../data/projects';
import { SITE_URL } from '../utils/seo';

function formatSkillList(list: Array<string | { es: string; en: string }>): string {
  return list
    .map((item) => (typeof item === 'string' ? item : `${item.es} / ${item.en}`))
    .join(', ');
}

export const GET: APIRoute = () => {
  const { name, role_es, role_en, email, social } = identity.identity;

  const experienceBlocks = identity.experience.map((exp) => {
    const highlightsEs = exp.highlights_es.map((h) => `  - [ES] ${h}`).join('\n');
    const highlightsEn = exp.highlights_en.map((h) => `  - [EN] ${h}`).join('\n');
    const metric =
      'figure_value_es' in exp && exp.figure_value_es
        ? `- Key metric: ${exp.figure_value_es} — ${exp.figure_label_es} / ${exp.figure_label_en}\n`
        : '';
    return `### ${exp.role_es} | ${exp.role_en}
- Company: ${exp.company_es} / ${exp.company_en}
- Period: ${exp.period_es} / ${exp.period_en}
- Location: ${exp.location_es} / ${exp.location_en}
${metric}- Summary (ES): ${exp.description_es}
- Summary (EN): ${exp.description_en}
- Technologies: ${exp.techs.join(', ')}
- Highlights:
${highlightsEs}
${highlightsEn}`;
  });

  const educationBlocks = identity.education.map((edu) => {
    const inst =
      'institution_full' in edu && edu.institution_full
        ? `${edu.institution_full} (${edu.institution})`
        : edu.institution;
    const date = edu.date_es ? `${edu.date_es} / ${edu.date_en}` : '—';
    const detail =
      'detail_es' in edu && edu.detail_es
        ? `\n  - Detail: ${edu.detail_es} / ${edu.detail_en}`
        : '';
    const verify =
      'verify_url' in edu && edu.verify_url ? `\n  - Verify: ${edu.verify_url}` : '';
    return `- **${edu.title_es}** (${edu.title_en})
  - Institution: ${inst}
  - Place: ${edu.place_es} / ${edu.place_en}
  - Date: ${date}${detail}${verify}`;
  });

  const projectBlocks = projects.map((p) => {
    const links: string[] = [`Page: ${SITE_URL}/projects/${p.slug}/`];
    if (p.code && p.code !== '#') links.push(`Code: ${p.code}`);
    if (p.demo && p.demo !== '#') links.push(`Demo: ${p.demo}`);

    const metric = p.figure
      ? `- Key metric: ${p.figure.value.es} — ${p.figure.label.es} / ${p.figure.label.en}\n`
      : '';
    const problems = p.problemsSolved
      ? `- Problems solved (ES): ${p.problemsSolved.es}\n- Problems solved (EN): ${p.problemsSolved.en}\n`
      : '';
    const features = p.keyFeatures
      ? `- Key features (ES):\n${p.keyFeatures.es.map((f) => `  - ${f}`).join('\n')}\n- Key features (EN):\n${p.keyFeatures.en.map((f) => `  - ${f}`).join('\n')}\n`
      : '';
    const arch = p.architecture
      ? `- Architecture (ES): ${p.architecture.es}\n- Architecture (EN): ${p.architecture.en}\n`
      : '';

    return `### ${p.title}
- Links: ${links.join(' · ')}
- Category: ${p.category === 'own' ? 'Personal (Propio)' : 'Collaborative (Colaborativo)'}
- Status: ${p.status}
- Period: ${p.timeWorked.es} / ${p.timeWorked.en}
- Tech stack: ${p.techs.join(', ')}${p.tools.length > 0 ? `\n- Tools: ${p.tools.join(', ')}` : ''}
${metric}- Summary (ES): ${p.description.es}
- Summary (EN): ${p.description.en}
- Description (ES): ${p.fullDescription.es}
- Description (EN): ${p.fullDescription.en}
${problems}${features}${arch}`;
  });

  const body = `# ${name} — JESSZB.DEV (Complete Bilingual Dossier)

> Official complete dossier for ${name} (JessZB / JESSZB.DEV): ${role_es} / ${role_en}. Based in Ciudad Bolívar, Venezuela (Remote · UTC-4), with ${identity.about.years_of_experience} years of professional experience.
> Disambiguation note: \`LittlePigman Portafolio\` is a client portfolio project built for pixel art / 3D artists using Yezzfolio CMS and Astro; it is NOT ${name}'s personal identity.

## Identity & Contact

- Name: ${name}
- Aliases: JessZB, JESSZB.DEV
- Roles: ${role_es} / ${role_en}
- Location: Ciudad Bolívar, Bolívar, Venezuela (UTC-4, Remote)
- Languages: Spanish (Native), English B1 (EF SET 44/100)
- Email: ${email}
- Portfolio: ${SITE_URL}/
- Summary index: ${SITE_URL}/llms.txt
- Sitemap: ${SITE_URL}/sitemap.xml
- GitHub: ${social.github}
- LinkedIn: ${social.linkedin}
- Twitter / X: ${social.twitter}

## About

- **ES:** ${identity.about.bio2_es}
- **EN:** ${identity.about.bio2_en}

## Technical Skills by Domain

- **Frontend:** ${formatSkillList(identity.skills.frontend)}
- **Backend:** ${formatSkillList(identity.skills.backend)}
- **Databases:** ${formatSkillList(identity.skills.databases)}
- **Security:** ${formatSkillList(identity.skills.security)}
- **AI & Integrations:** ${formatSkillList(identity.skills.ai)}
- **DevOps & Tools:** ${formatSkillList(identity.skills.devops)}
- **Analysis & IT Support:** ${formatSkillList(identity.skills.soft)}

## Professional Experience

${experienceBlocks.join('\n\n')}

## Education & Certifications

${educationBlocks.join('\n')}

## Projects (${projects.length})

${projectBlocks.join('\n\n')}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

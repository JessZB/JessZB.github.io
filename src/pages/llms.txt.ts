import type { APIRoute } from 'astro';
import identity from '../data/identity.json';
import { projects } from '../data/projects';
import { getFlatSkills, SITE_URL } from '../utils/seo';

export const GET: APIRoute = () => {
  const { name, role_es, role_en, email, social } = identity.identity;
  const skills = getFlatSkills().join(', ');

  const experienceLines = identity.experience.map(
    (exp) =>
      `- **${exp.role_es} (${exp.role_en})** — ${exp.company_es} (${exp.period_es} · ${exp.location_es}): ${exp.description_es}`,
  );

  const educationLines = identity.education.map((edu) => {
    const inst =
      'institution_full' in edu && edu.institution_full
        ? `${edu.institution_full} (${edu.institution})`
        : edu.institution;
    const date = edu.date_es ? ` (${edu.date_es})` : '';
    const verify =
      'verify_url' in edu && edu.verify_url ? ` — [Verify](${edu.verify_url})` : '';
    return `- **${edu.title_es}** — ${inst}${date}${verify}`;
  });

  const projectLines = projects.map((p) => {
    const status = p.status === 'completed' ? 'Completed' : 'In progress';
    const category = p.category === 'own' ? 'Personal' : 'Collaborative';
    return `- [${p.title}](${SITE_URL}/projects/${p.slug}/): ${p.description.es} (${category}, ${status} · Stack: ${p.techs.join(', ')})`;
  });

  const body = `# ${name} — JESSZB.DEV

> Portafolio oficial de ${name} (JessZB / JESSZB.DEV): ${role_es} (${role_en}) con más de 3 años de experiencia profesional en Ciudad Bolívar, Venezuela (Remoto · UTC-4). Nota de desambiguación: \`LittlePigman Portafolio\` es un proyecto cliente para artistas pixel art/3D y NO corresponde a la identidad personal de ${name}.

## Canonical & Links

- Portfolio: ${SITE_URL}/
- Complete bilingual dossier: [llms-full.txt](${SITE_URL}/llms-full.txt)
- Sitemap: ${SITE_URL}/sitemap.xml
- GitHub: ${social.github}
- LinkedIn: ${social.linkedin}
- Twitter / X: ${social.twitter}
- Email: mailto:${email}

## Core Stack

${skills}

## Experience

${experienceLines.join('\n')}

## Education & Certifications

${educationLines.join('\n')}

## Projects

${projectLines.join('\n')}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

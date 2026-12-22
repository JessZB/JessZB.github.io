import identity from '../data/identity.json';
import { projects, type Project } from '../data/projects';

export const SITE_URL = 'https://jesszb.github.io';
export const SITE_NAME = 'JESSZB.DEV';
export const AUTHOR_NAME = identity.identity.name;
export const DEFAULT_OG_IMAGE = '/og-image.png';
export const DEFAULT_OG_ALT =
  'JESSZB.DEV — Portafolio de Jesús Zapata, Ingeniero en Informática, Analista IT y Desarrollador Full-Stack';
export const HOME_TITLE = 'Jesús Zapata — Portafolio | Ingeniero en Informática y Full-Stack';
export const HOME_DESCRIPTION =
  'Portafolio de Jesús Zapata (JESSZB.DEV): Ingeniero en Informática, Analista IT y Desarrollador Full-Stack con +3 años en PHP, Node.js, TypeScript, React e IA.';
export const TWITTER_CREATOR = '@YessZB';

export function normalizeCanonicalPath(rawPath = ''): string {
  if (!rawPath || rawPath === '/') return '/';
  const withLeading = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const lastSegment = withLeading.split('/').pop() ?? '';
  // Preserve file paths such as /sitemap.xml or /llms.txt without trailing slash
  if (lastSegment.includes('.')) return withLeading;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const withLeading = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${withLeading}`;
}

export function getFlatSkills(): string[] {
  const groups = [
    identity.skills.frontend,
    identity.skills.backend,
    identity.skills.databases,
    identity.skills.security,
    identity.skills.ai,
    identity.skills.devops,
  ];
  const seen = new Set<string>();
  const flat: string[] = [];
  for (const group of groups) {
    for (const item of group) {
      const value = typeof item === 'string' ? item : item.en;
      if (value && !seen.has(value)) {
        seen.add(value);
        flat.push(value);
      }
    }
  }
  return flat;
}

export function buildHomeJsonLd(): Record<string, unknown> {
  const lastmod = new Date().toISOString().slice(0, 10);
  const social = identity.identity.social;

  const credentials = identity.education.map((edu) => ({
    '@type': 'EducationalOccupationalCredential',
    name: edu.title_es,
    recognizedBy: {
      '@type': 'Organization',
      name: 'institution_full' in edu && edu.institution_full
        ? `${edu.institution_full} (${edu.institution})`
        : edu.institution,
    },
    ...(edu.date_es ? { description: `${edu.title_es} (${edu.date_es})` } : {}),
    ...('verify_url' in edu && edu.verify_url ? { url: edu.verify_url } : {}),
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: ['Portafolio de Jesús Zapata', 'Jesús Zapata Portfolio', 'JessZB'],
        description: HOME_DESCRIPTION,
        inLanguage: ['es', 'en'],
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: HOME_TITLE,
        description: HOME_DESCRIPTION,
        inLanguage: ['es', 'en'],
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        about: { '@id': `${SITE_URL}/#person` },
        dateModified: lastmod,
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: AUTHOR_NAME,
        givenName: 'Jesús',
        familyName: 'Zapata',
        alternateName: ['JessZB', 'JESSZB.DEV'],
        url: `${SITE_URL}/`,
        mainEntityOfPage: { '@id': `${SITE_URL}/#profilepage` },
        image: toAbsoluteUrl(DEFAULT_OG_IMAGE),
        email: `mailto:${identity.identity.email}`,
        jobTitle: identity.identity.role_es,
        description: identity.about.bio2_es,
        nationality: { '@type': 'Country', name: 'Venezuela' },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Ciudad Bolívar',
          addressRegion: 'Bolívar',
          addressCountry: 'VE',
        },
        knowsLanguage: [
          { '@type': 'Language', name: 'Spanish' },
          { '@type': 'Language', name: 'English' },
        ],
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Universidad Politécnica Territorial del Estado Bolívar (UPTEB)',
        },
        hasCredential: credentials,
        hasOccupation: [
          {
            '@type': 'Occupation',
            name: 'Full-Stack Developer & Applications Engineer',
            description:
              'Desarrollo de plataformas web en producción con PHP 8 MVC, Node.js, TypeScript, React, bases de datos SQL, seguridad e integración de IA.',
          },
          {
            '@type': 'Occupation',
            name: 'IT Analyst',
            description:
              'Soporte técnico nivel 1 y 2, administración SQL Server, redes, GLPI y automatización de diagnóstico interno para entornos retail.',
          },
        ],
        knowsAbout: getFlatSkills(),
        sameAs: [social.github, social.linkedin, social.twitter],
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#projects`,
        name: 'Proyectos de Jesús Zapata',
        numberOfItems: projects.length,
        itemListElement: projects.map((project, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: project.title,
          url: `${SITE_URL}/projects/${project.slug}/`,
        })),
      },
    ],
  };
}

export function buildProjectJsonLd(
  project: Project,
  ogImageUrl: string,
): Record<string, unknown> {
  const projectUrl = `${SITE_URL}/projects/${project.slug}/`;
  const hasRepo = Boolean(project.code && project.code !== '#');
  const hasDemo = Boolean(project.demo && project.demo !== '#');
  const social = identity.identity.social;

  const projectEntity: Record<string, unknown> = hasRepo
    ? {
        '@type': 'SoftwareSourceCode',
        '@id': `${projectUrl}#software`,
        name: project.title,
        description: project.fullDescription.es,
        url: projectUrl,
        image: ogImageUrl,
        author: { '@id': `${SITE_URL}/#person` },
        creator: { '@id': `${SITE_URL}/#person` },
        keywords: project.techs,
        programmingLanguage: project.techs,
        codeRepository: project.code,
        ...(hasDemo ? { sameAs: project.demo } : {}),
      }
    : {
        '@type': 'SoftwareApplication',
        '@id': `${projectUrl}#software`,
        name: project.title,
        description: project.fullDescription.es,
        url: projectUrl,
        image: ogImageUrl,
        applicationCategory: 'WebApplication',
        operatingSystem: 'Web',
        author: { '@id': `${SITE_URL}/#person` },
        creator: { '@id': `${SITE_URL}/#person` },
        keywords: project.techs,
        ...(hasDemo ? { sameAs: project.demo } : {}),
      };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${projectUrl}#webpage`,
        url: projectUrl,
        name: `${project.title} — Proyecto de Jesús Zapata`,
        description: project.description.es,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        author: { '@id': `${SITE_URL}/#person` },
        inLanguage: ['es', 'en'],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${projectUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Proyectos',
            item: `${SITE_URL}/#projects`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
      projectEntity,
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: AUTHOR_NAME,
        url: `${SITE_URL}/`,
        sameAs: [social.github, social.linkedin, social.twitter],
      },
    ],
  };
}

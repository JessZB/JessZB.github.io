import identity from './identity.json';

// Short bio split into its three sentences (one paragraph each in the About section)
const [bio2a, bio2b, bio2c] = identity.about.bio2_es.split(/(?<=\.)\s+/);

export default {
  "site": {
    "name": "JESSZB.DEV",
    "tagline": "Código con sazón venezolana",
    "description": "Portafolio de Jesús Zapata (JESSZB.DEV): Ingeniero en Informática, Analista IT y Desarrollador Full-Stack con +3 años en PHP, Node.js, TypeScript, React e IA."
  },
  "hero": {
    "greeting": "Hola, soy Jesús Zapata",
    "name": identity.identity.name,
    "role": identity.identity.role_es,
    "subtitle": {
      "arepa": "> Construyendo capas de software, como una buena arepa_",
      "coffee": "> Código que despierta, como el primer café del día_"
    },
    "cta1": "Ver Proyectos",
    "cta2": "Contactar",
    "badge": "Disponible para proyectos · UTC-4 (VE)"
  },
  "about": {
    "title": "Sobre Mí",
    "subtitle": "La historia detrás del código",
    "bio": {
      "arepa": identity.about.bio_arepa_es,
      "coffee": identity.about.bio_coffee_es
    },
    "bio2": {
      "p1": bio2a,
      "p2": bio2b,
      "p3": bio2c
    },
    "stats": {
      "years": "Años de experiencia",
      "projects": "proyectos"
    },
    "avatarAlt": "Avatar anime de desarrollador venezolano"
  },
  "stack": {
    "title": "Stack",
    "subtitle": {
      "arepa": "Tecnologías con las que he cocinado código",
      "coffee": "El arsenal que uso para preparar buen software"
    },
    "used": "Usada en {n} proyectos",
    "projectsWord": "proyectos",
    "domainsTitle": "Habilidades por dominio",
    "domains": {
      "frontend": "Frontend",
      "backend": "Backend",
      "databases": "Bases de datos",
      "devops": "DevOps & Herramientas",
      "security": "Seguridad",
      "ai": "IA & Integraciones",
      "soft": "Análisis & Soporte TI"
    },
    "benchTitle": "Banco de trabajo",
    "groups": {
      "base": "Desarrollo base",
      "agents": "Agentes y CLI de IA",
      "support": "Apoyo"
    },
    "toolTypes": {
      "editor": "Editor",
      "aiCli": "AI CLI",
      "versioning": "Versionado",
      "repos": "Repositorios",
      "aiAgent": "AI Agent",
      "cloudIde": "Cloud IDE",
      "orm": "ORM",
      "apiTesting": "API Testing",
      "notes": "Notas"
    }
  },
  "projects": {
    "title": "Proyectos",
    "subtitle": {
      "arepa": "Lo que he cocinado",
      "coffee": "Lo que he destilado"
    },
    "filters": {
      "all": "Todos",
      "own": "Propios",
      "collab": "Colaborativos"
    },
    "shown": "Proyectos mostrados:",
    "noDemo": "Sin demo pública",
    "viewDetails": "Ver detalles",
    "demo": "Demo",
    "code": "Código",
    "status": {
      "completed": "Completado",
      "in-progress": "En desarrollo"
    },
    "detail": {
      "period": "Periodo",
      "status": "Estado",
      "type": "Tipo",
      "techStack": "Stack tecnológico",
      "tools": "Herramientas",
      "description": "Descripción",
      "gallery": "Galería",
      "otherProjects": "Otros proyectos",
      "back": "Volver a proyectos",
      "prev": "Proyecto anterior",
      "next": "Proyecto siguiente",
      "contactTitle": "¿Te interesa este tipo de trabajo?",
      "contactCta": "Contactar",
      "problemsSolved": "Problemas que resuelve",
      "keyFeatures": "Funcionalidades destacadas",
      "architecture": "Arquitectura"
    }
  },
  "timeline": {
    "title": "Experiencia",
    "subtitle": "El camino recorrido",
    "present": "Presente"
  },
  "experience": {
    "techs": "Tecnologías"
  },
  "education": {
    "title": "Formación",
    "verify": "Verificar certificado"
  },
  "contact": {
    "title": "Contacto",
    "subtitle": "¿Hablamos?",
    "lead": "Elige el motivo y se abre un correo con el asunto ya escrito.",
    "legend": "¿Sobre qué quieres escribirme?",
    "intents": {
      "job": {
        "label": "Oferta de empleo",
        "desc": "Tienes una vacante y quieres conversar",
        "subject": "Oferta de empleo (desde tu portafolio)",
        "body": "Hola Jesús,\n\nVi tu portafolio y quiero conversar contigo sobre una oferta de empleo.\n\nEmpresa y puesto:\n\nDetalles:\n\n"
      },
      "project": {
        "label": "Proyecto",
        "desc": "Necesitas desarrollar o mejorar algo",
        "subject": "Proyecto (desde tu portafolio)",
        "body": "Hola Jesús,\n\nVi tu portafolio y me gustaría hablar contigo sobre un proyecto.\n\nQué necesito:\n\nPlazo estimado:\n\n"
      },
      "other": {
        "label": "Colaboración u otra consulta",
        "desc": "Una idea, una colaboración o una pregunta",
        "subject": "Colaboración o consulta (desde tu portafolio)",
        "body": "Hola Jesús,\n\nVi tu portafolio y me gustaría escribirte sobre:\n\n"
      }
    },
    "cta": "Escribir por correo",
    "ctaHint": "Se abrirá tu aplicación de correo.",
    "ctaGmail": "¿Sin app de correo? Abrir en Gmail",
    "emailLabel": "Correo",
    "copy": "Copiar correo",
    "copied": "Copiado",
    "copiedStatus": "Correo copiado al portapapeles.",
    "copyManual": "No se pudo copiar. El correo quedó seleccionado: cópialo con Ctrl+C.",
    "lookingLabel": "Busco",
    "looking": "Puestos de IT, soporte técnico y análisis de sistemas. También desarrollo full stack.",
    "availLabel": "Disponibilidad",
    "langLabel": "Idiomas",
    "langs": "Español · Inglés B1 (certificado EF SET)",
    "alt": "Mi código y mi trayectoria"
  },
  "nav": {
    "about": "Sobre Mí",
    "stack": "Stack",
    "projects": "Proyectos",
    "experience": "Experiencia",
    "contact": "Contacto"
  },
  "footer": {
    "tagline": {
      "arepa": "Código con sazón venezolana",
      "coffee": "Código preparado con paciencia y técnica"
    },
    "backToTop": "Volver arriba",
    "builtWith": "Hecho con Astro · Tailwind CSS",
    "copyright": "© 2026 JESS<span class='zb-gradient'>ZB</span>.DEV — " + identity.identity.name,
    "counter": {
      "arepa": "arepas consumidas",
      "coffee": "cafés tomados"
    }
  },
  "theme": {
    "switchToArepa": "Haciendo las arepas...",
    "switchToCoffee": "Sirviendo café...",
    "arepaLabel": "Tema Arepa",
    "coffeeLabel": "Tema Café"
  },
  "a11y": {
    "skip": "Saltar al contenido"
  },
  "lang": {
    "es": "ES",
    "en": "EN"
  }
};

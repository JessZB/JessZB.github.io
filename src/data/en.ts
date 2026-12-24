import identity from './identity.json';

// Short bio split into its three sentences (one paragraph each in the About section)
const [bio2a, bio2b, bio2c] = identity.about.bio2_en.split(/(?<=\.)\s+/);

export default {
  "site": {
    "name": "JESSZB.DEV",
    "tagline": "Code with Venezuelan flavor",
    "description": "Portfolio of Jesús Zapata (JESSZB.DEV): Computer Engineer, IT Analyst & Full-Stack Developer with 3+ years in PHP, Node.js, TypeScript, React & AI."
  },
  "hero": {
    "greeting": "Hi, I'm Jesús Zapata",
    "name": identity.identity.name,
    "role": identity.identity.role_en,
    "subtitle": {
      "arepa": "> Building software layers, like a good arepa_",
      "coffee": "> Code that wakes you up, like the first coffee of the day_"
    },
    "cta1": "View Projects",
    "cta2": "Contact Me",
    "badge": "Available for projects · UTC-4 (VE)"
  },
  "about": {
    "title": "About Me",
    "subtitle": "The story behind the code",
    "bio": {
      "arepa": identity.about.bio_arepa_en,
      "coffee": identity.about.bio_coffee_en
    },
    "bio2": {
      "p1": bio2a,
      "p2": bio2b,
      "p3": bio2c
    },
    "stats": {
      "years": "Years of experience",
      "projects": "projects"
    },
    "avatarAlt": "Venezuelan developer anime avatar"
  },
  "stack": {
    "title": "Stack",
    "subtitle": {
      "arepa": "Technologies I've cooked code with",
      "coffee": "The arsenal I use to brew good software"
    },
    "used": "Used in {n} projects",
    "projectsWord": "projects",
    "domainsTitle": "Skills by domain",
    "domains": {
      "frontend": "Frontend",
      "backend": "Backend",
      "databases": "Databases",
      "devops": "DevOps & Tools",
      "security": "Security",
      "ai": "AI & Integrations",
      "soft": "Analysis & IT Support"
    },
    "benchTitle": "Workbench",
    "groups": {
      "base": "Core development",
      "agents": "AI agents & CLIs",
      "support": "Support"
    },
    "toolTypes": {
      "editor": "Editor",
      "aiCli": "AI CLI",
      "versioning": "Version control",
      "repos": "Repositories",
      "aiAgent": "AI Agent",
      "cloudIde": "Cloud IDE",
      "orm": "ORM",
      "apiTesting": "API Testing",
      "notes": "Notes"
    }
  },
  "projects": {
    "title": "Projects",
    "subtitle": {
      "arepa": "What I've cooked",
      "coffee": "What I've brewed"
    },
    "filters": {
      "all": "All",
      "own": "Personal",
      "collab": "Collaborative"
    },
    "shown": "Projects shown:",
    "noDemo": "No public demo",
    "viewDetails": "View details",
    "demo": "Demo",
    "code": "Code",
    "status": {
      "completed": "Completed",
      "in-progress": "In progress"
    },
    "detail": {
      "period": "Period",
      "status": "Status",
      "type": "Type",
      "techStack": "Tech stack",
      "tools": "Tools",
      "description": "Description",
      "gallery": "Gallery",
      "otherProjects": "Other projects",
      "back": "Back to projects",
      "prev": "Previous project",
      "next": "Next project",
      "contactTitle": "Interested in this kind of work?",
      "contactCta": "Get in touch",
      "problemsSolved": "Problems Solved",
      "keyFeatures": "Key Features",
      "architecture": "Architecture"
    }
  },
  "timeline": {
    "title": "Experience",
    "subtitle": "The path traveled",
    "present": "Present"
  },
  "experience": {
    "techs": "Technologies"
  },
  "education": {
    "title": "Education",
    "verify": "Verify certificate"
  },
  "contact": {
    "title": "Contact",
    "subtitle": "Let's talk?",
    "lead": "Pick a reason and an email opens with the subject already written.",
    "legend": "What would you like to write about?",
    "intents": {
      "job": {
        "label": "Job offer",
        "desc": "You have an opening and want to talk",
        "subject": "Job offer (from your portfolio)",
        "body": "Hi Jesús,\n\nI saw your portfolio and would like to talk with you about a job offer.\n\nCompany and role:\n\nDetails:\n\n"
      },
      "project": {
        "label": "Project",
        "desc": "You need something built or improved",
        "subject": "Project (from your portfolio)",
        "body": "Hi Jesús,\n\nI saw your portfolio and would like to talk with you about a project.\n\nWhat I need:\n\nEstimated timeline:\n\n"
      },
      "other": {
        "label": "Collaboration or other inquiry",
        "desc": "An idea, a collaboration or a question",
        "subject": "Collaboration or inquiry (from your portfolio)",
        "body": "Hi Jesús,\n\nI saw your portfolio and would like to write to you about:\n\n"
      }
    },
    "cta": "Write by email",
    "ctaHint": "Your email app will open.",
    "ctaGmail": "No mail app? Open in Gmail",
    "emailLabel": "Email",
    "copy": "Copy email",
    "copied": "Copied",
    "copiedStatus": "Email copied to clipboard.",
    "copyManual": "Couldn't copy. The address is selected: press Ctrl+C.",
    "lookingLabel": "Looking for",
    "looking": "IT roles, technical support and systems analysis. Also full-stack development.",
    "availLabel": "Availability",
    "langLabel": "Languages",
    "langs": "Spanish · English B1 (EF SET certified)",
    "alt": "My code and my career"
  },
  "nav": {
    "about": "About",
    "stack": "Stack",
    "projects": "Projects",
    "experience": "Experience",
    "contact": "Contact"
  },
  "footer": {
    "tagline": {
      "arepa": "Code with Venezuelan flavor",
      "coffee": "Code brewed with patience and craft"
    },
    "backToTop": "Back to top",
    "builtWith": "Built with Astro · Tailwind CSS",
    "copyright": "© 2026 JESS<span class='zb-gradient'>ZB</span>.DEV — " + identity.identity.name,
    "counter": {
      "arepa": "arepas consumed",
      "coffee": "coffees drunk"
    }
  },
  "theme": {
    "switchToArepa": "Making arepas...",
    "switchToCoffee": "Brewing coffee...",
    "arepaLabel": "Arepa Theme",
    "coffeeLabel": "Coffee Theme"
  },
  "a11y": {
    "skip": "Skip to content"
  },
  "lang": {
    "es": "ES",
    "en": "EN"
  }
};

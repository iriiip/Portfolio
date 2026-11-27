// =========================================================================
// 1. THEME TOGGLE (LIGHT / DARK MODE)
// =========================================================================
const htmlElement = document.documentElement;
const themeToggleBtn = document.getElementById('theme-toggle');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  htmlElement.classList.remove('dark');
} else {
  htmlElement.classList.add('dark');
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const isDark = htmlElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

// =========================================================================
// 2. COPY EMAIL WITH TOAST FEEDBACK
// =========================================================================
let toastTimeout;

function copyEmail() {
  const email = 'uriellopezvidal@gmail.com';
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(email).then(showToast).catch(() => fallbackCopy(email));
  } else {
    fallbackCopy(email);
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
  showToast();
}

function showToast() {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.classList.remove('opacity-0', 'translate-y-2');
  toast.classList.add('opacity-100', 'translate-y-0');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-2');
  }, 2200);
}

// =========================================================================
// 3. GITHUB PROJECTS SYNC & CUSTOM METADATA
// =========================================================================
const USE_GITHUB_API = true;
const GITHUB_USERNAME = 'iriiip';
const EXCLUDED_REPOS = ['iriiip'];

const PROJECT_OVERRIDES = {
  crownless: {
    description:
      'A roguelike game built with Godot Engine and GDScript featuring procedural mechanics and fast-paced combat.',
    technologies: ['Godot', 'GDScript'],
  },
  gymtrack: {
    description:
      'Mobile application for tracking gym workouts and training routines, powered by a Java/Spring Boot backend and a native Kotlin client.',
    technologies: ['Kotlin', 'Java', 'Spring Boot'],
  },
  cinemanager: {
    description:
      'Web application displaying cinema listings, showtimes, and movie management built with PHP and Laravel.',
    technologies: ['PHP', 'Laravel'],
  },
};

const MANUAL_PROJECTS = [
  {
    name: 'Crownless',
    description:
      'A roguelike game built with Godot Engine and GDScript featuring procedural mechanics and fast-paced combat.',
    technologies: ['Godot', 'GDScript'],
    html_url: 'https://github.com/iriiip/crownless',
    stargazers_count: 0,
  },
  {
    name: 'GymTrack',
    description:
      'Mobile application for tracking gym workouts and training routines, powered by a Java/Spring Boot backend and a native Kotlin client.',
    technologies: ['Kotlin', 'Java', 'Spring Boot'],
    html_url: 'https://github.com/iriiip/GymTrack',
    stargazers_count: 0,
  },
  {
    name: 'CineManager',
    description:
      'Web application displaying cinema listings, showtimes, and movie management built with PHP and Laravel.',
    technologies: ['PHP', 'Laravel'],
    html_url: 'https://github.com/iriiip/CineManager',
    stargazers_count: 0,
  },
];

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function resolveProjectDetails(repo) {
  const key = (repo.name || '').toLowerCase();
  const override = PROJECT_OVERRIDES[key];

  const description =
    (override && override.description) ||
    repo.description ||
    'Application repository focused on clean architecture, maintainable code, and practical functionality.';

  let technologies = [];
  if (override && Array.isArray(override.technologies) && override.technologies.length > 0) {
    technologies = override.technologies;
  } else if (Array.isArray(repo.technologies) && repo.technologies.length > 0) {
    technologies = repo.technologies;
  } else {
    if (repo.language) {
      technologies.push(repo.language);
    }
    if (Array.isArray(repo.topics) && repo.topics.length > 0) {
      repo.topics.forEach((topic) => {
        const formatted = topic.charAt(0).toUpperCase() + topic.slice(1);
        if (!technologies.some((t) => t.toLowerCase() === formatted.toLowerCase())) {
          technologies.push(formatted);
        }
      });
    }
    if (technologies.length === 0) {
      technologies = ['Java', 'Git'];
    }
  }

  return {
    description,
    technologies: technologies.slice(0, 4),
  };
}

function renderProjects(repos) {
  const grid = document.getElementById('projects-grid');
  grid.innerHTML = '';

  repos.slice(0, 3).forEach((repo) => {
    const { description, technologies } = resolveProjectDetails(repo);
    const repoUrl = repo.html_url || 'https://github.com/iriiip';

    const techSquaresHTML = technologies
      .map((tech) => `<span class="project-tech-tag">${escapeHTML(tech)}</span>`)
      .join('');

    const starBadge =
      typeof repo.stargazers_count === 'number' && repo.stargazers_count > 0
        ? `<span class="px-2 py-0.5 text-[11px] font-mono rounded-md bg-subtleLight dark:bg-subtleDark text-mutedLight dark:text-mutedDark shrink-0">★ ${repo.stargazers_count}</span>`
        : '';

    const card = document.createElement('a');
    card.href = repoUrl;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.className =
      'project-card group rounded-2xl border border-borderLight dark:border-borderDark bg-cardLight dark:bg-cardDark hover:border-brand/50 dark:hover:border-brandSoft/50 p-6 flex flex-col justify-between';

    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-2 mb-3">
          <h3 class="text-base font-semibold tracking-tight group-hover:text-brand dark:group-hover:text-brandSoft transition-colors break-words">
            ${escapeHTML(repo.name)}
          </h3>
          ${starBadge}
        </div>
        <p class="text-sm text-mutedLight dark:text-mutedDark leading-relaxed">
          ${escapeHTML(description)}
        </p>
      </div>

      <div class="pt-5 mt-5 border-t border-borderLight dark:border-borderDark flex items-end justify-between gap-3">
        <div class="flex flex-wrap gap-1.5">
          ${techSquaresHTML}
        </div>
        <span class="font-mono text-xs text-mutedLight dark:text-mutedDark group-hover:text-brand dark:group-hover:text-brandSoft transition-colors shrink-0">
          GitHub ↗
        </span>
      </div>
    `;

    grid.appendChild(card);
  });
}

async function initProjects() {
  if (!USE_GITHUB_API) {
    renderProjects(MANUAL_PROJECTS);
    return;
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=15`
    );
    if (!response.ok) throw new Error('GitHub API request failed');

    const allRepos = await response.json();
    const filteredRepos = allRepos.filter(
      (repo) => !EXCLUDED_REPOS.includes(repo.name.toLowerCase())
    );

    if (filteredRepos.length > 0) {
      renderProjects(filteredRepos.slice(0, 3));
    } else {
      renderProjects(MANUAL_PROJECTS);
    }
  } catch (error) {
    renderProjects(MANUAL_PROJECTS);
  }
}

window.addEventListener('DOMContentLoaded', initProjects);
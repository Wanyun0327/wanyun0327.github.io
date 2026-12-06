const themeToggle = document.querySelector('.theme-toggle');
const recolor = (theme) => {
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.firstElementChild.textContent = dark ? '☀' : '☾';
};

const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
let initialTheme = prefersDark ? 'dark' : 'light';
try {
  const saved = localStorage.getItem('homepage-theme');
  if (saved === 'dark' || saved === 'light') initialTheme = saved;
} catch {
  // The visual toggle still works when storage is unavailable.
}

recolor(initialTheme);
themeToggle.hidden = false;
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  recolor(next);
  try {
    localStorage.setItem('homepage-theme', next);
  } catch {
    // Keep the selected theme for this page even if it cannot be saved.
  }
});

const filters = document.querySelector('.publication-filters');
const papers = document.querySelectorAll('.bibliography .paper');
const filtersButtons = Array.from(filters.querySelectorAll('button'));

function showPapers(topic) {
  for (const paper of papers) {
    paper.hidden = topic !== 'all' && paper.dataset.topic !== topic;
  }

  for (const button of filtersButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === topic));
  }
}

filters.hidden = false;
showPapers('all');

filters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (button) showPapers(button.dataset.filter);
});

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  const paper = link && document.getElementById(link.hash.slice(1));
  if (paper?.matches('.paper[hidden]')) showPapers('all');
});

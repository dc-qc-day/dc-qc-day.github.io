// Progressive enhancement: navigation and the full program work without JavaScript.
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
const mobileViewport = window.matchMedia('(max-width: 860px)');

if (menuToggle && siteNav) {
  menuToggle.hidden = false;
  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('is-open');
  };
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    siteNav.classList.toggle('is-open', !isExpanded);
  });
  siteNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.header-inner')) closeMenu();
  });
  mobileViewport.addEventListener('change', closeMenu);
  document.documentElement.classList.add('navigation-ready');
}

const programFilters = document.querySelector('.program-filters');
const programRows = Array.from(document.querySelectorAll('.program-row'));
const filterStatus = document.querySelector('#program-filter-status');

if (programFilters && programRows.length) {
  programFilters.hidden = false;
  programFilters.addEventListener('click', (event) => {
    const selectedButton = event.target.closest('button[data-filter]');
    if (!selectedButton) return;
    const selectedSession = selectedButton.dataset.filter;
    programFilters.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button === selectedButton));
    });
    programRows.forEach((row) => {
      row.hidden = selectedSession !== 'all' && row.dataset.session !== selectedSession;
    });
    if (filterStatus) {
      const visibleCount = programRows.filter((row) => !row.hidden).length;
      filterStatus.textContent = `${selectedButton.textContent} program: ${visibleCount} sessions shown.`;
    }
  });
}

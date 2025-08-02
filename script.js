// Responsive menu toggle and project filter + lazy loading images
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });

  menuToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      navLinks.classList.toggle('show');
      e.preventDefault();
    }
  });

  // Projects data
  const projects = [
    {
      title: "Portfolio Website",
      category: "web",
      description: "Responsive portfolio website built with HTML, CSS, and JavaScript.",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com/manjeetcapslock/portfolio"
    },
    {
      title: "Currency Converter",
      category: "web",
      description: "API based currency converter using JavaScript and HTML.",
      image: "https://images.unsplash.com/photo-1581091870626-1b8016d95eae?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com/manjeetcapslock/currency-converter"
    },
    {
      title: "Face Detection ML Model",
      category: "ml",
      description: "Face detection using OpenCV and ML algorithms.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com/manjeetcapslock/face-detection"
    },
    {
      title: "Data Analysis Project",
      category: "ml",
      description: "Data analysis using Python, Pandas, and some ML.",
      image: "https://images.unsplash.com/photo-1531497865149-40e15779a934?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com/manjeetcapslock/data-analysis"
    }
  ];

  const projectsGrid = document.getElementById('projectsGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.setAttribute('tabindex', '0');
    card.innerHTML = `
      <img class="project-img" src="${project.image}" alt="${project.title}" loading="lazy" width="400" height="225" />
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.description}</p>
        <div class="project-link"><a href="${project.link}" target="_blank" rel="noopener">View Code</a></div>
      </div>
    `;
    return card;
  }

  function displayProjects(filter = 'all') {
    projectsGrid.innerHTML = '';
    const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);
    filtered.forEach(proj => {
      projectsGrid.appendChild(createProjectCard(proj));
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      displayProjects(btn.getAttribute('data-filter'));
    });
  });

  // Initial load
  displayProjects();
});

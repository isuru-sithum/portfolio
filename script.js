const skills = [
  { icon: "⌘", title: "Programming Languages", text: "Python" },
  { icon: "⌬", title: "Web Development", text: "HTML, CSS" },
  { icon: "◉", title: "Database", text: "Supabase (used in my projects)" },
  { icon: "⌁", title: "Tools & Platforms", text: "Git, GitHub, VS Code, Vercel" },
  { icon: "♚", title: "Other Skills", text: "Problem Solving, Teamwork, Communication" },
  { icon: "◌", title: "Currently Learning", text: "JavaScript, Django, Node.js" }
];

// Each project can list one or more links, e.g.:
// links: [{ label: "Live Demo", url: "https://..." }, { label: "Source Code", url: "https://github.com/..." }]
const projects = [
  {
    title: "Folio — Academic Progress Tracker",
    description: `A personalized academic workspace to organize courses, textbooks, 
    and study materials, track progress, and manage study goals through 
    interactive checklists and progress trackers. Built with HTML, CSS, JavaScript, 
    and Supabase, Folio features secure authentication, cross-device data 
    synchronization, and backup/restore functionality in a clean, intuitive interface.`,
    image: "assets/images/projects/academic-tracker.png",
    fallback: "assets/images/projects/project-placeholder.svg",
    tags: ["JavaScript", "HTML", "CSS"],
    links: [
      { label: "Live Demo", url: "https://folio-academic-tracker.vercel.app/" },
      { label: "Source Code", url: "https://github.com/isuru-sithum/academic_tracker" }
    ]
  },
  {
    title: "TradeLens — Crypto Trading Discipline Journal",
    description: `A discipline-first trading journal that helps crypto traders see 
    whether their results come from bad setups or broken rules. Built with React, 
    TypeScript, and Supabase, TradeLens features secure authentication, automatic 
    PnL and risk calculations, a pre-trade checklist with rule-adherence tracking, 
    and an analytics dashboard comparing performance when the plan was followed 
    versus broken.`,
    image: "assets/images/projects/tradelens.png",
    fallback: "assets/images/projects/project-placeholder.svg",
    tags: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    links: [
      { label: "Live Demo", url: "https://tradelens-tradingjournal.vercel.app/" },
      { label: "Source Code", url: "https://github.com/isuru-sithum/tradelens" }
    ]
  }
];

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = skills.map(skill => `
    <article class="skill-card">
      <div class="skill-icon">${skill.icon}</div>
      <h3>${skill.title}</h3>
      <p>${skill.text}</p>
    </article>
  `).join("");
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");

  if (projects.length === 0) {
    grid.innerHTML = `<p style="color:#9aa7bd">No projects have been added yet.</p>`;
    return;
  }

  grid.innerHTML = projects.map((project, index) => `
    <article class="project-card" data-index="${index}" tabindex="0" role="button" aria-label="View details for ${project.title}">
      <div class="project-image">
        <img
          src="${project.image}"
          alt="${project.title}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${project.fallback}'"
        >
      </div>
      <div class="project-content">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tags">
          ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".project-card").forEach(card => {
    const open = () => openProjectModal(projects[card.dataset.index], card);
    card.addEventListener("click", open);

    // Keyboard support: Enter opens on keydown; Space opens on keyup (like a native button)
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.repeat) {
        e.preventDefault();
        open();
      } else if (e.key === " ") {
        e.preventDefault(); // stop the page from scrolling
      }
    });
    card.addEventListener("keyup", e => {
      if (e.key === " ") open();
    });
  });
}

// ---------------- PROJECT MODAL ----------------
const projectModal = document.getElementById("projectModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTags = document.getElementById("modalTags");
const modalLinks = document.getElementById("modalLinks");
const modalClose = document.getElementById("modalClose");

let lastFocusedElement = null;

function openProjectModal(project, trigger) {
  lastFocusedElement = trigger || document.activeElement;

  modalImage.src = project.image;
  modalImage.alt = project.title;
  modalImage.onerror = () => {
    modalImage.onerror = null;
    modalImage.src = project.fallback;
  };

  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalTags.innerHTML = project.tags.map(tag => `<span class="tag">${tag}</span>`).join("");

  const links = project.links && project.links.length ? project.links : [{ label: "View Project", url: "#" }];
  modalLinks.innerHTML = links.map(link => `
    <a href="${link.url}" target="_blank" rel="noopener" class="btn btn-primary">${link.label} <span>↗</span></a>
  `).join("");

  projectModal.classList.add("open");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeProjectModal() {
  projectModal.classList.remove("open");
  document.body.classList.remove("modal-open");

  if (lastFocusedElement) {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

modalClose.addEventListener("click", closeProjectModal);
projectModal.addEventListener("click", e => {
  if (e.target === projectModal) closeProjectModal();
});
document.addEventListener("keydown", e => {
  if (!projectModal.classList.contains("open")) return;

  if (e.key === "Escape") {
    closeProjectModal();
    return;
  }

  // Keep Tab focus inside the open modal
  if (e.key === "Tab") {
    const focusable = projectModal.querySelectorAll("a[href], button");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

// ---------------- NAVIGATION ----------------
const sections = [...document.querySelectorAll("main section[id], .scroll-target")];
const navLinks = [...document.querySelectorAll(".nav-links a")];

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.target.id) {
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

sections.forEach(section => observer.observe(section));

// ---------------- MOBILE MENU ----------------
const menuBtn = document.getElementById("menuBtn");
const navLinksContainer = document.getElementById("navLinks");

function setMenuOpen(isOpen) {
  navLinksContainer.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

menuBtn.addEventListener("click", () => {
  setMenuOpen(!navLinksContainer.classList.contains("open"));
});

navLinks.forEach(link => link.addEventListener("click", () => setMenuOpen(false)));

// ---------------- THEME BUTTON ----------------
const themeBtn = document.getElementById("themeBtn");

function readSavedTheme() {
  try { return localStorage.getItem("theme"); } catch { return null; }
}

function applyTheme(isBright) {
  document.body.classList.toggle("bright", isBright);
  themeBtn.setAttribute("aria-pressed", String(isBright));
}

applyTheme(readSavedTheme() === "bright");

themeBtn.addEventListener("click", () => {
  const isBright = !document.body.classList.contains("bright");
  applyTheme(isBright);
  try { localStorage.setItem("theme", isBright ? "bright" : "dark"); } catch { /* storage unavailable */ }
});

// ---------------- FOOTER YEAR ----------------
document.getElementById("year").textContent = new Date().getFullYear();

renderSkills();
renderProjects();

/* ==========================================================
   JSON-Driven Portfolio
   Flow: fetch data/portfolio.json -> parse -> render into DOM
   ========================================================== */

"use strict";

const DATA_URL = "data/portfolio.json"; // relative path: works on GitHub Pages subpaths

// Small helper: create an element with optional class and text.
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

// Small helper: is this an external link (opens in new tab)?
function isExternal(url) {
  return /^https?:\/\//i.test(url);
}

function setLinkTarget(a, url) {
  a.href = url;
  if (isExternal(url)) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
}

/* ---------------------------------------------------------
   1. LOADING THE JSON
   --------------------------------------------------------- */
async function loadPortfolio() {
  const loading = document.getElementById("loading");
  const error = document.getElementById("error");
  const main = document.getElementById("main");

  // Show loading state
  loading.hidden = false;
  error.hidden = true;
  main.hidden = true;

  try {
    const response = await fetch(DATA_URL, { cache: "no-cache" });

    // Check whether the response is successful before parsing
    if (!response.ok) {
      throw new Error(`Server responded with ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    renderPortfolio(data);

    loading.hidden = true;
    main.hidden = false;
    initAfterRender();
  } catch (err) {
    console.warn("Portfolio failed to load:", err);
    loading.hidden = true;
    error.hidden = false;
    document.getElementById("errorMessage").textContent =
      "The portfolio data could not be loaded. Please check your connection and try again. (" + err.message + ")";
  }
}

/* ---------------------------------------------------------
   2. RENDERING
   --------------------------------------------------------- */
function renderPortfolio(data) {
  renderHero(data.personalInfo);
  renderAbout(data.about);
  renderSkills(data.skills);
  renderProjects(data.projects);
  renderEducation(data.education);
  renderContact(data.personalInfo, data.contact, data.socialLinks);
  renderFooter(data.personalInfo, data.footer, data.socialLinks);
}

function renderHero(info) {
  document.title = `${info.name} | Portfolio`;
  document.getElementById("brand").textContent = info.shortName || info.name;
  document.getElementById("heroGreeting").textContent = info.greeting;
  document.getElementById("heroName").textContent = info.name;
  document.getElementById("heroRole").textContent = info.title;
  document.getElementById("heroTagline").textContent = info.tagline;

  const img = document.getElementById("heroImage");
  img.src = info.profileImage;
  img.alt = info.profileImageAlt || `Photo of ${info.name}`;

  const actions = document.getElementById("heroActions");
  actions.innerHTML = "";
  info.cta.forEach((cta) => {
    const a = createEl("a", `btn btn-${cta.style || "primary"}`, cta.label);
    setLinkTarget(a, cta.link);
    actions.appendChild(a);
  });
}

function renderAbout(about) {
  const text = document.getElementById("aboutText");
  text.innerHTML = "";
  about.paragraphs.forEach((p) => text.appendChild(createEl("p", "", p)));

  const interests = document.getElementById("aboutInterests");
  interests.innerHTML = "";
  about.interests.forEach((item) => interests.appendChild(createEl("li", "tag", item)));

  const goals = document.getElementById("aboutGoals");
  goals.innerHTML = "";
  about.goals.forEach((goal) => goals.appendChild(createEl("li", "", goal)));
}

function renderSkills(skills) {
  const list = document.getElementById("skillsList");
  list.innerHTML = "";

  skills.forEach((group) => {
    const card = createEl("article", "card skill-card");
    const heading = createEl("h3", "skill-heading");
    if (group.icon) heading.appendChild(createEl("span", "skill-icon", group.icon)).setAttribute("aria-hidden", "true");
    heading.appendChild(document.createTextNode(group.category));
    card.appendChild(heading);

    const ul = createEl("ul", "tag-list");
    group.items.forEach((item) => ul.appendChild(createEl("li", "tag", item)));
    card.appendChild(ul);

    list.appendChild(card);
  });
}

// Keep the full list so the filter/search feature can re-render.
let allProjects = [];

function renderProjects(projects) {
  allProjects = projects;
  buildProjectFilters(projects);
  displayProjects(projects);
}

function displayProjects(projects) {
  const list = document.getElementById("projectsList");
  list.innerHTML = "";

  if (projects.length === 0) {
    list.appendChild(createEl("p", "empty-state", "No projects match your search."));
  }

  projects.forEach((project) => {
    const card = createEl("article", "card project-card");

    const img = createEl("img", "project-image");
    img.src = project.image;
    img.alt = project.imageAlt || `Screenshot of ${project.title}`;
    img.loading = "lazy";
    img.width = 640;
    img.height = 400;
    card.appendChild(img);

    const body = createEl("div", "project-body");
    body.appendChild(createEl("h3", "project-title", project.title));
    body.appendChild(createEl("p", "project-desc", project.description));

    const tech = createEl("ul", "tag-list tech-list");
    tech.setAttribute("aria-label", "Technologies used");
    project.technologies.forEach((t) => tech.appendChild(createEl("li", "tag tag-small", t)));
    body.appendChild(tech);

    const link = createEl("a", "btn btn-outline btn-small", project.linkLabel || "View Project");
    setLinkTarget(link, project.link);
    link.setAttribute("aria-label", `${project.linkLabel || "View Project"}: ${project.title}`);
    body.appendChild(link);

    card.appendChild(body);
    list.appendChild(card);
  });

  const count = document.getElementById("projectCount");
  count.textContent = `Showing ${projects.length} of ${allProjects.length} projects`;
}

function renderEducation(education) {
  const list = document.getElementById("educationList");
  list.innerHTML = "";

  education.forEach((edu) => {
    const li = createEl("li", "timeline-item");
    const article = createEl("article", "card timeline-card");
    article.appendChild(createEl("p", "timeline-years", edu.years));
    article.appendChild(createEl("h3", "", edu.program));
    article.appendChild(createEl("p", "timeline-school", edu.institution));
    article.appendChild(createEl("p", "", edu.description));
    li.appendChild(article);
    list.appendChild(li);
  });
}

function buildSocialItems(container, socialLinks, showLabel) {
  container.innerHTML = "";
  socialLinks.forEach((social) => {
    const li = createEl("li");
    const a = createEl("a", showLabel ? "social-link" : "footer-link");
    setLinkTarget(a, social.url);
    if (social.icon) {
      const icon = createEl("span", "social-icon", social.icon);
      icon.setAttribute("aria-hidden", "true");
      a.appendChild(icon);
    }
    a.appendChild(document.createTextNode(social.platform));
    li.appendChild(a);
    container.appendChild(li);
  });
}

function renderContact(info, contact, socialLinks) {
  document.getElementById("contactMessage").textContent = contact.message;

  const email = document.getElementById("contactEmail");
  email.href = `mailto:${info.email}`;
  email.textContent = `✉ ${info.email}`;
  email.dataset.email = info.email;

  buildSocialItems(document.getElementById("socialList"), socialLinks, true);
}

function renderFooter(info, footer, socialLinks) {
  const year = new Date().getFullYear();
  document.getElementById("footerText").textContent =
    `© ${year} ${info.name}. All rights reserved. ${footer.text}`;
  buildSocialItems(document.getElementById("footerSocial"), socialLinks, false);
}

/* ---------------------------------------------------------
   3. INTERACTIVE FEATURES
   --------------------------------------------------------- */

// Feature 1: Mobile navigation menu
function initMobileMenu() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");

  function closeMenu() {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Close the menu after choosing a link or pressing Escape
  menu.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      closeMenu();
      toggle.focus();
    }
  });
}

// Feature 2: Dark / light mode (remembered with localStorage)
function initThemeToggle() {
  const btn = document.getElementById("themeToggle");
  const icon = btn.querySelector(".theme-icon");
  const root = document.documentElement;

  function currentTheme() {
    const attr = root.getAttribute("data-theme");
    if (attr) return attr;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function updateButton(theme) {
    icon.textContent = theme === "dark" ? "☀️" : "🌙";
    btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }

  updateButton(currentTheme());

  btn.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    updateButton(next);
  });
}

// Feature 3: Project filter by technology + live search
let activeFilter = "All";

function buildProjectFilters(projects) {
  const container = document.getElementById("projectFilters");
  container.innerHTML = "";

  // Unique list of technologies, generated from the JSON data
  const techs = ["All", ...new Set(projects.flatMap((p) => p.technologies))];

  techs.forEach((tech) => {
    const btn = createEl("button", "filter-btn", tech);
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(tech === activeFilter));
    btn.addEventListener("click", () => {
      activeFilter = tech;
      container.querySelectorAll(".filter-btn").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.textContent === tech))
      );
      applyProjectFilters();
    });
    container.appendChild(btn);
  });
}

function applyProjectFilters() {
  const query = document.getElementById("projectSearch").value.trim().toLowerCase();

  const filtered = allProjects.filter((p) => {
    const matchesTech = activeFilter === "All" || p.technologies.includes(activeFilter);
    const haystack = [p.title, p.description, ...p.technologies].join(" ").toLowerCase();
    return matchesTech && haystack.includes(query);
  });

  displayProjects(filtered);
}

function initProjectSearch() {
  document.getElementById("projectSearch").addEventListener("input", applyProjectFilters);
}

// Feature 4: Active navigation link highlight while scrolling
function initActiveNav() {
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

// Feature 5: Back-to-top button
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById("brand").focus({ preventScroll: true });
  });
}

// Feature 6: Copy email to clipboard
function initCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  const feedback = document.getElementById("copyFeedback");
  btn.addEventListener("click", async () => {
    const email = document.getElementById("contactEmail").dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      feedback.textContent = "Email copied to clipboard!";
    } catch {
      feedback.textContent = `Copy failed. My email is ${email}`;
    }
    setTimeout(() => (feedback.textContent = ""), 3000);
  });
}

// Feature 7: Fade-in sections on scroll
function initRevealOnScroll() {
  const items = document.querySelectorAll(".section-title, .card");
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  items.forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
}

// Feature 8: 3D parallax hero.
// Each hero layer reads --px/--py (pointer) and --sp (scroll) in CSS and moves
// by a different amount, so near layers move more than far ones.
function initParallaxHero() {
  const hero = document.getElementById("home");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let targetX = 0, targetY = 0, x = 0, y = 0, frame = null;

  function tick() {
    // Ease toward the target so the motion feels smooth and floaty
    x += (targetX - x) * 0.08;
    y += (targetY - y) * 0.08;
    hero.style.setProperty("--px", x.toFixed(3));
    hero.style.setProperty("--py", y.toFixed(3));
    frame = Math.abs(targetX - x) > 0.001 || Math.abs(targetY - y) > 0.001
      ? requestAnimationFrame(tick)
      : null;
  }
  function start() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return; // touch screens use scroll depth only
    const rect = hero.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    targetY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    start();
  });
  hero.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    start();
  });

  function onScroll() {
    const progress = Math.min(Math.max(window.scrollY / hero.offsetHeight, 0), 1);
    hero.style.setProperty("--sp", progress.toFixed(3));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// Features that depend on rendered content run after the data loads.
let featuresReady = false;
function initAfterRender() {
  if (featuresReady) return;
  featuresReady = true;
  initActiveNav();
  initProjectSearch();
  initCopyEmail();
  initRevealOnScroll();
}

/* ---------------------------------------------------------
   4. START
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initThemeToggle();
  initBackToTop();
  initParallaxHero();
  document.getElementById("retryBtn").addEventListener("click", loadPortfolio);
  loadPortfolio();
});

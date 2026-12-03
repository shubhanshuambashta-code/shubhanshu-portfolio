import { projectAnchor } from "./content.js";

(() => {
  const data = window.PORTFOLIO;
  const hasPlaceholder = value => !value || /^\[.*\]$/.test(value);
  document.querySelectorAll("[data-content]").forEach(el => {
    const value = data[el.dataset.content];
    if (value) el.textContent = value;
  });
  document.querySelectorAll("[data-link]").forEach(link => {
    const value = data.links[link.dataset.link];
    if (!value || value === "#") {
      link.href = "#contact";
      link.classList.add("is-placeholder");
    } else {
      link.href = link.dataset.link === "email" && !value.startsWith("mailto:") ? `mailto:${value}` : value;
      link.classList.remove("is-placeholder");
    }
  });
  document.querySelectorAll("[data-content=name]").forEach(el => el.textContent = data.name);
  document.title = `${data.name} — ${data.role}`;
  document.querySelector('meta[property="og:title"]').content = `${data.name} — ${data.role}`;

  const projectGrid = document.querySelector("#project-grid");
  projectGrid.innerHTML = data.projects.map((p, index) => `
      <article id="${projectAnchor(p.title)}" class="project-card${index === 0 ? " project-featured" : ""}">
        <div class="project-study" aria-hidden="true">
          <svg viewBox="0 0 560 300"><use href="/project-studies.svg#${projectAnchor(p.title).slice("project-".length)}"></use></svg>
        </div>
        <div class="project-card-body">
        <div class="project-meta"><span>${p.category.toUpperCase()}</span><span>${p.year}</span></div>
        <h3>${p.title}</h3><p>${p.description}</p>
        ${p.details ? `<details class="project-detail"><summary>Features and stack <span aria-hidden="true">+</span></summary><div class="detail-content"><ul>${p.details.features.map(feature => `<li>${feature}</li>`).join("")}</ul><h4>Stack</h4><div class="detail-tags">${p.details.stack.map(item => `<span>${item}</span>`).join("")}</div>${p.details.note ? `<p class="detail-note">${p.details.note}</p>` : ""}</div></details>` : ""}
        <div class="project-bottom"><div class="project-links">${p.demo ? `<a href="${p.demo}" target="_blank" rel="noreferrer">Live demo ↗</a>` : ""}${p.source ? `<a href="${p.source}" target="_blank" rel="noreferrer">Source ↗</a>` : ""}${(p.related ?? []).map(link => `<a href="${link.url}" target="_blank" rel="noreferrer">${link.label} ↗</a>`).join("")}</div></div>
        </div>
      </article>`).join("");

  const achievementSection = document.querySelector("#achievements");
  const achievementList = document.querySelector("#achievement-list");
  const achievements = Array.isArray(data.achievements) ? data.achievements : [];
  achievementSection.hidden = achievements.length === 0;
  achievements.forEach(achievement => {
    const card = document.createElement("article");
    card.className = "achievement-card";

    const badge = document.createElement("div");
    badge.className = "achievement-rank";
    badge.setAttribute("aria-hidden", "true");
    const place = document.createElement("span");
    place.textContent = achievement.placement || "Award";
    const placeLabel = document.createElement("small");
    placeLabel.textContent = "PLACE";
    badge.append(place, placeLabel);

    const copy = document.createElement("div");
    copy.className = "achievement-copy";
    const scope = document.createElement("p");
    scope.className = "achievement-kicker";
    scope.textContent = achievement.scope || "Achievement";
    const title = document.createElement("h3");
    title.textContent = achievement.title || "Achievement";
    const description = document.createElement("p");
    description.textContent = achievement.description || "";
    copy.append(scope, title, description);

    card.append(badge, copy);
    achievementList.append(card);
  });

  const credentials = document.querySelector("#credential-list");
  data.certifications.forEach(credential => {
    const item = document.createElement("li");
    const heading = document.createElement("h3");
    if (credential.url) {
      const link = document.createElement("a");
      link.href = credential.url;
      link.textContent = credential.title;
      heading.append(link);
    } else {
      heading.textContent = credential.title;
    }

    const issuer = document.createElement("p");
    issuer.textContent = credential.issuer;
    const details = document.createElement("p");
    details.className = "credential-meta";
    details.textContent = `${credential.type} · ${credential.date}`;
    item.append(heading, issuer, details);
    credentials.append(item);
  });

  const skills = document.querySelector("#skills-list");
  skills.innerHTML = data.skills.filter(s => s.items.length && !hasPlaceholder(s.area)).map(s => `<div class="skill-row"><h4>${s.area}</h4><div>${s.items.filter(x => !hasPlaceholder(x)).map(x => `<span>${x}</span>`).join("")}</div></div>`).join("");

  const toggle = document.querySelector(".section-toggle");
  const nav = document.querySelector("#primary-nav");

  function setNavigationOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.hidden = !open;
  }

  toggle.addEventListener("click", () => setNavigationOpen(nav.hidden));
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      setNavigationOpen(false);
      const section = document.getElementById(link.hash.slice(1));
      if (!section) return;
      section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
    });
  });

  document.addEventListener("click", event => {
    if (!nav.hidden && !toggle.contains(event.target) && !nav.contains(event.target)) {
      setNavigationOpen(false);
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !nav.hidden) {
      setNavigationOpen(false);
      toggle.focus();
    }
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("in-view"); observer.unobserve(entry.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".section-heading, .about-grid").forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll(".section-heading, .project-card, .about-grid").forEach(el => el.classList.add("in-view"));
  }
})();

export {};

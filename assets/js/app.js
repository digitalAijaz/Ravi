/* Site renderer. All content comes from window.SITE_DATA (built from data/*.json by build.py). */
(function () {
  "use strict";
  const D = window.SITE_DATA;
  if (!D) {
    document.getElementById("app").innerHTML =
      '<div class="container section"><div class="empty">Site data not found. Run <code>python build.py</code> first.</div></div>';
    return;
  }

  const P = D.profile;
  const PUB = D.publications_journals;
  const CONF = D.publications_conferences.conferences;
  const GRP = D.group;
  const PF = D.projects_and_facilities;
  const TW = D.talks_workshops_courses_activities;
  const AW = D.awards;
  const IMG_BASE = D.images.base;

  /* ---------- helpers ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Removes the backup's internal review notes (e.g. "[VERIFY ...]", "(end text truncated in source)").
  const clean = (s) => String(s == null ? "" : s)
    .replace(/\s*\[[^\]]*VERIFY[^\]]*\]/g, "")
    .replace(/\s*\([^)]*(?:source|duplicate)[^)]*\)/gi, "")
    .trim();
  const yearOf = (y) => { const m = String(y).match(/\d{4}/); return m ? m[0] : "—"; };
  const initials = (n) => n.replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s+/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const img = (path) => (/^https?:/.test(path) ? path : IMG_BASE + path);
  const highlightSelf = (a) => esc(a).replace(/(Ravi Kumar Gangwar|R\.\s?K\.\s?Gangwar|RK Gangwar|R K Gangwar)/g, "<b>$1</b>");
  const statusBadge = (s) => {
    const v = clean(s);
    if (!v) return "";
    return `<span class="badge dot ${/ongoing/i.test(v) ? "warn" : "ok"}">${esc(v)}</span>`;
  };

  const ICON = {
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    antenna: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12v10M8 22h8"/><circle cx="12" cy="9" r="2"/><path d="M7.8 4.8a6 6 0 0 0 0 8.4M16.2 4.8a6 6 0 0 1 0 8.4M5 2a10 10 0 0 0 0 14M19 2a10 10 0 0 1 0 14"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
  };
  const LINKEDIN_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>';
  // Coloured round icon links on a person card: email, LinkedIn, CV.
  const personIcons = (m) => {
    const a = [];
    if (m.email) a.push(`<a class="pi pi-mail" href="mailto:${esc(m.email)}" title="Email" aria-label="Email ${esc(m.name)}">${ICON.mail}</a>`);
    if (m.linkedin) a.push(`<a class="pi pi-in" href="${esc(m.linkedin)}" target="_blank" rel="noopener" title="LinkedIn" aria-label="LinkedIn profile of ${esc(m.name)}">${LINKEDIN_SVG}</a>`);
    if (m.cv) a.push(`<a class="pi pi-cv" href="${esc(m.cv)}" title="CV" aria-label="CV of ${esc(m.name)}">${ICON.doc}</a>`);
    return a.length ? `<div class="person-icons">${a.join("")}</div>` : "";
  };

  ICON.layers = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/></svg>';
  ICON.flask = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2h6M10 2v7L4.5 19A2 2 0 0 0 6.3 22h11.4a2 2 0 0 0 1.8-3L14 9V2"/><path d="M7 15h10"/></svg>';
  ICON.drone = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 5.5h6M16.5 5.5h6"/><path d="M4.5 5.5v3.5M19.5 5.5v3.5M4.5 9h15"/><rect x="8.5" y="9" width="7" height="4.5" rx="2"/><circle cx="12" cy="16" r="1.3"/><path d="m9.5 13.5-2 5M14.5 13.5l2 5M6.5 18.5h2M15.5 18.5h2"/></svg>';
  const interestIcons = [ICON.antenna, ICON.grid, ICON.chip, ICON.heart, ICON.drone];

  const avatar = (name, src) => src
    ? `<img class="avatar" src="${esc(src)}" alt="${esc(name)}" loading="lazy" onerror="this.outerHTML='<div class=&quot;avatar&quot;>${esc(initials(name))}</div>'">`
    : `<div class="avatar">${esc(initials(name))}</div>`;

  const pageHero = (eyebrow, title, sub) => `
    <section class="page-hero"><div class="container fade-in">
      <div class="eyebrow">${esc(eyebrow)}</div>
      <h1>${esc(title)}</h1>
      ${sub ? `<p>${sub}</p>` : ""}
    </div></section>`;

  /* ---------- derived numbers (counted from the data files) ---------- */
  const N = {
    journals: PUB.journals.length,
    confs: CONF.length,
    projects: PF.sponsored_projects.filter((p) => p.category !== "Capacity building").length,
    talks: TW.invited_talks.length,
    phd: GRP.phd_supervision.length,
    mtech: GRP.mtech_supervision.length,
  };

  /* ---------- navigation ---------- */
  // Drone Electronics Lab has moved to its own website. Replace this URL with the
  // actual address where the new Drone Lab site is hosted.
  const DRONE_LAB_URL = "https://digitalaijaz.github.io/Ravi-DroneLab/";
  // [page key, menu label] - each one is its own HTML file (index.html for home).
  // [page key, label] or [label, [[page key, label], ...]] for a drop-down
  const NAV = [
    ["home", "Home"],
    ["About", [["about", "Profile"], ["administration", "Administration"], ["teaching", "Teaching"], ["supervision", "Supervision"]]],
    ["Research", [["research", "Research Areas"], ["facilities", "Facilities"], ["publications", "Publications"]]],
    ["projects", "Projects"], ["group", "Group"], ["activities", "Activities"], ["awards", "Awards"], ["gallery", "Gallery"], [DRONE_LAB_URL, "Drone Lab"],
  ];
  const pageUrl = (k) => /^https?:/.test(k) ? k : (k === "home" ? "index.html" : k + ".html");
  const PAGE = document.body.dataset.page || "home";
  const nav = document.getElementById("site-nav");
  const navLink = ([k, l]) => `<a href="${pageUrl(k)}"${k === PAGE ? ' class="active" aria-current="page"' : ""}>${l}</a>`;
  nav.innerHTML = NAV.map((item) => Array.isArray(item[1])
    ? `<div class="nav-dd"><button type="button" class="nav-dd-btn${item[1].some(([k]) => k === PAGE) ? " active" : ""}" aria-haspopup="true" aria-expanded="false">${item[0]}<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button><div class="nav-menu">${item[1].map(navLink).join("")}</div></div>`
    : navLink(item)).join("");
  nav.addEventListener("click", (e) => {
    const b = e.target.closest(".nav-dd-btn"); if (!b) return;
    const dd = b.parentElement, open = !dd.classList.contains("open");
    nav.querySelectorAll(".nav-dd.open").forEach((d) => { d.classList.remove("open"); d.firstChild.setAttribute("aria-expanded", "false"); });
    if (open) { dd.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".nav-dd")) nav.querySelectorAll(".nav-dd.open").forEach((d) => d.classList.remove("open")); });
  const toggle = document.querySelector(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    nav.querySelectorAll(".nav-dd.open").forEach((d) => { d.classList.remove("open"); d.querySelector(".nav-dd-btn")?.setAttribute("aria-expanded", "false"); });
  });

  /* ---------- dark / light theme ---------- */
  const themeBtn = document.querySelector(".theme-toggle");
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const isDark = () => (document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
  const paintThemeBtn = () => { themeBtn.innerHTML = isDark() ? SUN : MOON; };
  themeBtn.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
    paintThemeBtn();
  });
  paintThemeBtn();

  /* ================= PAGES ================= */

  const countWord = (n, w) => `${["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"][n] || n} ${w}${n === 1 ? "" : "s"}`;
  function home() {
    const L = P.links;
    const bio = [
      P.bio_condensed[0],
      `He has published ${N.journals} papers in international journals and ${N.confs} papers in conference proceedings, along with ${countWord(PUB.books.filter((x) => x.type === "Book").length, "book")}, ${countWord(PUB.books.filter((x) => x.type !== "Book").length, "book chapter")}${PUB.patents ? ` and ${countWord(PUB.patents.length, "patent")}` : ""}. His research covers ${P.research_interests.slice(0, -1).join(", ")} and ${P.research_interests.slice(-1)[0]}.`,
      `He has been Principal / Co-Principal Investigator on ${N.projects} sponsored research projects funded by agencies including MeitY, DST, SERB, DRDO and ISRO, and has guided ${GRP.phd_supervision.filter((p) => p.completed).length} Ph.D. scholars and ${GRP.mtech_supervision.filter((p) => /completed/i.test(p.status)).length} M.Tech. students to completion.`,
      P.bio_condensed[3],
    ];
    const slider = D.images.home_slider.map((p) => `<img src="${esc(img(p))}" alt="Research group and events" loading="lazy" onerror="this.remove()">`).join("");
    return `
    <section class="hero"><div class="container">
      <div class="fade-in">
        <h1>${esc(P.name)}</h1>
        <p class="role">${esc(P.designation)}</p>
        <ul class="chips">${P.research_interests.map((r) => `<li class="chip">${esc(r)}</li>`).join("")}</ul>
        <div class="btn-row">
          <a class="btn btn-primary" href="${esc(L.cv_pdf)}" target="_blank" rel="noopener">${ICON.doc} Curriculum Vitae</a>
          <a class="btn btn-ghost" href="${esc(L.google_scholar)}" target="_blank" rel="noopener">Google Scholar</a>
          <a class="btn btn-ghost" href="${esc(L.scopus)}" target="_blank" rel="noopener">Scopus</a>
          <a class="btn btn-ghost" href="${esc(L.irins)}" target="_blank" rel="noopener">IRINS</a>
          <a class="btn btn-ghost" href="${esc(L.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
        </div>
        <div class="hero-contact">${P.emails.map((e) => `<a href="mailto:${esc(e)}">${esc(e)}</a>`).join("")}</div>
      </div>
      <div class="portrait-wrap fade-in">
        <img class="portrait" src="${esc(img(D.images.profile))}" alt="${esc(P.name)}" onerror="this.style.visibility='hidden'">
      </div>
    </div></section>

    <div class="container">
      <div class="stats">
        <div class="stat"><b>${N.journals}</b><span>Journal papers</span></div>
        <div class="stat"><b>${N.confs}</b><span>Conference papers</span></div>
        <div class="stat"><b>${N.projects}</b><span>Sponsored projects</span></div>
        <div class="stat"><b>${N.phd}</b><span>Ph.D. scholars supervised</span></div>
        <div class="stat"><b>${N.talks}</b><span>Invited talks</span></div>
        ${P.citation_metrics ? `<div class="stat"><b>${esc(P.citation_metrics.citations)}</b><span>Citations (Google Scholar)</span></div>
        <div class="stat"><b>${esc(P.citation_metrics.h_index)}</b><span>h-index</span></div>
        <div class="stat"><b>${esc(P.citation_metrics.i10_index)}</b><span>i10-index</span></div>` : ""}
      </div>
    </div>

    <section class="section"><div class="container split">
      <div>
        <div class="eyebrow">About</div>
        <h2>Antennas, microwaves &amp; electromagnetics</h2>
        ${bio.map((p) => `<p>${esc(p)}</p>`).join("")}
        <a class="btn btn-outline" href="about.html">Education &amp; experience →</a>
      </div>
      <div class="grid">
        <div class="card">
          <h3>Selected honours</h3>
          <ul class="list-clean list-check">${P.home_page_highlights.awards.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
        </div>
        <div class="card">
          <h3>Professional memberships</h3>
          <ul class="list-clean list-check">${P.home_page_highlights.memberships.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
        </div>
      </div>
    </div></section>

    <section class="section alt"><div class="container">
      <div class="section-head"><div class="eyebrow">Research interests</div><h2>Areas of work</h2></div>
      <div class="grid grid-auto">
        ${P.research_interests.map((r, i) => `<div class="card card-hover"><div class="icon-badge">${interestIcons[i % interestIcons.length]}</div><h3>${esc(r)}</h3></div>`).join("")}
      </div>
    </div></section>

    <section class="section"><div class="container">
      <div class="section-head"><div class="eyebrow">Explore</div><h2>Quick links</h2></div>
      <div class="grid grid-3">
        ${[
          ["publications", ICON.book, "Publications", `${N.journals} journal and ${N.confs} conference papers, searchable by title, author and year.`],
          ["projects", ICON.antenna, "Sponsored projects", `${N.projects} sponsored research projects funded by MeitY, DST, SERB, DRDO, ISRO and others.`],
          ["group", ICON.users, "Research group", "Current members, project staff and alumni."],
        ].map(([r, ic, t, d]) => `<a class="card card-hover" href="${pageUrl(r)}" style="color:inherit;text-decoration:none"><div class="icon-badge">${ic}</div><h3>${t}</h3><p class="muted mt-0" style="margin:0">${d}</p></a>`).join("")}
      </div>
    </div></section>

    <section class="section tight alt"><div class="container">
      <div class="section-head" style="margin-bottom:20px"><div class="eyebrow">Gallery</div><h2>Moments</h2></div>
      <div class="gallery">${slider}</div>
    </div></section>`;
  }

  function about() {
    const edu = P.education.map((e) => `<li><div class="when">${esc(e.from)} – ${esc(e.to)}</div><h4>${esc(e.degree)}, ${esc(e.field)}</h4><p>${esc(e.institution)}</p></li>`).join("");
    const exp = P.experience.slice().reverse().map((e) => {
      const to = /continue/i.test(e.to) ? "Present" : clean(e.to);
      return `<li><div class="when">${esc(e.from)} – ${esc(to)}</div><h4>${esc(e.position)}</h4><p>${esc(e.institution)}</p></li>`;
    }).join("");
    return pageHero("About", "Education & Experience", esc(P.designation)) + `
    <section class="section"><div class="container">
      <div class="grid grid-2">
        <div class="card"><h3 style="margin-bottom:20px">Professional experience</h3><ol class="timeline">${exp}</ol></div>
        <div>
          <div class="card" style="margin-bottom:20px"><h3 style="margin-bottom:20px">Education</h3><ol class="timeline">${edu}</ol></div>
          <div class="card"><div class="meta">Professional experience</div><h2 class="mt-0" style="margin:0">${esc(P.totals.professional_experience)}</h2></div>
        </div>
      </div>
    </div></section>

    <section class="section alt"><div class="container">
      <div class="section-head"><div class="eyebrow">Memberships</div><h2>Professional bodies</h2></div>
      <div class="table-wrap"><table>
        <thead><tr><th>Body</th><th>Grade</th><th>Membership no.</th></tr></thead>
        <tbody>${P.memberships.map((m) => `<tr><td class="t">${esc(m.body)}</td><td><span class="badge blue">${esc(m.grade)}</span></td><td class="s">${esc(m.membership_no || "—")}</td></tr>`).join("")}</tbody>
      </table></div>
    </div></section>

    <section class="section"><div class="container">
      <div class="section-head"><div class="eyebrow">Contact</div><h2>Get in touch</h2></div>
      <div class="grid grid-2">
        <div class="card"><h3>Address</h3><p class="mt-0" style="margin:0">${esc(P.address)}</p></div>
        <div class="card"><h3>Email</h3>${P.emails.map((e) => `<p style="margin:0 0 6px"><a href="mailto:${esc(e)}">${esc(e)}</a></p>`).join("")}</div>
      </div>
    </div></section>`;
  }

  function projects() {
    const projects = PF.sponsored_projects;
    const projCard = (p) => `
      <article class="card project card-hover" data-status="${esc(p.status)}">
        <div class="project-top"><span class="badge blue">${esc(p.role)}</span>${statusBadge(p.status)}</div>
        <h3>${esc(p.title)}</h3>
        <div class="kv">
          <div><span>Funding agency</span><b>${esc(p.agency)}</b></div>
          <div><span>Amount</span><b>₹ ${esc(p.amount)}</b></div>
          ${p.start ? `<div><span>Started</span><b>${esc(p.start)}</b></div>` : ""}
          <div><span>Duration</span><b>${esc(p.duration)}</b></div>
        </div>
      </article>`;
    const ongoing = projects.filter((p) => /ongoing/i.test(p.status)).length;
    const rdList = projects.filter((p) => p.category !== "Capacity building");
    const cbList = projects.filter((p) => p.category === "Capacity building");
    return pageHero("Projects", "Sponsored Projects",
      `${rdList.length} sponsored research &amp; development projects and ${cbList.length} capacity building projects (${ongoing} ongoing).`) + `
    <section class="section"><div class="container">
      <div class="toolbar">
        <h2 style="margin:0">Sponsored projects</h2>
        <div class="tabs" id="proj-tabs">
          <button class="tab active" data-f="all">All<span class="count">${projects.length}</span></button>
          <button class="tab" data-f="Ongoing">Ongoing<span class="count">${ongoing}</span></button>
          <button class="tab" data-f="Completed">Completed<span class="count">${projects.length - ongoing}</span></button>
        </div>
      </div>
      <div class="group-title"><h3>Sponsored research &amp; development projects</h3><span class="badge">${rdList.length}</span></div>
      <div class="grid grid-2 proj-grid">${rdList.map(projCard).join("")}</div>
      ${cbList.length ? `<div class="group-title" style="margin-top:40px"><h3>Sponsored capacity building projects</h3><span class="badge">${cbList.length}</span></div>
      <div class="grid grid-2 proj-grid">${cbList.map(projCard).join("")}</div>` : ""}
    </div></section>`;
  }

  function facilities() {
    const ac = PF.research_facilities.anechoic_chamber;
    const equip = PF.research_facilities.equipment;
    const specs = [
      ["Frequency range", ac.frequency_range], ["Chamber size", ac.chamber_size], ["Shielding effectiveness", ac.shielding_effectiveness],
      ["Quiet zone", ac.quiet_zone], ["Quietness", ac.quietness], ["Positioner", ac.positioner],
    ];
    return pageHero("Research", "Research Facilities",
      `A fully automatic antenna &amp; RCS measurement facility up to 50 GHz and ${equip.length} laboratory instruments.`) + `
    <section class="section"><div class="container">
      <div class="section-head"><div class="eyebrow">Facility</div><h2>${esc(ac.title)}</h2><p>${esc(ac.purpose)}</p></div>
      <div class="split">
        <div class="spec-grid">${specs.map(([k, v]) => `<div class="spec"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div>
        <div class="img-pair">${ac.images.map((u) => `<img src="${esc(u)}" alt="Anechoic chamber" loading="lazy" onerror="this.remove()">`).join("")}</div>
      </div>
    </div></section>

    <section class="section alt"><div class="container">
      <div class="section-head"><div class="eyebrow">Laboratory</div><h2>Research equipment</h2></div>
      <div class="grid grid-4">
        ${equip.map((e) => {
          const model = /verify/i.test(e.model) ? "" : e.model;
          const make = /not specified/i.test(e.make) ? "" : e.make;
          return `<div class="card equip card-hover">
            ${e.image ? `<img src="${esc(e.image)}" alt="${esc(e.name)}" loading="lazy" onerror="this.outerHTML='<div class=&quot;ph&quot;></div>'">` : `<div class="ph"></div>`}
            <h4>${esc(e.name)}</h4>
            <div class="meta">${[make, model].filter(Boolean).map(esc).join(" · ")}</div>
          </div>`;
        }).join("")}
      </div>
    </div></section>`;
  }
  function projectsMount() {
    const tabs = document.getElementById("proj-tabs");
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest(".tab"); if (!b) return;
      tabs.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === b));
      const f = b.dataset.f;
      document.querySelectorAll(".proj-grid .project").forEach((c) => {
        c.style.display = f === "all" || c.dataset.status === f ? "" : "none";
      });
    });
  }

  /* ---------- Research areas ---------- */
  // Areas: "Current Area of Research" in the CV. Papers are matched to an area by words in their titles.
  const AREAS = [
    ["Conformal Antennas", /conformal/i, ICON.layers],
    ["Multi-input Multi-output (MIMO) Antenna", /MIMO|multiple[- ]input/i, ICON.grid],
    ["Dielectric Resonator Antenna and Antenna Arrays", /dielectric resonator|\bDRA/i, ICON.antenna],
    ["Microstrip Antenna and Antenna Arrays", /microstrip|patch|planar|printed|monopole/i, ICON.chip],
    ["Bio-electromagnetics", /bio|wearable|implant|WBAN|\bSAR\b/i, ICON.heart],
    ["Preparation and Characterization of Ceramic Materials for Microwave Application", /ceramic|dielectric constant|\bZMT\b|\bZST\b|Al2O3/i, ICON.flask],
  ];
  function research() {
    const cards = AREAS.map(([name, re, icon]) => {
      const j = journals.filter((p) => re.test(p.title));
      const c = confs.filter((p) => re.test(p.title));
      return `<article class="card area card-hover"><div class="icon-badge">${icon}</div>
        <h3>${esc(name)}</h3>
        <div class="meta">${j.length} journal · ${c.length} conference papers</div>
        <ul class="area-papers">${j.slice(0, 3).map((p) => `<li><b>${esc(p.title)}</b><span>${esc(p.venue)}${p.year !== "—" ? `, ${esc(p.year)}` : ""}</span></li>`).join("")}</ul>
      </article>`;
    }).join("");
    return pageHero("Research", "Research Areas",
      "Current areas of research in the group, with recent journal papers in each area.") + `
    <section class="section"><div class="container">
      <div class="grid grid-2">${cards}</div>
      <p class="muted" style="margin-top:24px">Papers are grouped by words in their titles, so one paper can appear under more than one area. The full list is on the <a href="publications.html">Publications</a> page.</p>
    </div></section>`;
  }

  /* ---------- Publications ---------- */
  const journals = PUB.journals.map(([n, authors, title, venue, vol, pages, year, link]) => ({
    kind: "journal", n, authors: clean(authors), title: clean(title), venue: clean(venue), vol: clean(vol), pages, year: yearOf(year),
    accepted: /accepted/i.test(String(year)), link,
  }));
  const confs = CONF.map(([n, authors, title, venue, place, year]) => ({
    kind: "conf", n, authors: clean(authors), title: clean(title), venue: clean(venue), place: clean(place), year: yearOf(year),
  }));
  const pubState = { tab: "journal", q: "", year: "all" };

  function publications() {
    return pageHero("Publications", "Publications",
      `${journals.length} journal papers, ${confs.length} conference papers, books and book chapters${PUB.patents ? `, and ${PUB.patents.length} patents` : ""}. Search by title, author, journal or conference.`) + `
    <section class="section"><div class="container">
      <div class="toolbar">
        <div class="tabs" id="pub-tabs">
          <button class="tab" data-t="journal">Journals<span class="count">${journals.length}</span></button>
          <button class="tab" data-t="conf">Conferences<span class="count">${confs.length}</span></button>
          <button class="tab" data-t="book">Books<span class="count">${PUB.books.length}</span></button>
          ${PUB.patents ? `<button class="tab" data-t="patent">Patents<span class="count">${PUB.patents.length}</span></button>` : ""}
        </div>
        <div class="filters">
          <label class="search">${ICON.search}<input id="pub-q" type="search" placeholder="Search title, author, venue…" aria-label="Search publications"></label>
          <select class="select" id="pub-year" aria-label="Filter by year"></select>
        </div>
      </div>
      <p class="result-note" id="pub-note"></p>
      <div id="pub-list"></div>
    </div></section>`;
  }
  function publicationsMount() {
    const tabs = document.getElementById("pub-tabs");
    const q = document.getElementById("pub-q");
    const yr = document.getElementById("pub-year");
    q.value = pubState.q;
    const setTab = (t) => {
      pubState.tab = t;
      tabs.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.t === t));
      const src = t === "journal" ? journals : t === "conf" ? confs : [];
      const years = [...new Set(src.map((p) => p.year))].sort((a, b) => b.localeCompare(a));
      if (!years.includes(pubState.year)) pubState.year = "all";
      yr.innerHTML = `<option value="all">All years</option>` + years.map((y) => `<option${y === pubState.year ? " selected" : ""}>${y}</option>`).join("");
      yr.style.display = t === "book" || t === "patent" ? "none" : "";
      renderPubs();
    };
    tabs.addEventListener("click", (e) => { const b = e.target.closest(".tab"); if (b) setTab(b.dataset.t); });
    q.addEventListener("input", () => { pubState.q = q.value; renderPubs(); });
    yr.addEventListener("change", () => { pubState.year = yr.value; renderPubs(); });
    setTab(pubState.tab);
  }
  function renderPubs() {
    const list = document.getElementById("pub-list");
    const note = document.getElementById("pub-note");
    const terms = pubState.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const mark = (html) => {
      if (!terms.length) return html;
      const re = new RegExp("(" + terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![^<]*>)", "gi");
      return html.replace(re, "<mark>$1</mark>");
    };

    if (pubState.tab === "book") {
      note.textContent = "";
      list.innerHTML = PUB.books.map((b, i) => `
        <div class="pub"><div class="pub-num">${i + 1}</div><div>
          <span class="badge blue">${esc(b.type)}</span>
          <div class="pub-title" style="margin-top:8px">${esc(b.title)}</div>
          ${b.authors ? `<div class="pub-authors">${highlightSelf(b.authors)}</div>` : ""}
          <div class="pub-venue"><em>${esc(b.publisher)}</em>${b.year ? `, ${esc(b.year)}` : ""}</div>
        </div></div>`).join("");
      return;
    }

    if (pubState.tab === "patent") {
      note.textContent = "";
      list.innerHTML = PUB.patents.map((b, i) => `
        <div class="pub"><div class="pub-num">${i + 1}</div><div>
          <span class="badge ${b.status === "Granted" ? "ok" : "warn"}">${esc(b.status)}</span>
          <div class="pub-title" style="margin-top:8px">${esc(b.title)}</div>
          <div class="pub-authors">${highlightSelf(b.inventors)}</div>
          <div class="pub-venue">India · ${esc(b.number)} · ${esc(b.date)}</div>
        </div></div>`).join("");
      return;
    }

    const src = pubState.tab === "journal" ? journals : confs;
    const items = src.filter((p) => {
      if (pubState.year !== "all" && p.year !== pubState.year) return false;
      if (!terms.length) return true;
      const hay = [p.title, p.authors, p.venue, p.place, p.vol, p.year].join(" ").toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
    note.textContent = terms.length || pubState.year !== "all"
      ? `Showing ${items.length} of ${src.length} ${pubState.tab === "journal" ? "journal" : "conference"} papers`
      : "";
    if (!items.length) { list.innerHTML = `<div class="empty">No publications match your search.</div>`; return; }

    const groups = new Map();
    items.forEach((p) => { if (!groups.has(p.year)) groups.set(p.year, []); groups.get(p.year).push(p); });
    list.innerHTML = [...groups].map(([y, ps]) => `
      <div class="year-group">
        <div class="year-label">${esc(y)} <small>${ps.length} paper${ps.length > 1 ? "s" : ""}</small></div>
        ${ps.map((p) => {
          const venue = p.kind === "journal"
            ? `<em>${esc(p.venue)}</em>${p.vol ? `, ${esc(p.vol)}` : ""}${p.pages ? `, pp. ${esc(p.pages)}` : ""}`
            : `<em>${esc(p.venue)}</em>${p.place ? `, ${esc(p.place)}` : ""}`;
          return `<article class="pub"><div class="pub-num">${p.kind === "journal" ? "J" : "C"}${p.n}</div><div>
            <div class="pub-title">${mark(esc(p.title))}</div>
            <div class="pub-authors">${mark(highlightSelf(p.authors))}</div>
            <div class="pub-venue">${mark(venue)}</div>
            ${p.accepted || p.link ? `<div class="pub-actions">${p.accepted ? `<span class="badge warn">Accepted</span>` : ""}${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${ICON.ext.replace("<svg", '<svg width="14" height="14"')} View paper</a>` : ""}</div>` : ""}
          </div></article>`;
        }).join("")}
      </div>`).join("");
  }

  /* ---------- Group ---------- */
  const peopleCards = (arr, role) => arr.map((m) => `
    <div class="card person card-hover">${avatar(m.name, m.image)}<h4>${esc(m.name)}</h4><div class="meta">${esc(m.role || role)}</div>${m.project ? `<div class="meta">${esc(m.project)}</div>` : ""}${m.current_position ? `<div class="meta">${esc(m.current_position)}</div>` : ""}${m.joined ? `<div class="meta">Joined ${esc(m.joined)}</div>` : ""}${m.website ? `<a class="person-link" href="${esc(m.website)}" target="_blank" rel="noopener">Website ↗</a>` : ""}${personIcons(m)}</div>`).join("");

  function group() {
    const cm = GRP.current_members;
    const people = peopleCards;
    // Fourth value: colour tone of the section (see .grp-* in style.css). Past members share one tone.
    const sections = [
      ["Principal Investigator", [{ name: "Prof. Ravi Kumar Gangwar", role: "Principal Investigator", project: "Professor, Department of Electronics Engineering", image: D.images.profile, email: P.emails[0], linkedin: P.links.linkedin, cv: "cv.html?id=ravi" }], "Principal Investigator", "pi"],
      ["Research Scholars and Students", cm.phd_students, "Ph.D. Scholar", "scholar"],
      ["Project Staff", cm.project_staff, "Project Staff", "staff"],
      ["Interns", cm.interns, "Intern", "intern"],
      ["Alumni", cm.alumni, "Alumni", "past"],
      ["Former Project Staff", cm.former_project_staff || [], "Project Staff", "past"],
    ];
    const live = sections.filter(([, a]) => a && a.length);
    const lead = live.filter(([, , , tone]) => tone === "pi");
    const present = live.filter(([, , , tone]) => tone !== "past" && tone !== "pi");

    const past = live.filter(([, , , tone]) => tone === "past");
    const block = (list) => list.map(([t, a, r, tone]) => `<div class="grp grp-${tone}">
        <div class="group-title"><h3>${t}</h3>${t === "Principal Investigator" ? "" : `<span class="badge">${a.length}</span>`}</div>
        <div class="grid grid-4">${people(a, r)}</div></div>`).join("");
    return pageHero("Research Group", "Members and Alumni", "") + `
    <section class="section"><div class="container">
      ${block(lead)}${block(present)}
    </div></section>
    ${past.length ? `<section class="section alt"><div class="container">${block(past)}</div></section>` : ""}`;
  }

  /* ---------- Project Team (Drone Lab) ---------- */
  function team() {
    const T = D.dronelab.team;
    const sections = [
      ["Faculty", D.dronelab.faculty.map((f) => (f.name === "Prof. Ravi Kumar Gangwar"
        ? { ...f, project: "Professor, Department of Electronics Engineering", image: D.images.profile, email: P.emails[0], linkedin: P.links.linkedin, cv: "cv.html?id=ravi" } : f)), "Faculty", "pi"],
      ["Project Staff", [...GRP.current_members.project_staff, ...T.staff], "Project Staff", "staff"],
      ["Interns", T.interns, "Intern", "intern"],
      ["Former Project Staff", T.former, "Project Staff", "past"],
    ];
    // Team-page photos share one background; the originals stay on the Group and CV pages.
    sections.forEach((sec) => { sec[1] = sec[1].map((m) => (T.photos[m.name] ? { ...m, image: T.photos[m.name] } : m)); });
    return pageHero("Drone Lab", "Project Team", "The team of the Drone Electronics Lab.") + `
    <section class="section"><div class="container">
      ${sections.filter((x) => x[1].length).map(([title, arr, role, tone]) => `<div class="grp grp-${tone}">
        <div class="group-title"><h3>${title}</h3><span class="badge">${arr.length}</span></div>
        <div class="grid grid-4">${peopleCards(arr, role)}</div></div>`).join("")}
    </div></section>`;
  }

  /* ---------- Supervision ---------- */
  function supervision() {
    const phdDone = GRP.phd_supervision.filter((p) => p.completed).length;
    const mtDone = GRP.mtech_supervision.filter((p) => /completed/i.test(p.status)).length;
    return pageHero("Supervision", "Ph.D. and M.Tech. supervision", "Ph.D. theses and M.Tech. projects supervised.") + `
    <section class="section"><div class="container">
      <div class="toolbar">
        <div><div class="eyebrow">Supervision</div><h2 style="margin:0">Ph.D. theses</h2></div>
        <div class="filters"><span class="badge ok dot">${phdDone} completed</span><span class="badge warn dot">${GRP.phd_supervision.length - phdDone} in progress</span></div>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>#</th><th>Scholar &amp; thesis</th><th>Registered</th><th>Completed</th><th>Current position</th></tr></thead>
        <tbody>${GRP.phd_supervision.map((p) => `<tr>
          <td class="num">${p.n}</td>
          <td><div class="t">${esc(p.name)}</div><div class="s">${esc(p.title)}</div></td>
          <td>${esc(p.registered)}</td>
          <td>${p.completed ? esc(p.completed) : p.submitted ? `Submitted ${esc(p.submitted)}` : `<span class="badge warn dot">Ongoing</span>`}</td>
          <td class="s">${esc(p.position || "—")}</td></tr>`).join("")}</tbody>
      </table></div>
    </div></section>

    <section class="section alt"><div class="container">
      <div class="toolbar">
        <div><div class="eyebrow">Supervision</div><h2 style="margin:0">M.Tech. projects</h2></div>
        <div class="filters"><span class="badge ok dot">${mtDone} completed</span><span class="badge warn dot">${GRP.mtech_supervision.length - mtDone} ongoing</span></div>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>#</th><th>Student</th><th>Project title</th><th>Status</th></tr></thead>
        <tbody>${GRP.mtech_supervision.map((p) => `<tr><td class="num">${p.n}</td><td class="t">${esc(p.name)}</td><td>${esc(p.title)}</td><td>${statusBadge(p.status)}</td></tr>`).join("")}</tbody>
      </table></div>
    </div></section>`;
  }

  /* ---------- Teaching ---------- */
  function teaching() {
    const C = TW.courses_taught;
    const block = (title, arr) => `<div class="card"><h3>${title} <span class="badge" style="margin-left:6px">${arr.length}</span></h3>
      ${arr.map((c) => `<div class="course"><code>${esc(c.code)}</code><span>${esc(c.title)}</span></div>`).join("")}</div>`;
    return pageHero("Teaching", "Courses Taught", "Undergraduate and postgraduate theory courses and laboratories at IIT (ISM) Dhanbad.") + `
    <section class="section"><div class="container">
      <div class="grid grid-2">
        ${block("UG theory", C.UG_theory)}
        ${block("PG theory", C.PG_theory)}
        ${block("UG laboratory", C.UG_lab)}
        ${block("PG laboratory", C.PG_lab)}
      </div>
    </div></section>`;
  }

  /* ---------- Administration ---------- */
  function administration() {
    return pageHero("Administration", "Administrative Experience",
      "Leadership roles, committee service and laboratories set up at IIT (ISM) Dhanbad and other institutions.") + `
    <section class="section"><div class="container">
      <div class="table-wrap"><table><thead><tr><th>#</th><th>Role</th><th>Period</th></tr></thead><tbody>${TW.professional_activities.map((a, i) => `<tr><td class="num">${i + 1}</td><td><div class="t">${esc(a.role)}</div><div class="s">${esc(a.body)}</div></td><td class="s" style="white-space:nowrap">${esc(a.period || "—")}</td></tr>`).join("")}</tbody></table></div>
    </div></section>`;
  }

  /* ---------- Activities ---------- */
  function activities() {
    const talks = TW.invited_talks.map((t) => `
      <div class="talk"><div class="date">${esc(t.date)}</div><div>
        <h4>${/^KEYNOTE/.test(t.event) ? `<span class="badge blue" style="margin-right:6px">Keynote</span>` : ""}${esc(t.title)}</h4>
        <p>${esc(t.event.replace(/^KEYNOTE\s*-\s*/, ""))}${t.venue ? ` · ${esc(t.venue)}` : ""}</p>
      </div></div>`).join("");
    const ws = TW.workshops_conferences_organized.map((w) => `<tr><td class="num">${w.n}</td><td><div class="t">${esc(w.event)}</div><div class="s">${esc(w.venue)}</div></td><td><span class="badge blue">${esc(w.role)}</span></td><td class="s" style="white-space:nowrap">${esc(w.dates)}</td></tr>`).join("");
    return pageHero("Activities", "Talks, Editorial & Service",
      `${TW.invited_talks.length} invited talks, ${TW.workshops_conferences_organized.length} workshops and conferences organised, and editorial roles.`) + `
    <section class="section"><div class="container">
      <div class="section-head"><div class="eyebrow">Editorial</div><h2>Editorial roles</h2></div>
      <div class="grid grid-3" style="margin-bottom:40px">
        ${P.editorial_roles.map((r) => { const m = r.match(/^(\w+ Editor),\s*(.+)$/); const role = m ? m[1] : "Editor"; const journal = m ? m[2] : r.replace(/^Editor of\s*/, ""); return `<div class="card card-hover"><div class="meta">${esc(role)}</div><h3 style="margin:4px 0 0">${esc(journal)}</h3></div>`; }).join("")}
      </div>
      <div class="group-title"><h3>Reviewer for journals</h3><span class="badge">${P.reviewer_for_journals.length}</span></div>
      <div class="pill-cloud">${P.reviewer_for_journals.map((j) => `<span class="badge">${esc(j)}</span>`).join("")}</div>
    </div></section>

    <section class="section alt"><div class="container">
      <div class="section-head"><div class="eyebrow">Invited talks</div><h2>${TW.invited_talks.length} invited talks &amp; keynotes</h2></div>
      <div class="card">${talks}</div>
    </div></section>

    <section class="section"><div class="container">
      <div class="section-head"><div class="eyebrow">Events</div><h2>Workshops &amp; conferences organised</h2></div>
      <div class="table-wrap"><table><thead><tr><th>#</th><th>Event</th><th>Role</th><th>Dates</th></tr></thead><tbody>${ws}</tbody></table></div>
    </div></section>`;
  }

  /* ---------- Awards ---------- */
  function awards() {
    return pageHero("Recognition", "Awards & Honours", "Awards, fellowships and recognitions received.") + `
    <section class="section"><div class="container">
      <div class="grid grid-2">
        ${AW.map((a) => `<div class="card award card-hover"><div class="icon-badge">${ICON.award}</div><div>
          ${a.year ? `<div class="yr">${esc(a.year)}</div>` : ""}
          <h3>${esc(a.title)}</h3>
          ${a.body ? `<div class="meta" style="margin-bottom:6px">${esc(a.body)}</div>` : ""}
          ${a.description ? `<p class="mt-0" style="margin:0">${esc(a.description)}</p>` : ""}
        </div></div>`).join("")}
      </div>
    </div></section>`;
  }

  /* ---------- Drone Lab ---------- */
  function dronelab() {
    const L = D.dronelab;
    const row = (x) => { const [m, side] = x.split(" | "); return `<li>${esc(m)}${side ? ` <span class="muted">· ${esc(side)}</span>` : ""}</li>`; };
    const box = (title, arr) => `<div class="card"><h3>${title}</h3><ul class="list-clean">${arr.map(row).join("")}</ul></div>`;
    return pageHero("Drone Lab", "Drone Electronics Lab", "Department of Electronics Engineering, IIT (ISM) Dhanbad") + `
    <section class="section"><div class="container">
      <div class="card"><div class="dl-intro"><img src="${esc(img("assets/images/dronelab/lab-logo.png"))}" alt="Drone Electronics Lab logo"><p style="margin:0;text-align:justify">${esc(L.intro)}</p></div>
        <div class="kv kv3">${L.facts.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div></div>
      <div class="dl-stats">${L.stats.map(([n, l]) => `<div class="card"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>
      <div class="slideshow" style="margin-top:24px" aria-roledescription="carousel">
        ${L.slides.map((p, i) => `<figure class="slide${i ? "" : " active"}"><img src="${esc(img(p.image))}" alt="${esc(p.caption)}" ${i ? 'loading="lazy"' : ""}><figcaption>${esc(p.caption)}</figcaption></figure>`).join("")}
        <button class="ss-nav ss-prev" aria-label="Previous photo">&#8249;</button>
        <button class="ss-nav ss-next" aria-label="Next photo">&#8250;</button>
      </div>
    </div></section>
    <section class="section alt"><div class="container">
      <div class="grid grid-2">
        ${box("Achievements", L.achievements)}
        <div style="display:grid;gap:24px;align-content:start">${box("Academic programmes", L.academics)}${box("Training manuals", L.manuals)}</div>
      </div>
    </div></section>
    <section class="section"><div class="container">
      <div class="grid grid-2">
        ${box("Events and outreach", L.training)}
        ${box("Drone platforms and student projects", L.platforms)}
      </div>
      <div style="margin-top:24px">${box("Antenna research for UAVs", L.research)}</div>
      <div class="btn-row" style="margin-top:24px"><a class="btn btn-solid" href="bootcamps.html">Drone Bootcamps &amp; Workshop</a><a class="btn btn-outline" href="fleet.html">Drone Fleet &amp; Facilities</a></div>
      <p class="muted" style="text-align:center;margin:40px 0 0">This page is under construction.</p>
    </div></section>`;
  }

  /* ---------- Drone Bootcamps & Workshop ---------- */
  function bootcamps() {
    const L = D.dronelab;
    return pageHero("Drone Lab", "Drone Bootcamps & Workshop", "Theoretical and practical training on all aspects of drone designing, assembling and flying, for students and armed forces across India.") + `
    <section class="section"><div class="container">
      <div class="dl-stats" style="margin-top:0">${L.stats.slice(0, 3).map(([n, l]) => `<div class="card"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>
      <div class="group-title" style="margin-top:32px"><h3>Major topics covered</h3></div>
      <ul class="chips">${L.topics.map((x) => `<li class="chip">${esc(x)}</li>`).join("")}</ul>
      <div class="grid grid-3">
        ${L.bootcamps.map((b, i) => `<div class="card bc-card">
          <button class="bc-thumb" data-bc="${i}" aria-label="View ${b.photos.length} photos, ${esc(b.place)}"><img src="${esc(img(b.photos[0]))}" alt="${esc(b.type || "Drone bootcamp")}, ${esc(b.place)}" loading="lazy"><span class="bc-count">${b.photos.length} photos</span></button>
          <h4>${esc(b.place)}</h4><div class="meta">${esc(b.date)}${b.type ? ` <span class="badge">${esc(b.type)}</span>` : ""}${b.defence ? ` <span class="badge blue">Armed forces</span>` : ""}</div>
        </div>`).join("")}
      </div>
    </div></section>
    <div class="bc-viewer" role="dialog" aria-modal="true" aria-label="Photo slideshow" hidden>
      <button class="bv-close" aria-label="Close">&times;</button>
      <button class="ss-nav bv-prev" aria-label="Previous photo">&#8249;</button>
      <figure><img alt=""><figcaption></figcaption></figure>
      <button class="ss-nav bv-next" aria-label="Next photo">&#8250;</button>
    </div>`;
  }
  function bootcampsMount() {
    const L = D.dronelab, v = document.querySelector(".bc-viewer"), im = v.querySelector("img"), cap = v.querySelector("figcaption");
    let b = null, cur = 0, timer;
    const show = (n) => { cur = (n + b.photos.length) % b.photos.length; im.src = img(b.photos[cur]); im.alt = `${b.place}, photo ${cur + 1}`; cap.textContent = `${b.type || "Drone Bootcamp"}, ${b.place}, ${b.date} · ${cur + 1} / ${b.photos.length}`; };
    const play = () => { clearInterval(timer); timer = setInterval(() => show(cur + 1), 4000); };
    const close = () => { v.hidden = true; clearInterval(timer); document.body.style.overflow = ""; };
    document.querySelectorAll(".bc-thumb").forEach((t) => (t.onclick = () => { b = L.bootcamps[+t.dataset.bc]; show(0); v.hidden = false; document.body.style.overflow = "hidden"; play(); }));
    v.querySelector(".bv-prev").onclick = () => { show(cur - 1); play(); };
    v.querySelector(".bv-next").onclick = () => { show(cur + 1); play(); };
    v.querySelector(".bv-close").onclick = close;
    v.addEventListener("click", (e) => { if (e.target === v) close(); });
    document.addEventListener("keydown", (e) => { if (v.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") { show(cur - 1); play(); } if (e.key === "ArrowRight") { show(cur + 1); play(); } });
  }

  /* ---------- Drone Fleet & Facilities ---------- */
  function fleet() {
    const L = D.dronelab;
    return pageHero("Drone Lab", "Drone Fleet & Facilities", "Drones and equipment of the Drone Electronics Lab.") + `
    <section class="section"><div class="container">
      <div class="group-title"><h3>Drone fleet</h3><span class="badge">${L.fleet.length}</span></div>
      <div class="grid grid-3">
        ${L.fleet.map((f) => `<div class="card fleet-card"><div class="fleet-img">${f.images.map((p, i) => `<img src="${esc(img(p))}" alt="${esc(f.name)}" loading="lazy" class="${i ? "" : "on"}">`).join("")}</div><h4>${esc(f.name)}</h4></div>`).join("")}
      </div>
    </div></section>
    <section class="section alt"><div class="container">
      <div class="group-title"><h3>Facilities</h3></div>
      <div class="grid grid-3">
        ${L.facilities.map((f) => `<div class="card fleet-card"><div class="fleet-img"><img src="${esc(img(f.image))}" alt="${esc(f.name)}" loading="lazy" class="on"></div><h4>${esc(f.name)}</h4></div>`).join("")}
      </div>
      <p class="muted" style="text-align:center;margin:32px 0 0">This section is under construction.</p>
    </div></section>`;
  }
  function fleetMount() {
    const sets = [...document.querySelectorAll(".fleet-img")].filter((s) => s.children.length > 1);
    setInterval(() => sets.forEach((s) => { const k = [...s.children], c = k.findIndex((x) => x.classList.contains("on")); k[c].classList.remove("on"); k[(c + 1) % k.length].classList.add("on"); }), 3000);
  }

  /* ---------- UAV Systems ---------- */
  function uav() {
    const U = D.uav;
    return pageHero("Drone Lab", "UAV Systems", U.intro) + `
    <section class="section"><div class="container"><div class="grid grid-2">
      ${U.projects.map((p) => `<article class="card uav-card">
        <h3>${esc(p.title)}${p.status ? ` <span class="badge warn dot" style="margin-left:6px;vertical-align:middle">${esc(p.status)}</span>` : ""}</h3>
        <div class="uav-ss" aria-roledescription="carousel" aria-label="${esc(p.title)}">
          <div class="uav-slides">${p.slides.map((s, i) => `<figure class="uav-slide${i ? "" : " active"}" data-caption="${esc(s.caption)}">${s.type === "video"
            ? `<video src="${esc(img(s.src))}" ${s.poster ? `poster="${esc(img(s.poster))}"` : ""} muted playsinline preload="${i ? "none" : "metadata"}" controls aria-label="${esc(s.alt)}"></video>`
            : `<img src="${esc(img(s.src))}" alt="${esc(s.alt)}" loading="lazy">`}</figure>`).join("")}</div>
          <div class="uav-bar${p.slides.length > 1 ? "" : " single"}"><button class="ss-nav-s" data-dir="-1" aria-label="Previous">&#8249;</button><p class="uav-cap">${esc(p.slides[0].caption)}</p><span class="uav-count">1 / ${p.slides.length}</span><button class="ss-nav-s" data-dir="1" aria-label="Next">&#8250;</button></div>
        </div>
        <p style="margin:0;text-align:justify">${esc(p.desc)}</p>
        ${p.tags.length ? `<ul class="chips" style="margin:0">${p.tags.map((x) => `<li class="chip">${esc(x)}</li>`).join("")}</ul>` : ""}
      </article>`).join("")}
    </div></div></section>`;
  }
  function uavMount() {
    document.querySelectorAll(".uav-ss").forEach((ss) => {
      const sl = [...ss.querySelectorAll(".uav-slide")], cap = ss.querySelector(".uav-cap"), cnt = ss.querySelector(".uav-count");
      let cur = 0, timer;
      const show = (n) => {
        sl.forEach((s) => s.querySelector("video") && s.querySelector("video").pause());
        cur = (n + sl.length) % sl.length; sl.forEach((s, i) => s.classList.toggle("active", i === cur));
        cap.textContent = sl[cur].dataset.caption; cnt.textContent = `${cur + 1} / ${sl.length}`;
      };
      const play = () => { clearInterval(timer); timer = setInterval(() => { const v = sl[cur].querySelector("video"); if (v && !v.paused) return; show(cur + 1); }, 4500); };
      ss.querySelectorAll(".ss-nav-s").forEach((b) => (b.onclick = () => { show(cur + +b.dataset.dir); play(); }));
      ss.querySelectorAll("video").forEach((v) => { v.addEventListener("play", () => clearInterval(timer)); v.addEventListener("pause", play); v.addEventListener("ended", () => { show(cur + 1); play(); }); });
      play();
    });
  }

  /* ---------- Gallery ---------- */
  function gallery() {
    const ph = D.gallery.photos;
    return pageHero("Moments", "Gallery", "Events, workshops and outreach of the group.") + `
    <section class="section"><div class="container">
      <div class="slideshow" aria-roledescription="carousel">
        ${ph.map((p, i) => `<figure class="slide${i ? "" : " active"}"><img src="${esc(img(p.image))}" alt="${esc(p.caption)}" ${i ? 'loading="lazy"' : ""}><figcaption>${esc(p.caption)}</figcaption></figure>`).join("")}
        <button class="ss-nav ss-prev" aria-label="Previous photo">&#8249;</button>
        <button class="ss-nav ss-next" aria-label="Next photo">&#8250;</button>
      </div>
      <div class="ss-dots">${ph.map((p, i) => `<button class="${i ? "" : "active"}" aria-label="Photo ${i + 1}"></button>`).join("")}</div>
    </div></section>`;
  }
  function galleryMount() {
    const ss = document.querySelector(".slideshow"), slides = [...ss.querySelectorAll(".slide")], dots = [...document.querySelectorAll(".ss-dots button")];
    let cur = 0, timer;
    const show = (n) => { cur = (n + slides.length) % slides.length; slides.forEach((s, i) => s.classList.toggle("active", i === cur)); dots.forEach((d, i) => d.classList.toggle("active", i === cur)); };
    const play = () => { clearInterval(timer); timer = setInterval(() => show(cur + 1), 5000); };
    ss.querySelector(".ss-prev").onclick = () => { show(cur - 1); play(); };
    ss.querySelector(".ss-next").onclick = () => { show(cur + 1); play(); };
    dots.forEach((d, i) => (d.onclick = () => { show(i); play(); }));
    play();
  }

  /* ---------- Careers ---------- */
  function careers() {
    const label = (u) => /forms\.gle/.test(u) ? "Application form" : /admission/.test(u) ? "Apply online" : /notice/.test(u) ? "Notice (PDF)" : "Advertisement (PDF)";
    const open = PF.careers_page.filter((c) => c.status !== "Closed").length;
    return pageHero("Join us", "Careers", open ? "Open positions in the group." : "There are no open positions at present.") + `
    <section class="section"><div class="container">
      <div class="grid grid-2">
        ${PF.careers_page.map((c) => `<div class="card project">${c.status === "Closed" ? `<span class="badge" style="align-self:flex-start">Closed</span>` : `<span class="badge blue" style="align-self:flex-start">Open position</span>`}
          <h3>${esc(c.title)}</h3><p class="muted" style="margin:0">${esc(c.notes)}</p>
          ${c.status === "Closed" ? "" : `<div class="btn-row" style="margin-top:8px">${c.links.map((u, i) => `<a class="btn ${i ? "btn-outline" : "btn-solid"}" href="${esc(u)}" target="_blank" rel="noopener">${esc(label(u))}</a>`).join("")}</div>`}
        </div>`).join("")}
      </div>
      <div class="cta" style="margin-top:40px">
        <div><h2>${open ? "Questions about a position?" : "Interested in future positions?"}</h2><p>Write to ${esc(P.name)}.</p></div>
        <a class="btn btn-primary" href="mailto:${esc(P.emails[0])}">${ICON.mail} ${esc(P.emails[0])}</a>
      </div>
    </div></section>`;
  }

  /* ---------- footer ---------- */
  const quickLinks = [
    ["#home", "Home"], ["#research", "Research"], ["#group", "Group"],
    ["#awards", "Awards"], [DRONE_LAB_URL, "Drone Electronics Lab"],
  ];
  const quickLinks2 = [
    ["#about", "About"], ["#projects", "Projects"], ["#activities", "Activities"], ["#gallery", "Gallery"],
  ];
  document.getElementById("footer").innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <h4>${esc(P.name)}</h4>
          <p>
            Professor<br>
            PI, RF & Microwave Research Group<br>
            PI, Drone Electronics Lab<br>
            Department of Electronics Engineering<br>
            Indian Institute of Technology (Indian School of Mines) Dhanbad<br>
            Dhanbad - 826004, Jharkhand, India
          </p>
        </div>
        <div class="footer-links-col">
          <h4>Quick Links</h4>
          <div class="footer-quick-links-split">
            <ul class="footer-quick-links">${quickLinks.map(([href, label]) => {
              const ext = href.startsWith("http");
              const cls = label === "Drone Electronics Lab" ? ' class="ql-last-mobile"' : "";
              return `<li${cls}><a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a></li>`;
            }).join("")}</ul>
            <ul class="footer-quick-links">${quickLinks2.map(([href, label]) => {
              const ext = href.startsWith("http");
              return `<li><a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a></li>`;
            }).join("")}</ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span class="fb-copy">© <a href="${esc(P.links.linkedin)}" target="_blank" rel="noopener">${esc(P.name)}</a> (${new Date().getFullYear()})</span>
        <span class="fb-dept">Department of Electronics Engineering, IIT (ISM) Dhanbad</span>
        <span class="fb-credit">Created by <a href="https://www.linkedin.com/in/eraijaz/" target="_blank" rel="noopener">Dr. Mohd Aijaz Siddiqui</a></span>
      </div>
    </div>`;

  /* ---------- lightbox ---------- */
  const lb = document.createElement("div");
  lb.className = "lightbox"; lb.innerHTML = "<img alt=''>";
  document.body.appendChild(lb);
  lb.addEventListener("click", () => lb.classList.remove("open"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.classList.remove("open"); });
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.matches(".gallery img, .img-pair img, .equip img")) { lb.firstChild.src = t.src; lb.classList.add("open"); }
  });

  /* ---------- render this page ---------- */
  const VIEWS = {
    home: [home], about: [about], research: [research], projects: [projects, projectsMount], facilities: [facilities], publications: [publications, publicationsMount],
    group: [group], teaching: [teaching], supervision: [supervision], administration: [administration], activities: [activities], awards: [awards], gallery: [gallery, galleryMount], dronelab: [dronelab, galleryMount], bootcamps: [bootcamps, bootcampsMount], uav: [uav, uavMount], fleet: [fleet, fleetMount], team: [team],
  };
  // On computers, email links and icons copy the address and show a short note; if copying fails, the mailto link opens instead.
  const showToast = (msg, el) => {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg;
    const r = el.getBoundingClientRect();
    t.style.left = `${r.left + r.width / 2 + scrollX}px`;
    t.style.top = `${r.bottom + 8 + scrollY}px`;
    t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
  };
  const legacyCopy = (text) => {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    ta.remove(); return ok;
  };
  // CV links open in a pop-up over the current page, with a close button at the top right.
  const cvViewer = () => {
    let v = document.getElementById("cv-viewer");
    if (v) return v;
    v = document.createElement("div"); v.id = "cv-viewer"; v.className = "cv-viewer"; v.hidden = true;
    v.innerHTML = '<div class="cvv-box"><button type="button" class="cvv-close" aria-label="Close CV">&times;</button><iframe title="CV"></iframe></div>';
    document.body.appendChild(v);
    const close = () => { v.hidden = true; v.querySelector("iframe").src = "about:blank"; document.body.style.overflow = ""; };
    v.addEventListener("click", (e) => { if (e.target === v || e.target.closest(".cvv-close")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !v.hidden) close(); });
    return v;
  };
  document.addEventListener("click", (e) => {
    const c = e.target.closest('a[href^="cv.html"]');
    if (!c || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    const v = cvViewer(); v.querySelector("iframe").src = c.getAttribute("href");
    v.hidden = false; document.body.style.overflow = "hidden"; v.querySelector(".cvv-close").focus();
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="mailto:"]');
    if (!a || matchMedia("(pointer: coarse)").matches) return; // phones: let the mailto link open the mail-app chooser
    e.preventDefault();
    const email = a.getAttribute("href").replace(/^mailto:/, "").split("?")[0];
    const done = () => showToast("Email ID copied to clipboard", a);
    const fallback = () => (legacyCopy(email) ? done() : (location.href = a.href));
    if (navigator.clipboard) navigator.clipboard.writeText(email).then(done, fallback); else fallback();
  });
  const [view, mount] = VIEWS[PAGE] || VIEWS.home;
  document.getElementById("app").innerHTML = view();
  if (mount) mount();
})();


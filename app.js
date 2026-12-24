// Central config — set telegram handle (e.g. "your_handle") when ready.
const PROFILE = {
  username: "sshremoteh",
  name: "Sinorias",
  telegram: "sinorias",
};

const FEATURED_REPOS = [
  {
    name: "Nebula-Launcher",
    description: "Nebula Launcher for Android — Minecraft Java Edition 26.3 Rust Client.",
    tags: ["Rust", "Android", "Minecraft"],
    language: "Rust",
    stars: 4,
    url: "https://github.com/sshremoteh/Nebula-Launcher",
  },
  {
    name: "riff-web",
    description: "Browser & mobile port of Riff music player with offline audio cache and download support.",
    tags: ["JavaScript", "Audio", "PWA"],
    language: "JavaScript",
    stars: 0,
    url: "https://github.com/sshremoteh/riff-web",
  },
  {
    name: "agypatch",
    description: "Native Omarchy Qt Quick GUI for patching Antigravity binaries.",
    tags: ["Python", "Qt Quick", "Omarchy"],
    language: "Python",
    stars: 0,
    url: "https://github.com/sshremoteh/agypatch",
  },
  {
    name: "soulshale-android",
    description: "Minecraft Java & Bedrock crossplay server on Android with a built-in iroh QUIC P2P bridge.",
    tags: ["Kotlin", "QUIC P2P", "Android"],
    language: "Kotlin",
    stars: 0,
    url: "https://github.com/sshremoteh/soulshale-android",
  },
];

const ARCHIVE_REPOS = [
  {
    name: "RAC",
    description: "Rust Android Compiler — standalone APK compiler, aligner and signer without JVM or Android SDK.",
    language: "Rust",
    category: "Rust",
    stars: 0,
    url: "https://github.com/sshremoteh/RAC",
  },
  {
    name: "StickBridge",
    description: "Serverless Android app converting Telegram sticker packs (WebP, TGS, WebM VP9) to WhatsApp via C++ JNI.",
    language: "Kotlin",
    category: "Kotlin",
    stars: 0,
    url: "https://github.com/sshremoteh/StickBridge",
  },
  {
    name: "sonopipe",
    description: "Stream system audio from PC (Linux/Windows) to Android via ADB USB with ultra-low latency.",
    language: "Python",
    category: "Python",
    stars: 0,
    url: "https://github.com/sshremoteh/sonopipe",
  },
  {
    name: "telegram-agent-api",
    description: "Local Telegram Agent API for AI agents with FastAPI, Telethon MTProto and MCP stdio.",
    language: "Python",
    category: "Python",
    stars: 0,
    url: "https://github.com/sshremoteh/telegram-agent-api",
  },
  {
    name: "omarchy-config",
    description: "Hyprland & Omarchy configuration, custom plugins, and animated wallpaper switcher.",
    language: "QML",
    category: "Linux",
    stars: 0,
    url: "https://github.com/sshremoteh/omarchy-config",
  },
  {
    name: "dnsset",
    description: "Interactive TUI & CLI DNS manager for Linux and Termux.",
    language: "Python",
    category: "Linux",
    stars: 0,
    url: "https://github.com/sshremoteh/dnsset",
  },
  {
    name: "nova-music",
    description: "YouTube Music TV-style web player built for LG Smart TV (webOS 2.0) and Media Station X.",
    language: "JavaScript",
    category: "Web",
    stars: 0,
    url: "https://github.com/sshremoteh/nova-music",
  },
  {
    name: "exteragram-plugin-skill",
    description: "AI Agent Skill & complete documentation for developing exteraGram Python plugins.",
    language: "Docs",
    category: "Python",
    stars: 0,
    url: "https://github.com/sshremoteh/exteragram-plugin-skill",
  },
];

// Monochrome tonal ramp for the language bar (dark/light aware via opacity)
const LANG_OPACITY = [1, 0.78, 0.58, 0.42, 0.28, 0.18];

function arrowIcon() {
  return `<svg class="card-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>`;
}

function starIcon() {
  return `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5 14.9 8.4l6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z"/></svg>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderFeatured(repos) {
  const grid = document.getElementById("featured-grid");
  grid.innerHTML = repos
    .map(
      (repo) => `
      <a class="card" href="${escapeHtml(repo.url)}" target="_blank" rel="noreferrer">
        <div>
          <div class="card-top">
            <h3 class="card-title">${escapeHtml(repo.name)}</h3>
            ${arrowIcon()}
          </div>
          <p class="card-desc">${escapeHtml(repo.description)}</p>
        </div>
        <div class="card-foot">
          <div class="card-tags">
            ${repo.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          ${
            repo.stars > 0
              ? `<span class="card-meta">${starIcon()} ${repo.stars}</span>`
              : `<span class="card-meta">${escapeHtml(repo.language)}</span>`
          }
        </div>
      </a>`
    )
    .join("");
}

function renderArchive(filter = "all") {
  const list = document.getElementById("repo-list");
  const visible =
    filter === "all"
      ? ARCHIVE_REPOS
      : ARCHIVE_REPOS.filter((r) => r.category === filter || r.language === filter);

  list.innerHTML = visible
    .map(
      (repo) => `
      <a class="repo-row" href="${escapeHtml(repo.url)}" target="_blank" rel="noreferrer">
        <span class="repo-name">${escapeHtml(repo.name)}</span>
        <span class="repo-desc">${escapeHtml(repo.description)}</span>
        <span class="repo-right">
          <span>${escapeHtml(repo.language)}</span>
          ${repo.stars > 0 ? `<span>${starIcon()} ${repo.stars}</span>` : ""}
        </span>
      </a>`
    )
    .join("");
}

function renderLanguages(langCounts) {
  const bar = document.getElementById("lang-bar");
  const legend = document.getElementById("lang-legend");
  const entries = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  const total = entries.reduce((sum, [, count]) => sum + count, 0);
  if (!total) return;

  bar.innerHTML = entries
    .map(([lang, count], idx) => {
      const pct = ((count / total) * 100).toFixed(1);
      const opacity = LANG_OPACITY[idx] ?? 0.2;
      return `<div class="lang-seg" title="${escapeHtml(lang)}: ${pct}%" style="width:${pct}%;background:var(--text);opacity:${opacity}"></div>`;
    })
    .join("");

  legend.innerHTML = entries
    .map(([lang, count], idx) => {
      const pct = Math.round((count / total) * 100);
      const opacity = LANG_OPACITY[idx] ?? 0.2;
      return `
        <span class="lang-item">
          <span class="lang-swatch" style="background:var(--text);opacity:${opacity}"></span>
          <span>${escapeHtml(lang)} ${pct}%</span>
        </span>`;
    })
    .join("");
}

function setupTelegramLink() {
  if (!PROFILE.telegram) return;
  const handle = PROFILE.telegram.replace(/^@/, "");
  const url = `https://t.me/${handle}`;

  const actions = document.getElementById("hero-actions");
  const link = document.createElement("a");
  link.className = "btn btn-secondary";
  link.href = url;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = "Telegram";
  actions.insertBefore(link, actions.children[1] || null);

  const footer = document.getElementById("footer-links");
  const fl = document.createElement("a");
  fl.href = url;
  fl.target = "_blank";
  fl.rel = "noreferrer";
  fl.textContent = "Telegram";
  footer.insertBefore(fl, footer.firstChild);
}

function setupTheme() {
  const root = document.documentElement;
  const meta = document.getElementById("theme-color-meta");
  const saved = localStorage.getItem("portfolio-theme");
  const preferred = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  const initial = saved || preferred;

  function apply(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      meta.setAttribute("content", "#f6f6f4");
    } else {
      root.removeAttribute("data-theme");
      meta.setAttribute("content", "#09090b");
    }
  }

  apply(initial);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    localStorage.setItem("portfolio-theme", next);
    apply(next);
  });
}

function setupFilters() {
  const container = document.getElementById("repo-filters");
  container.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;
    container.querySelectorAll(".filter-btn").forEach((el) => {
      el.classList.remove("is-active");
      el.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    renderArchive(btn.dataset.filter);
  });
}

async function hydrateGitHubData() {
  // Set real baseline from GitHub API snapshot before live refresh completes
  const fallbackLangs = { Python: 4, Rust: 2, Kotlin: 2, JavaScript: 3, QML: 1, C: 1 };
  renderLanguages(fallbackLangs);
  document.getElementById("stat-repos").textContent = "16";
  document.getElementById("stat-stars").textContent = "4";
  document.getElementById("stat-followers").textContent = "1";

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${PROFILE.username}`),
      fetch(`https://api.github.com/users/${PROFILE.username}/repos?per_page=100`),
    ]);

    if (userRes.ok) {
      const user = await userRes.json();
      document.getElementById("stat-repos").textContent = String(user.public_repos ?? 16);
      document.getElementById("stat-followers").textContent = String(user.followers ?? 1);
    }

    if (reposRes.ok) {
      const repos = await reposRes.json();
      const nonForks = repos.filter((r) => !r.fork);
      const stars = nonForks.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
      document.getElementById("stat-stars").textContent = String(stars);

      const langs = {};
      for (const r of nonForks) {
        if (r.language) langs[r.language] = (langs[r.language] || 0) + 1;
      }
      renderLanguages(langs);

      const byName = new Map(repos.map((r) => [r.name, r]));
      const updatedFeatured = FEATURED_REPOS.map((item) => {
        const live = byName.get(item.name);
        return live ? { ...item, stars: live.stargazers_count || 0 } : item;
      });
      renderFeatured(updatedFeatured);
    }
  } catch {
    // Keep snapshot values when offline or rate-limited
  }
}

setupTheme();
setupTelegramLink();
renderFeatured(FEATURED_REPOS);
renderArchive("all");
setupFilters();
hydrateGitHubData();

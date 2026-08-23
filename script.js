// ─── State ────────────────────────────────
let currentSection = "dashboard";

// ─── Section Renderers ────────────────────
const sections = {};

// ─── Navigation ──────────────────────────
function navigate(section) {
  currentSection = section;

  // Update nav links
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.section === section);
  });

  // Render section
  const main = document.getElementById("mainContent");
  if (sections[section]) {
    main.innerHTML = sections[section]();
  } else {
    main.innerHTML = `<div class="text-center py-20"><p class="text-surface-200/40">Section not found</p></div>`;
  }

  // Reinit icons
  setTimeout(() => {
    lucide.createIcons();
    initCharts(section);
  }, 50);

  // Close mobile sidebar
  document.getElementById("sidebar").classList.add("-translate-x-full");
}

// ─── Charts Init ─────────────────────────
let chartInstances = {};

function destroyCharts() {
  Object.values(chartInstances).forEach(c => c && c.destroy());
  chartInstances = {};
}

function initCharts(section) {
  destroyCharts();

  const isLight = document.documentElement.classList.contains('light');
  const chartTextColor = isLight ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.4)';
  const chartTextColorFaint = isLight ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.3)';
  const chartGridColor = isLight ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.05)';
  const chartMuted = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.08)';
  const chartMutedStrong = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';

  const chartColors = {
    purple: "rgba(168,85,247,1)",
    purpleAlpha: "rgba(168,85,247,0.15)",
    pink: "rgba(236,72,153,1)",
    pinkAlpha: "rgba(236,72,153,0.15)",
    cyan: "rgba(6,182,212,1)",
    cyanAlpha: "rgba(6,182,212,0.15)",
    amber: "rgba(245,158,11,1)",
    amberAlpha: "rgba(245,158,11,0.15)",
    green: "rgba(34,197,94,1)",
    greenAlpha: "rgba(34,197,94,0.15)",
    muted: chartMuted,
    mutedStrong: chartMutedStrong,
  };

  const commonOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: chartTextColor, font: { size: 11, family: "Inter" } }
      }
    },
    scales: {
      x: { ticks: { color: chartTextColorFaint, font: { size: 10 } }, grid: { color: chartGridColor } },
      y: { ticks: { color: chartTextColorFaint, font: { size: 10 } }, grid: { color: chartGridColor } }
    }
  };

  if (section === "dashboard") {
    // Streams Chart
    const ctx1 = document.getElementById("streamsChart");
    if (ctx1) {
      chartInstances.streams = new Chart(ctx1, {
        type: "line",
        data: {
          labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
          datasets: [{
            label: "Streams",
            data: [120000,180000,220000,195000,260000,310000,280000,350000,390000,420000,480000,520000],
            borderColor: chartColors.purple,
            backgroundColor: chartColors.purpleAlpha,
            fill: true,
            tension: 0.4,
            pointRadius: 3,
            pointBackgroundColor: chartColors.purple,
          }]
        },
        options: { ...commonOpts, plugins: { ...commonOpts.plugins, legend: { display: false } } }
      });
    }

    // Genres Chart
    const ctx2 = document.getElementById("genresChart");
    if (ctx2) {
      chartInstances.genres = new Chart(ctx2, {
        type: "doughnut",
        data: {
          labels: ["Electronic","Latin","EDM","Indie","Classical","Other"],
          datasets: [{
            data: [28,22,18,12,8,12],
            backgroundColor: [chartColors.purple, chartColors.pink, chartColors.cyan, chartColors.amber, chartColors.green, chartColors.mutedStrong],
            borderWidth: 0,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
              labels: { color: chartTextColor, font: { size: 10, family: "Inter" }, padding: 12, usePointStyle: true, pointStyle: "circle" }
            }
          }
        }
      });
    }
  }

  if (section === "analytics") {
    // User Growth
    const ugCtx = document.getElementById("userGrowthChart");
    if (ugCtx) {
      chartInstances.userGrowth = new Chart(ugCtx, {
        type: "bar",
        data: {
          labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
          datasets: [
            { label: "New Users", data: [120,145,180,210,195,230,265,290,310,340,380,420], backgroundColor: chartColors.purple, borderRadius: 6 },
            { label: "Churned", data: [15,20,12,25,18,22,30,15,28,20,25,18], backgroundColor: chartColors.muted, borderRadius: 6 },
          ]
        },
        options: commonOpts
      });
    }

    // Revenue
    const revCtx = document.getElementById("revenueChart");
    if (revCtx) {
      chartInstances.revenue = new Chart(revCtx, {
        type: "line",
        data: {
          labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
          datasets: [
            { label: "Subscriptions", data: [22,24,26,28,30,32,34,36,38,40,42,44], borderColor: chartColors.purple, backgroundColor: chartColors.purpleAlpha, fill: true, tension: 0.4 },
            { label: "Ads", data: [8,9,10,11,10,12,13,14,12,15,14,16], borderColor: chartColors.pink, backgroundColor: chartColors.pinkAlpha, fill: true, tension: 0.4 },
          ]
        },
        options: commonOpts
      });
    }

    // Top Tracks
    const ttCtx = document.getElementById("topTracksChart");
    if (ttCtx) {
      chartInstances.topTracks = new Chart(ttCtx, {
        type: "bar",
        data: {
          labels: DATA.tracks.slice(0,6).map(t => t.title.length > 12 ? t.title.slice(0,12)+"…" : t.title),
          datasets: [{
            label: "Streams (7d)",
            data: [48200,39100,35400,28900,22300,18600],
            backgroundColor: [chartColors.purple, chartColors.pink, chartColors.cyan, chartColors.amber, chartColors.green, chartColors.mutedStrong],
            borderRadius: 6,
          }]
        },
        options: { ...commonOpts, indexAxis: "y", plugins: { ...commonOpts.plugins, legend: { display: false } } }
      });
    }

    // Subscription Distribution
    const sdCtx = document.getElementById("subDistChart");
    if (sdCtx) {
      chartInstances.subDist = new Chart(sdCtx, {
        type: "doughnut",
        data: {
          labels: ["Premium","Free"],
          datasets: [{
            data: [62, 38],
            backgroundColor: [chartColors.amber, chartColors.muted],
            borderWidth: 0,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
              labels: { color: chartTextColor, font: { size: 11, family: "Inter" }, padding: 16, usePointStyle: true, pointStyle: "circle" }
            }
          }
        }
      });
    }
  }
}

// ─── Init ─────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();

  // Initialize theme
  setTheme(getTheme());
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);

  // Sidebar nav clicks
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      navigate(link.dataset.section);
    });
  });

  // Sidebar toggle mobile
  document.getElementById("sidebarOpen").addEventListener("click", () => {
    document.getElementById("sidebar").classList.remove("-translate-x-full");
  });
  document.getElementById("sidebarClose").addEventListener("click", () => {
    document.getElementById("sidebar").classList.add("-translate-x-full");
  });

  // Modal overlay click to close
  document.getElementById("modalOverlay").addEventListener("click", e => {
    if (e.target === e.currentTarget) closeModal();
  });

  // Global search
  document.getElementById("globalSearch").addEventListener("input", e => {
    const q = e.target.value.toLowerCase();
    if (q.length >= 2) {
      // Search across tracks, users, artists
      const trackMatch = DATA.tracks.some(t => t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q));
      const userMatch = DATA.users.some(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
      const artistMatch = DATA.artists.some(a => a.name.toLowerCase().includes(q));
      if (trackMatch) navigate("tracks");
      else if (userMatch) navigate("users");
      else if (artistMatch) navigate("artists");
    }
  });

  // Admin Logout
  const adminLogoutBtn = document.getElementById("admin-logout-btn");
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener("click", function () {
      localStorage.removeItem("musicana_token");
      localStorage.removeItem("musicana_username");
      localStorage.removeItem("musicana_email");
      localStorage.removeItem("musicana_firstName");
      localStorage.removeItem("musicana_lastName");
      localStorage.removeItem("musicana_roles");
      window.location.href = "../User Dashboard/public/loginForm.html";
    });
  }

  // Render initial section
  navigate("dashboard");
});
// ─── Helpers ─────────────────────────────
function formatNumber(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(1) + "K";
  return n.toString();
}

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const colors = {
    success: "bg-green-600",
    error: "bg-red-600",
    info: "bg-brand-600",
  };
  const icons = {
    success: "check-circle",
    error: "alert-circle",
    info: "info",
  };
  const toast = document.createElement("div");
  toast.className = `flex items-center gap-3 ${colors[type]} text-white px-5 py-3 rounded-xl shadow-2xl text-sm font-medium fade-in`;
  toast.innerHTML = `<i data-lucide="${icons[type]}" class="w-5 h-5"></i> ${message}`;
  container.appendChild(toast);
  lucide.createIcons({ nodes: [toast] });
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(20px)";
    toast.style.transition = "all 0.3s";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function openModal(html) {
  const overlay = document.getElementById("modalOverlay");
  document.getElementById("modalContent").innerHTML = html;
  overlay.classList.add("show");
  setTimeout(() => lucide.createIcons(), 50);
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("show");
}

// ─── Theme Toggle ─────────────────────────
function getTheme() {
  const stored = localStorage.getItem('theme');
  if (stored) return stored;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function setTheme(theme) {
  localStorage.setItem('theme', theme);
  if (theme === 'light') {
    document.documentElement.classList.add('light');
  } else {
    document.documentElement.classList.remove('light');
  }
  updateThemeIcon();
  initCharts(currentSection);
}

function toggleTheme() {
  const current = getTheme();
  setTheme(current === 'dark' ? 'light' : 'dark');
}

function updateThemeIcon() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  const isLight = document.documentElement.classList.contains('light');
  btn.innerHTML = `<i data-lucide="${isLight ? 'moon' : 'sun'}" class="w-5 h-5"></i>`;
  lucide.createIcons({ nodes: [btn] });
}
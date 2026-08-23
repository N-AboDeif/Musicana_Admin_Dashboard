sections.dashboard = () => `
<div class="fade-in">
  <div class="flex items-center justify-between mb-6">
    <div>
      <h1 class="text-2xl font-bold">Welcome back, Admin 👋</h1>
      <p class="text-sm text-surface-200/50 mt-1">Here's what's happening with Musicana today.</p>
    </div>
    <div class="text-sm text-surface-200/40">${new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}</div>
  </div>

  <!-- Stat Cards -->
  <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
    <div class="stat-card bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <div class="flex items-center justify-between mb-3">
        <div class="w-10 h-10 rounded-xl bg-brand-500/15 flex items-center justify-center"><i data-lucide="disc-3" class="w-5 h-5 text-brand-400"></i></div>
        <span class="text-xs font-semibold text-green-400 bg-green-500/10 px-2 py-1 rounded-lg">+12.5%</span>
      </div>
      <p class="text-2xl font-bold">${formatNumber(DATA.tracks.reduce((s,t)=>s+t.plays,0))}</p>
      <p class="text-xs text-surface-200/40 mt-1">Total Streams</p>
    </div>
    <div class="stat-card bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <div class="flex items-center justify-between mb-3">
        <div class="w-10 h-10 rounded-xl bg-pink-500/15 flex items-center justify-center"><i data-lucide="mic-2" class="w-5 h-5 text-pink-400"></i></div>
        <span class="text-xs font-semibold text-green-400 bg-green-500/10 px-2 py-1 rounded-lg">+3</span>
      </div>
      <p class="text-2xl font-bold">${DATA.artists.length}</p>
      <p class="text-xs text-surface-200/40 mt-1">Artists</p>
    </div>
    <div class="stat-card bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <div class="flex items-center justify-between mb-3">
        <div class="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center"><i data-lucide="users" class="w-5 h-5 text-cyan-400"></i></div>
        <span class="text-xs font-semibold text-green-400 bg-green-500/10 px-2 py-1 rounded-lg">+8.2%</span>
      </div>
      <p class="text-2xl font-bold">${DATA.users.length}</p>
      <p class="text-xs text-surface-200/40 mt-1">Users</p>
    </div>
    <div class="stat-card bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <div class="flex items-center justify-between mb-3">
        <div class="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center"><i data-lucide="crown" class="w-5 h-5 text-amber-400"></i></div>
        <span class="text-xs font-semibold text-green-400 bg-green-500/10 px-2 py-1 rounded-lg">+18%</span>
      </div>
      <p class="text-2xl font-bold">${DATA.users.filter(u=>u.subscription==="Premium").length}</p>
      <p class="text-xs text-surface-200/40 mt-1">Premium Subs</p>
    </div>
  </div>

  <!-- Charts Row -->
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
    <div class="lg:col-span-2 bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <h3 class="text-sm font-semibold mb-4">Streams Overview</h3>
      <div class="h-52"><canvas id="streamsChart"></canvas></div>
    </div>
    <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <h3 class="text-sm font-semibold mb-4">Top Genres</h3>
      <div class="h-52"><canvas id="genresChart"></canvas></div>
    </div>
  </div>

  <!-- Recent Tracks -->
  <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-sm font-semibold">Recently Added Tracks</h3>
      <button onclick="navigate('tracks')" class="text-xs text-brand-400 hover:text-brand-300 transition">View All →</button>
    </div>
    <div class="space-y-2">
      ${DATA.tracks.slice(0,5).map(t => `
        <div class="flex items-center gap-3 p-2 rounded-xl hover:bg-white/3 transition group">
          <img src="${t.cover}" class="w-10 h-10 rounded-lg object-cover" alt="" />
          <div class="min-w-0 flex-1">
            <p class="text-sm font-medium truncate">${t.title}</p>
            <p class="text-xs text-surface-200/40 truncate">${t.artist} · ${t.album}</p>
          </div>
          <span class="text-xs text-surface-200/40">${t.duration}</span>
          <span class="text-xs font-medium ${t.status==='published'?'text-green-400':'text-amber-400'}">${t.status}</span>
          <span class="text-xs text-surface-200/30">${formatNumber(t.plays)} ▶</span>
        </div>
      `).join("")}
    </div>
  </div>
</div>
`;
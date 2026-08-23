// ─── ANALYTICS ────────────────────────────
sections.analytics = () => `
<div class="fade-in">
  <div class="mb-6">
    <h1 class="text-2xl font-bold">Analytics</h1>
    <p class="text-sm text-surface-200/50 mt-1">Platform performance and insights</p>
  </div>

  <!-- Quick Stats -->
  <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
    <div class="stat-card bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <p class="text-xs text-surface-200/40 mb-1">Total Streams (30d)</p>
      <p class="text-2xl font-bold">2.4M</p>
      <p class="text-xs text-green-400 mt-1">↑ 14.2% vs last month</p>
    </div>
    <div class="stat-card bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <p class="text-xs text-surface-200/40 mb-1">New Users (30d)</p>
      <p class="text-2xl font-bold">1,847</p>
      <p class="text-xs text-green-400 mt-1">↑ 8.5% vs last month</p>
    </div>
    <div class="stat-card bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <p class="text-xs text-surface-200/40 mb-1">Revenue (30d)</p>
      <p class="text-2xl font-bold">$48.2K</p>
      <p class="text-xs text-green-400 mt-1">↑ 22.1% vs last month</p>
    </div>
    <div class="stat-card bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <p class="text-xs text-surface-200/40 mb-1">Avg. Session Duration</p>
      <p class="text-2xl font-bold">23m 42s</p>
      <p class="text-xs text-red-400 mt-1">↓ 2.3% vs last month</p>
    </div>
  </div>

  <!-- Charts -->
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
    <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <h3 class="text-sm font-semibold mb-4">User Growth</h3>
      <div class="h-52"><canvas id="userGrowthChart"></canvas></div>
    </div>
    <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <h3 class="text-sm font-semibold mb-4">Revenue Breakdown</h3>
      <div class="h-52"><canvas id="revenueChart"></canvas></div>
    </div>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
    <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <h3 class="text-sm font-semibold mb-4">Top Tracks (7d)</h3>
      <div class="h-52"><canvas id="topTracksChart"></canvas></div>
    </div>
    <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <h3 class="text-sm font-semibold mb-4">Subscription Distribution</h3>
      <div class="h-52"><canvas id="subDistChart"></canvas></div>
    </div>
  </div>
</div>
`;
// ─── SETTINGS ──────────────────────────────
sections.settings = () => `
<div class="fade-in">
  <div class="mb-6">
    <h1 class="text-2xl font-bold">Settings</h1>
    <p class="text-sm text-surface-200/50 mt-1">Platform configuration</p>
  </div>
  <div class="max-w-2xl space-y-6">
    <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <h3 class="font-semibold mb-4">General</h3>
      <div class="space-y-4">
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Platform Name</label><input class="form-input" value="Musicana" /></div>
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Tagline</label><input class="form-input" value="Your Music, Your World" /></div>
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Default Language</label>
          <select class="form-input"><option>English</option><option>Spanish</option><option>Persian</option><option>French</option></select>
        </div>
      </div>
    </div>
    <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <h3 class="font-semibold mb-4">Upload Limits</h3>
      <div class="grid grid-cols-2 gap-4">
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Max Audio Size (MB)</label><input type="number" class="form-input" value="50" /></div>
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Max Cover Size (MB)</label><input type="number" class="form-input" value="5" /></div>
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Supported Audio Formats</label><input class="form-input" value="MP3, WAV, FLAC, AAC" /></div>
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Max Image Resolution</label><input class="form-input" value="3000x3000" /></div>
      </div>
    </div>
    <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5">
      <h3 class="font-semibold mb-4">Notifications</h3>
      <div class="space-y-3">
        <label class="flex items-center justify-between"><span class="text-sm">Email notifications for new uploads</span><input type="checkbox" checked class="accent-brand-500 w-4 h-4" /></label>
        <label class="flex items-center justify-between"><span class="text-sm">New user signup alerts</span><input type="checkbox" checked class="accent-brand-500 w-4 h-4" /></label>
        <label class="flex items-center justify-between"><span class="text-sm">Weekly analytics digest</span><input type="checkbox" class="accent-brand-500 w-4 h-4" /></label>
        <label class="flex items-center justify-between"><span class="text-sm">Error and system alerts</span><input type="checkbox" checked class="accent-brand-500 w-4 h-4" /></label>
      </div>
    </div>
    <button onclick="showToast('Settings saved!')" class="bg-gradient-to-r from-brand-600 to-pink-600 hover:from-brand-500 hover:to-pink-500 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">Save Settings</button>
  </div>
</div>
`;
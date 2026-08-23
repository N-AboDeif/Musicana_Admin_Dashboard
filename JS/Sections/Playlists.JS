// ─── PLAYLISTS ───────────────────────────
sections.playlists = () => `
<div class="fade-in">
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
    <div>
      <h1 class="text-2xl font-bold">Playlists</h1>
      <p class="text-sm text-surface-200/50 mt-1">${DATA.playlists.length} playlists curated</p>
    </div>
    <button onclick="openAddPlaylistModal()" class="inline-flex items-center gap-2 bg-gradient-to-r from-brand-600 to-pink-600 hover:from-brand-500 hover:to-pink-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">
      <i data-lucide="plus" class="w-4 h-4"></i> Create Playlist
    </button>
  </div>
  <div class="bg-surface-800/60 border border-white/5 rounded-2xl overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-white/5 text-left text-xs text-surface-200/40 uppercase tracking-wider">
            <th class="px-5 py-3 font-semibold">Playlist</th>
            <th class="px-5 py-3 font-semibold">Curator</th>
            <th class="px-5 py-3 font-semibold">Tracks</th>
            <th class="px-5 py-3 font-semibold">Followers</th>
            <th class="px-5 py-3 font-semibold">Type</th>
            <th class="px-5 py-3 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${DATA.playlists.map(p => `
            <tr class="table-row border-b border-white/3">
              <td class="px-5 py-3">
                <div class="flex items-center gap-3">
                  <img src="${p.cover}" class="w-10 h-10 rounded-lg object-cover" />
                  <span class="font-medium">${p.name}</span>
                </div>
              </td>
              <td class="px-5 py-3 text-xs text-surface-200/60">${p.curator}</td>
              <td class="px-5 py-3 text-xs text-surface-200/60">${p.tracks}</td>
              <td class="px-5 py-3 text-xs text-surface-200/60">${formatNumber(p.followers)}</td>
              <td class="px-5 py-3"><span class="badge ${p.type==='public'?'bg-green-500/15 text-green-400':'bg-amber-500/15 text-amber-400'}">${p.type}</span></td>
              <td class="px-5 py-3 text-right">
                <div class="flex items-center justify-end gap-1">
                  <button onclick="openEditPlaylistModal(${p.id})" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="pencil" class="w-3.5 h-3.5 text-surface-200/50"></i></button>
                  <button onclick="togglePlaylistType(${p.id})" class="p-1.5 rounded-lg hover:bg-white/10 transition" title="Toggle type"><i data-lucide="${p.type==='public'?'globe':'lock'}" class="w-3.5 h-3.5 text-surface-200/50"></i></button>
                  <button onclick="deletePlaylist(${p.id})" class="p-1.5 rounded-lg hover:bg-red-500/10 transition"><i data-lucide="trash-2" class="w-3.5 h-3.5 text-red-400/60"></i></button>
                </div>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  </div>
</div>
`;

function openAddPlaylistModal() {
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-bold">Create Playlist</h2>
        <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="handleAddPlaylist(event)" class="space-y-4">
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Name</label><input class="form-input" required placeholder="Playlist name" /></div>
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Curator</label><input class="form-input" placeholder="Curator name" /></div>
        <div>
          <label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Visibility</label>
          <div class="flex gap-2">
            <label class="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 cursor-pointer has-[:checked]:border-brand-500/50 has-[:checked]:bg-brand-500/10 transition"><input type="radio" name="ptype" value="public" checked class="accent-brand-500" /> <span class="text-xs">🌐 Public</span></label>
            <label class="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 cursor-pointer has-[:checked]:border-amber-500/50 has-[:checked]:bg-amber-500/10 transition"><input type="radio" name="ptype" value="private" class="accent-amber-500" /> <span class="text-xs">🔒 Private</span></label>
          </div>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-gradient-to-r from-brand-600 to-pink-600 text-white text-sm font-semibold py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">Create</button>
          <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl border border-white/10 text-sm font-medium hover:bg-white/5 transition">Cancel</button>
        </div>
      </form>
    </div>
  `);
}

function handleAddPlaylist(e) {
  e.preventDefault();
  closeModal();
  showToast("Playlist created!");
}

function openEditPlaylistModal(id) {
  const p = DATA.playlists.find(p=>p.id===id);
  if(!p) return;
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-bold">Edit Playlist</h2>
        <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="handleEditPlaylist(event, ${p.id})" class="space-y-4">
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Name</label><input class="form-input" value="${p.name}" /></div>
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Curator</label><input class="form-input" value="${p.curator}" /></div>
        <div>
          <label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Visibility</label>
          <div class="flex gap-2">
            <label class="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 cursor-pointer has-[:checked]:border-brand-500/50 has-[:checked]:bg-brand-500/10 transition"><input type="radio" name="ptype" value="public" ${p.type==='public'?'checked':''} class="accent-brand-500" /> <span class="text-xs">🌐 Public</span></label>
            <label class="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 cursor-pointer has-[:checked]:border-amber-500/50 has-[:checked]:bg-amber-500/10 transition"><input type="radio" name="ptype" value="private" ${p.type==='private'?'checked':''} class="accent-amber-500" /> <span class="text-xs">🔒 Private</span></label>
          </div>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-gradient-to-r from-brand-600 to-pink-600 text-white text-sm font-semibold py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">Save</button>
          <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl border border-white/10 text-sm font-medium hover:bg-white/5 transition">Cancel</button>
        </div>
      </form>
    </div>
  `);
}

function handleEditPlaylist(e, id) {
  e.preventDefault();
  closeModal();
  showToast("Playlist updated!");
}

function togglePlaylistType(id) {
  const p = DATA.playlists.find(p=>p.id===id);
  if(p) {
    p.type = p.type === "public" ? "private" : "public";
    navigate("playlists");
    showToast(`Playlist set to ${p.type}`, "info");
  }
}

function deletePlaylist(id) {
  DATA.playlists = DATA.playlists.filter(p=>p.id!==id);
  navigate("playlists");
  showToast("Playlist deleted", "error");
}
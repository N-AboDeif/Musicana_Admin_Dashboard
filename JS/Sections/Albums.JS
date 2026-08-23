// ─── ALBUMS ──────────────────────────────
sections.albums = () => `
<div class="fade-in">
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
    <div>
      <h1 class="text-2xl font-bold">Albums</h1>
      <p class="text-sm text-surface-200/50 mt-1">${DATA.albums.length} albums in the library</p>
    </div>
    <button onclick="openAddAlbumModal()" class="inline-flex items-center gap-2 bg-gradient-to-r from-brand-600 to-pink-600 hover:from-brand-500 hover:to-pink-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">
      <i data-lucide="plus" class="w-4 h-4"></i> Add Album
    </button>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
    ${DATA.albums.map(a => `
      <div class="group bg-surface-800/60 border border-white/5 rounded-2xl overflow-hidden hover:border-brand-500/20 transition-all duration-300">
        <div class="relative aspect-[4/3] overflow-hidden">
          <img src="${a.cover}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-surface-950/80 to-transparent"></div>
          <div class="absolute bottom-3 left-3 right-3">
            <p class="font-semibold text-sm truncate">${a.title}</p>
            <p class="text-xs text-surface-200/50">${a.artist}</p>
          </div>
        </div>
        <div class="p-4 flex items-center justify-between">
          <div class="flex items-center gap-3 text-xs text-surface-200/40">
            <span class="flex items-center gap-1"><i data-lucide="disc-3" class="w-3 h-3"></i> ${a.tracks}</span>
            <span>${a.genre}</span>
            <span class="badge ${a.status==='published'?'bg-green-500/15 text-green-400':'bg-amber-500/15 text-amber-400'}">${a.status}</span>
          </div>
          <div class="flex gap-1">
            <button onclick="openEditAlbumModal(${a.id})" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="pencil" class="w-3.5 h-3.5 text-surface-200/50"></i></button>
            <button onclick="deleteAlbum(${a.id})" class="p-1.5 rounded-lg hover:bg-red-500/10 transition"><i data-lucide="trash-2" class="w-3.5 h-3.5 text-red-400/60"></i></button>
          </div>
        </div>
      </div>
    `).join("")}
  </div>
</div>
`;

function openAddAlbumModal() {
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-bold">Add New Album</h2>
        <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="handleAddAlbum(event)" class="space-y-4">
        <div class="upload-zone p-6 text-center mb-2" onclick="this.querySelector('input').click()">
          <i data-lucide="image" class="w-8 h-8 text-brand-400 mx-auto mb-2"></i>
          <p class="text-xs text-surface-200/40">Upload album cover</p>
          <input type="file" accept="image/*" class="hidden" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Album Title</label><input class="form-input" required placeholder="Album title" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Artist</label><input class="form-input" required placeholder="Artist name" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Genre</label>
            <select class="form-input">${DATA.categories.genres.map(g=>`<option>${g}</option>`).join("")}</select>
          </div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Release Date</label><input type="date" class="form-input" /></div>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-gradient-to-r from-brand-600 to-pink-600 text-white text-sm font-semibold py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">Add Album</button>
          <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl border border-white/10 text-sm font-medium hover:bg-white/5 transition">Cancel</button>
        </div>
      </form>
    </div>
  `);
}

function handleAddAlbum(e) {
  e.preventDefault();
  closeModal();
  showToast("Album added successfully!");
}

function openEditAlbumModal(id) {
  const a = DATA.albums.find(a=>a.id===id);
  if(!a) return;
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-bold">Edit Album</h2>
        <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="handleEditAlbum(event, ${a.id})" class="space-y-4">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Album Title</label><input class="form-input" value="${a.title}" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Artist</label><input class="form-input" value="${a.artist}" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Genre</label>
            <select class="form-input">${DATA.categories.genres.map(g=>`<option ${g===a.genre?'selected':''}>${g}</option>`).join("")}</select>
          </div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Release Date</label><input type="date" class="form-input" value="${a.released}" /></div>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-gradient-to-r from-brand-600 to-pink-600 text-white text-sm font-semibold py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">Save Changes</button>
          <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl border border-white/10 text-sm font-medium hover:bg-white/5 transition">Cancel</button>
        </div>
      </form>
    </div>
  `);
}

function handleEditAlbum(e, id) {
  e.preventDefault();
  closeModal();
  showToast("Album updated!");
}

function deleteAlbum(id) {
  DATA.albums = DATA.albums.filter(a=>a.id!==id);
  navigate("albums");
  showToast("Album deleted", "error");
}
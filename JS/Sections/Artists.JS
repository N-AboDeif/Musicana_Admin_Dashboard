// ─── ARTISTS ──────────────────────────────
sections.artists = () => `
<div class="fade-in">
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
    <div>
      <h1 class="text-2xl font-bold">Artists</h1>
      <p class="text-sm text-surface-200/50 mt-1">${DATA.artists.length} artists on the platform</p>
    </div>
    <button onclick="openAddArtistModal()" class="inline-flex items-center gap-2 bg-gradient-to-r from-brand-600 to-pink-600 hover:from-brand-500 hover:to-pink-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">
      <i data-lucide="user-plus" class="w-4 h-4"></i> Add Artist
    </button>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
    ${DATA.artists.map(a => `
      <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5 hover:border-brand-500/20 transition-all group">
        <div class="flex items-start gap-4">
          <div class="relative">
            <img src="${a.avatar}" class="w-14 h-14 rounded-xl object-cover" />
            ${a.verified ? '<div class="absolute -top-1 -right-1 w-5 h-5 bg-brand-500 rounded-full flex items-center justify-center"><i data-lucide="check" class="w-3 h-3 text-white"></i></div>' : ''}
          </div>
          <div class="min-w-0 flex-1">
            <p class="font-semibold truncate">${a.name}</p>
            <p class="text-xs text-surface-200/40">${a.country}</p>
            <div class="flex flex-wrap gap-1 mt-2">
              ${a.genres.map(g=>`<span class="badge bg-brand-500/10 text-brand-300">${g}</span>`).join("")}
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
          <div class="flex gap-4 text-xs text-surface-200/40">
            <span><strong class="text-surface-100 font-medium">${a.tracks}</strong> tracks</span>
            <span><strong class="text-surface-100 font-medium">${a.monthlyListeners}M</strong> listeners</span>
          </div>
          <div class="flex gap-1">
            <button onclick="openEditArtistModal(${a.id})" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="pencil" class="w-3.5 h-3.5 text-surface-200/50"></i></button>
            <button onclick="deleteArtist(${a.id})" class="p-1.5 rounded-lg hover:bg-red-500/10 transition"><i data-lucide="trash-2" class="w-3.5 h-3.5 text-red-400/60"></i></button>
          </div>
        </div>
      </div>
    `).join("")}
  </div>
</div>
`;

function openAddArtistModal() {
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-bold">Add New Artist</h2>
        <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="handleAddArtist(event)" class="space-y-4">
        <div class="flex justify-center mb-2">
          <div class="upload-zone w-24 h-24 rounded-full flex items-center justify-center" onclick="this.querySelector('input').click()">
            <i data-lucide="camera" class="w-6 h-6 text-brand-400"></i>
            <input type="file" accept="image/*" class="hidden" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Name</label><input class="form-input" required placeholder="Artist name" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Country</label><input class="form-input" placeholder="Country" /></div>
        </div>
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Genres (comma separated)</label><input class="form-input" placeholder="e.g. Pop, Electronic" /></div>
        <div class="flex items-center gap-2">
          <input type="checkbox" id="verifiedCheck" class="accent-brand-500" />
          <label for="verifiedCheck" class="text-xs text-surface-200/60">Verified Artist</label>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-gradient-to-r from-brand-600 to-pink-600 text-white text-sm font-semibold py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">Add Artist</button>
          <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl border border-white/10 text-sm font-medium hover:bg-white/5 transition">Cancel</button>
        </div>
      </form>
    </div>
  `);
}

function handleAddArtist(e) {
  e.preventDefault();
  closeModal();
  showToast("Artist added!");
}

function openEditArtistModal(id) {
  const a = DATA.artists.find(a=>a.id===id);
  if(!a) return;
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-bold">Edit Artist</h2>
        <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="handleEditArtist(event, ${a.id})" class="space-y-4">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Name</label><input class="form-input" value="${a.name}" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Country</label><input class="form-input" value="${a.country}" /></div>
        </div>
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Genres</label><input class="form-input" value="${a.genres.join(', ')}" /></div>
        <div class="flex items-center gap-2">
          <input type="checkbox" id="verifiedEdit" ${a.verified?'checked':''} class="accent-brand-500" />
          <label for="verifiedEdit" class="text-xs text-surface-200/60">Verified Artist</label>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-gradient-to-r from-brand-600 to-pink-600 text-white text-sm font-semibold py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">Save</button>
          <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl border border-white/10 text-sm font-medium hover:bg-white/5 transition">Cancel</button>
        </div>
      </form>
    </div>
  `);
}

function handleEditArtist(e, id) {
  e.preventDefault();
  closeModal();
  showToast("Artist updated!");
}

function deleteArtist(id) {
  DATA.artists = DATA.artists.filter(a=>a.id!==id);
  navigate("artists");
  showToast("Artist deleted", "error");
}
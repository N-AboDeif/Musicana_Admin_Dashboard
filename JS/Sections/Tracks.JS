// ─── TRACKS ──────────────────────────────
sections.tracks = () => `
<div class="fade-in">
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
    <div>
      <h1 class="text-2xl font-bold">Tracks</h1>
      <p class="text-sm text-surface-200/50 mt-1">Manage all tracks in the library</p>
    </div>
    <button onclick="openUploadTrackModal()" class="inline-flex items-center gap-2 bg-gradient-to-r from-brand-600 to-pink-600 hover:from-brand-500 hover:to-pink-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">
      <i data-lucide="upload" class="w-4 h-4"></i> Upload Track
    </button>
  </div>

  <!-- Filters -->
  <div class="flex flex-wrap gap-2 mb-4">
    <input id="trackSearch" type="text" placeholder="Search tracks…" class="form-input max-w-xs !py-2 !text-xs" oninput="filterTracks()" />
    <select id="trackGenreFilter" class="form-input !w-auto !py-2 !text-xs" onchange="filterTracks()">
      <option value="">All Genres</option>
      ${DATA.categories.genres.map(g => `<option value="${g}">${g}</option>`).join("")}
    </select>
    <select id="trackStatusFilter" class="form-input !w-auto !py-2 !text-xs" onchange="filterTracks()">
      <option value="">All Status</option>
      <option value="published">Published</option>
      <option value="draft">Draft</option>
    </select>
  </div>

  <!-- Table -->
  <div class="bg-surface-800/60 border border-white/5 rounded-2xl overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-white/5 text-left text-xs text-surface-200/40 uppercase tracking-wider">
            <th class="px-5 py-3 font-semibold">Track</th>
            <th class="px-5 py-3 font-semibold">Genre</th>
            <th class="px-5 py-3 font-semibold">Mood</th>
            <th class="px-5 py-3 font-semibold">Language</th>
            <th class="px-5 py-3 font-semibold">Duration</th>
            <th class="px-5 py-3 font-semibold">Plays</th>
            <th class="px-5 py-3 font-semibold">Status</th>
            <th class="px-5 py-3 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody id="tracksTableBody">
          ${renderTrackRows(DATA.tracks)}
        </tbody>
      </table>
    </div>
  </div>
</div>
`;

function renderTrackRows(tracks) {
  return tracks.map(t => `
    <tr class="table-row border-b border-white/3">
      <td class="px-5 py-3">
        <div class="flex items-center gap-3">
          <img src="${t.cover}" class="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
          <div class="min-w-0">
            <p class="font-medium truncate">${t.title}</p>
            <p class="text-xs text-surface-200/40 truncate">${t.artist} · ${t.album}</p>
          </div>
        </div>
      </td>
      <td class="px-5 py-3 text-xs text-surface-200/60">${t.genre}</td>
      <td class="px-5 py-3 text-xs text-surface-200/60">${t.mood}</td>
      <td class="px-5 py-3 text-xs text-surface-200/60">${t.language}</td>
      <td class="px-5 py-3 text-xs text-surface-200/60">${t.duration}</td>
      <td class="px-5 py-3 text-xs text-surface-200/60">${formatNumber(t.plays)}</td>
      <td class="px-5 py-3"><span class="badge ${t.status==='published'?'bg-green-500/15 text-green-400':'bg-amber-500/15 text-amber-400'}">${t.status}</span></td>
      <td class="px-5 py-3 text-right">
        <div class="flex items-center justify-end gap-1">
          <button onclick="openEditTrackModal(${t.id})" class="p-1.5 rounded-lg hover:bg-white/10 transition" title="Edit"><i data-lucide="pencil" class="w-3.5 h-3.5 text-surface-200/50"></i></button>
          <button onclick="deleteTrack(${t.id})" class="p-1.5 rounded-lg hover:bg-red-500/10 transition" title="Delete"><i data-lucide="trash-2" class="w-3.5 h-3.5 text-red-400/60"></i></button>
        </div>
      </td>
    </tr>
  `).join("");
}

function filterTracks() {
  const search = document.getElementById("trackSearch").value.toLowerCase();
  const genre = document.getElementById("trackGenreFilter").value;
  const status = document.getElementById("trackStatusFilter").value;
  const filtered = DATA.tracks.filter(t => {
    const matchSearch = !search || t.title.toLowerCase().includes(search) || t.artist.toLowerCase().includes(search);
    const matchGenre = !genre || t.genre === genre;
    const matchStatus = !status || t.status === status;
    return matchSearch && matchGenre && matchStatus;
  });
  document.getElementById("tracksTableBody").innerHTML = renderTrackRows(filtered);
  lucide.createIcons();
}

function openUploadTrackModal() {
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-bold">Upload New Track</h2>
        <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="handleUploadTrack(event)" class="space-y-4">
        <!-- Audio Upload -->
        <div>
          <label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Audio File</label>
          <div class="upload-zone p-6 text-center" onclick="this.querySelector('input').click()">
            <i data-lucide="file-audio" class="w-8 h-8 text-brand-400 mx-auto mb-2"></i>
            <p class="text-xs text-surface-200/40">Click or drag to upload audio</p>
            <p class="text-[10px] text-surface-200/25 mt-1">MP3, WAV, FLAC — Max 50MB</p>
            <input type="file" accept="audio/*" class="hidden" />
          </div>
        </div>
        <!-- Cover Art -->
        <div>
          <label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Cover Art</label>
          <div class="upload-zone p-4 text-center" onclick="this.querySelector('input').click()">
            <i data-lucide="image" class="w-6 h-6 text-brand-400 mx-auto mb-1"></i>
            <p class="text-xs text-surface-200/40">Upload cover image</p>
            <input type="file" accept="image/*" class="hidden" />
          </div>
        </div>
        <!-- Fields -->
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Title</label><input class="form-input" required placeholder="Track title" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Artist</label><input
          type="number" class="form-input" required placeholder="Artist ID" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Artist</label><input type="number" class="form-input" required placeholder="Artist ID (Optional) " /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Artist</label><input type="number" class="form-input" required placeholder="Artist ID (Optional)" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Album</label><input class="form-input" placeholder="Album name" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Duration</label><input class="form-input" placeholder="0:00" /></div>
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Genre</label>
            <select class="form-input">${DATA.categories.genres.map(g=>`<option>${g}</option>`).join("")}</select>
          </div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Mood</label>
            <select class="form-input">${DATA.categories.moods.map(m=>`<option>${m}</option>`).join("")}</select>
          </div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Language</label>
            <select class="form-input">${DATA.categories.languages.map(l=>`<option>${l}</option>`).join("")}</select>
          </div>
        </div>
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Lyrics</label><textarea class="form-input h-20 resize-none" placeholder="Optional lyrics…"></textarea></div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-gradient-to-r from-brand-600 to-pink-600 hover:from-brand-500 hover:to-pink-500 text-white text-sm font-semibold py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">Upload & Publish</button>
          <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl border border-white/10 text-sm font-medium hover:bg-white/5 transition">Cancel</button>
        </div>
      </form>
    </div>
  `);
}

function handleUploadTrack(e) {
  e.preventDefault();
  closeModal();
  showToast("Track uploaded successfully!");
}

function openEditTrackModal(id) {
  const t = DATA.tracks.find(t=>t.id===id);
  if(!t) return;
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-bold">Edit Track</h2>
        <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="handleEditTrack(event, ${t.id})" class="space-y-4">
        <div class="flex items-center gap-4 mb-2">
          <img src="${t.cover}" class="w-16 h-16 rounded-xl object-cover" />
          <div><p class="text-sm text-surface-200/40">Current cover</p><button type="button" class="text-xs text-brand-400 mt-1 hover:underline">Change cover</button></div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Title</label><input class="form-input" value="${t.title}" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Artist</label><input class="form-input" value="${t.artist}" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Album</label><input class="form-input" value="${t.album}" /></div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Duration</label><input class="form-input" value="${t.duration}" /></div>
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Genre</label>
            <select class="form-input">${DATA.categories.genres.map(g=>`<option ${g===t.genre?'selected':''}>${g}</option>`).join("")}</select>
          </div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Mood</label>
            <select class="form-input">${DATA.categories.moods.map(m=>`<option ${m===t.mood?'selected':''}>${m}</option>`).join("")}</select>
          </div>
          <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Language</label>
            <select class="form-input">${DATA.categories.languages.map(l=>`<option ${l===t.language?'selected':''}>${l}</option>`).join("")}</select>
          </div>
        </div>
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Lyrics</label><textarea class="form-input h-20 resize-none" placeholder="Optional lyrics…"></textarea></div>
        <div>
          <label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Status</label>
          <div class="flex gap-2">
            <label class="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 cursor-pointer has-[:checked]:border-brand-500/50 has-[:checked]:bg-brand-500/10 transition"><input type="radio" name="status" value="published" ${t.status==='published'?'checked':''} class="accent-brand-500" /> <span class="text-xs">Published</span></label>
            <label class="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 cursor-pointer has-[:checked]:border-amber-500/50 has-[:checked]:bg-amber-500/10 transition"><input type="radio" name="status" value="draft" ${t.status==='draft'?'checked':''} class="accent-amber-500" /> <span class="text-xs">Draft</span></label>
          </div>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-gradient-to-r from-brand-600 to-pink-600 text-white text-sm font-semibold py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">Save Changes</button>
          <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl border border-white/10 text-sm font-medium hover:bg-white/5 transition">Cancel</button>
        </div>
      </form>
    </div>
  `);
}

function handleEditTrack(e, id) {
  e.preventDefault();
  closeModal();
  showToast("Track updated successfully!");
}

function deleteTrack(id) {
  openModal(`
    <div class="p-6 text-center">
      <div class="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
        <i data-lucide="trash-2" class="w-7 h-7 text-red-400"></i>
      </div>
      <h2 class="text-lg font-bold mb-2">Delete Track?</h2>
      <p class="text-sm text-surface-200/50 mb-6">This action cannot be undone. The track will be permanently removed.</p>
      <div class="flex gap-3">
        <button onclick="confirmDeleteTrack(${id})" class="flex-1 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold py-2.5 rounded-xl transition">Delete</button>
        <button onclick="closeModal()" class="flex-1 py-2.5 rounded-xl border border-white/10 text-sm font-medium hover:bg-white/5 transition">Cancel</button>
      </div>
    </div>
  `);
}

function confirmDeleteTrack(id) {
  DATA.tracks = DATA.tracks.filter(t=>t.id!==id);
  closeModal();
  navigate("tracks");
  showToast("Track deleted", "error");
}
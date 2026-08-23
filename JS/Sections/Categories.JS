// ─── CATEGORIES ──────────────────────────
sections.categories = () => {
  function renderTagList(items, type) {
    return `<div class="flex flex-wrap gap-2">
      ${items.map((item, i) => `
        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-800 border border-white/5 rounded-xl text-xs font-medium hover:border-brand-500/30 transition group">
          ${item}
          <button onclick="removeCategory('${type}', ${i})" class="opacity-0 group-hover:opacity-100 transition"><i data-lucide="x" class="w-3 h-3 text-red-400/60"></i></button>
        </span>
      `).join("")}
    </div>`;
  }

  return `
  <div class="fade-in">
    <div class="mb-6">
      <h1 class="text-2xl font-bold">Categories</h1>
      <p class="text-sm text-surface-200/50 mt-1">Manage genres, moods, and languages for track categorization</p>
    </div>

    <div class="space-y-6">
      <!-- Genres -->
      <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-brand-500/15 flex items-center justify-center"><i data-lucide="music" class="w-4 h-4 text-brand-400"></i></div>
            <h3 class="font-semibold">Genres</h3>
            <span class="text-xs text-surface-200/40">(${DATA.categories.genres.length})</span>
          </div>
          <button onclick="openAddCategoryModal('genres')" class="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 transition"><i data-lucide="plus" class="w-3 h-3"></i> Add</button>
        </div>
        ${renderTagList(DATA.categories.genres, 'genres')}
      </div>

      <!-- Moods -->
      <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-pink-500/15 flex items-center justify-center"><i data-lucide="heart" class="w-4 h-4 text-pink-400"></i></div>
            <h3 class="font-semibold">Moods</h3>
            <span class="text-xs text-surface-200/40">(${DATA.categories.moods.length})</span>
          </div>
          <button onclick="openAddCategoryModal('moods')" class="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 transition"><i data-lucide="plus" class="w-3 h-3"></i> Add</button>
        </div>
        ${renderTagList(DATA.categories.moods, 'moods')}
      </div>

      <!-- Languages -->
      <div class="bg-surface-800/60 border border-white/5 rounded-2xl p-5">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-cyan-500/15 flex items-center justify-center"><i data-lucide="globe" class="w-4 h-4 text-cyan-400"></i></div>
            <h3 class="font-semibold">Languages</h3>
            <span class="text-xs text-surface-200/40">(${DATA.categories.languages.length})</span>
          </div>
          <button onclick="openAddCategoryModal('languages')" class="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 transition"><i data-lucide="plus" class="w-3 h-3"></i> Add</button>
        </div>
        ${renderTagList(DATA.categories.languages, 'languages')}
      </div>
    </div>
  </div>
  `;
};

function openAddCategoryModal(type) {
  const label = type.charAt(0).toUpperCase() + type.slice(1);
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-bold">Add ${label.slice(0,-1)}</h2>
        <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="handleAddCategory(event, '${type}')" class="space-y-4">
        <div><label class="block text-xs font-semibold text-surface-200/60 mb-1.5">Name</label><input id="newCatInput" class="form-input" required placeholder="Enter name" /></div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-gradient-to-r from-brand-600 to-pink-600 text-white text-sm font-semibold py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">Add</button>
          <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl border border-white/10 text-sm font-medium hover:bg-white/5 transition">Cancel</button>
        </div>
      </form>
    </div>
  `);
}

function handleAddCategory(e, type) {
  e.preventDefault();
  const val = document.getElementById("newCatInput").value.trim();
  if(val && !DATA.categories[type].includes(val)) {
    DATA.categories[type].push(val);
  }
  closeModal();
  navigate("categories");
  showToast("Category added!");
}

function removeCategory(type, index) {
  DATA.categories[type].splice(index, 1);
  navigate("categories");
  showToast("Category removed", "info");
}
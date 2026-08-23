// ─── USERS ────────────────────────────────
sections.users = () => `
<div class="fade-in">
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
    <div>
      <h1 class="text-2xl font-bold">Users</h1>
      <p class="text-sm text-surface-200/50 mt-1">${DATA.users.length} registered users</p>
    </div>
  </div>

  <!-- Filters -->
  <div class="flex flex-wrap gap-2 mb-4">
    <input id="userSearch" type="text" placeholder="Search users…" class="form-input max-w-xs !py-2 !text-xs" oninput="filterUsers()" />
    <select id="userRoleFilter" class="form-input !w-auto !py-2 !text-xs" onchange="filterUsers()">
      <option value="">All Roles</option>
      <option value="Admin">Admin</option>
      <option value="Artist">Artist</option>
      <option value="Listener">Listener</option>
    </select>
    <select id="userStatusFilter" class="form-input !w-auto !py-2 !text-xs" onchange="filterUsers()">
      <option value="">All Status</option>
      <option value="active">Active</option>
      <option value="banned">Banned</option>
    </select>
    <select id="userSubFilter" class="form-input !w-auto !py-2 !text-xs" onchange="filterUsers()">
      <option value="">All Plans</option>
      <option value="Premium">Premium</option>
      <option value="Free">Free</option>
    </select>
  </div>

  <!-- Table -->
  <div class="bg-surface-800/60 border border-white/5 rounded-2xl overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-white/5 text-left text-xs text-surface-200/40 uppercase tracking-wider">
            <th class="px-5 py-3 font-semibold">User</th>
            <th class="px-5 py-3 font-semibold">Role</th>
            <th class="px-5 py-3 font-semibold">Status</th>
            <th class="px-5 py-3 font-semibold">Subscription</th>
            <th class="px-5 py-3 font-semibold">Joined</th>
            <th class="px-5 py-3 font-semibold">Tracks Heard</th>
            <th class="px-5 py-3 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody id="usersTableBody">
          ${renderUserRows(DATA.users)}
        </tbody>
      </table>
    </div>
  </div>
</div>
`;

function renderUserRows(users) {
  return users.map(u => `
    <tr class="table-row border-b border-white/3">
      <td class="px-5 py-3">
        <div class="flex items-center gap-3">
          <img src="${u.avatar}" class="w-9 h-9 rounded-full object-cover" />
          <div class="min-w-0">
            <p class="font-medium truncate">${u.name}</p>
            <p class="text-xs text-surface-200/40 truncate">${u.email}</p>
          </div>
        </div>
      </td>
      <td class="px-5 py-3"><span class="badge ${u.role==='Admin'?'bg-red-500/15 text-red-400':u.role==='Artist'?'bg-brand-500/15 text-brand-300':'bg-cyan-500/15 text-cyan-400'}">${u.role}</span></td>
      <td class="px-5 py-3"><span class="badge ${u.status==='active'?'bg-green-500/15 text-green-400':'bg-red-500/15 text-red-400'}">${u.status}</span></td>
      <td class="px-5 py-3"><span class="badge ${u.subscription==='Premium'?'bg-amber-500/15 text-amber-400':'bg-surface-200/5 text-surface-200/40'}">${u.subscription==='Premium'?'👑 Premium':'Free'}</span></td>
      <td class="px-5 py-3 text-xs text-surface-200/40">${u.joined}</td>
      <td class="px-5 py-3 text-xs text-surface-200/60">${u.listened.toLocaleString()}</td>
      <td class="px-5 py-3 text-right">
        <div class="flex items-center justify-end gap-1">
          <button onclick="openUserRoleModal(${u.id})" class="p-1.5 rounded-lg hover:bg-white/10 transition" title="Change role"><i data-lucide="shield" class="w-3.5 h-3.5 text-surface-200/50"></i></button>
          <button onclick="toggleUserStatus(${u.id})" class="p-1.5 rounded-lg hover:bg-white/10 transition" title="${u.status==='active'?'Ban user':'Activate user'}"><i data-lucide="${u.status==='active'?'user-x':'user-check'}" class="w-3.5 h-3.5 ${u.status==='active'?'text-red-400/60':'text-green-400/60'}"></i></button>
          <button onclick="toggleUserSub(${u.id})" class="p-1.5 rounded-lg hover:bg-white/10 transition" title="Toggle subscription"><i data-lucide="crown" class="w-3.5 h-3.5 text-amber-400/60"></i></button>
          <button onclick="openUserHistoryModal(${u.id})" class="p-1.5 rounded-lg hover:bg-white/10 transition" title="View history"><i data-lucide="history" class="w-3.5 h-3.5 text-surface-200/50"></i></button>
        </div>
      </td>
    </tr>
  `).join("");
}

function filterUsers() {
  const search = document.getElementById("userSearch").value.toLowerCase();
  const role = document.getElementById("userRoleFilter").value;
  const status = document.getElementById("userStatusFilter").value;
  const sub = document.getElementById("userSubFilter").value;
  const filtered = DATA.users.filter(u => {
    const matchSearch = !search || u.name.toLowerCase().includes(search) || u.email.toLowerCase().includes(search);
    const matchRole = !role || u.role === role;
    const matchStatus = !status || u.status === status;
    const matchSub = !sub || u.subscription === sub;
    return matchSearch && matchRole && matchStatus && matchSub;
  });
  document.getElementById("usersTableBody").innerHTML = renderUserRows(filtered);
  lucide.createIcons();
}

function openUserRoleModal(id) {
  const u = DATA.users.find(u=>u.id===id);
  if(!u) return;
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-bold">Change Role — ${u.name}</h2>
        <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="handleRoleChange(event, ${u.id})" class="space-y-3">
        ${['Admin','Artist','Listener'].map(r => `
          <label class="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/10 cursor-pointer has-[:checked]:border-brand-500/50 has-[:checked]:bg-brand-500/10 transition">
            <input type="radio" name="newRole" value="${r}" ${u.role===r?'checked':''} class="accent-brand-500" />
            <span class="text-sm">${r}</span>
          </label>
        `).join("")}
        <div class="flex gap-3 pt-3">
          <button type="submit" class="flex-1 bg-gradient-to-r from-brand-600 to-pink-600 text-white text-sm font-semibold py-2.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all">Update Role</button>
          <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl border border-white/10 text-sm font-medium hover:bg-white/5 transition">Cancel</button>
        </div>
      </form>
    </div>
  `);
}

function handleRoleChange(e, id) {
  e.preventDefault();
  const form = e.target;
  const newRole = form.newRole.value;
  const u = DATA.users.find(u=>u.id===id);
  if(u) u.role = newRole;
  closeModal();
  navigate("users");
  showToast(`Role updated to ${newRole}`);
}

function toggleUserStatus(id) {
  const u = DATA.users.find(u=>u.id===id);
  if(u) {
    u.status = u.status === "active" ? "banned" : "active";
    navigate("users");
    showToast(u.status === "active" ? "User activated" : "User banned", u.status === "active" ? "success" : "error");
  }
}

function toggleUserSub(id) {
  const u = DATA.users.find(u=>u.id===id);
  if(u) {
    u.subscription = u.subscription === "Premium" ? "Free" : "Premium";
    navigate("users");
    showToast(`Subscription changed to ${u.subscription}`, "info");
  }
}

function openUserHistoryModal(id) {
  const u = DATA.users.find(u=>u.id===id);
  if(!u) return;
  // Generate mock listening history
  const shuffled = [...DATA.tracks].sort(() => Math.random() - 0.5).slice(0, 6);
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-lg font-bold">Listening History</h2>
          <p class="text-xs text-surface-200/40">${u.name} — ${u.listened.toLocaleString()} tracks played</p>
        </div>
        <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 transition"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div class="space-y-2">
        ${shuffled.map((t, i) => `
          <div class="flex items-center gap-3 p-2 rounded-xl hover:bg-white/3 transition">
            <span class="text-xs text-surface-200/30 w-5 text-right">${i+1}</span>
            <img src="${t.cover}" class="w-9 h-9 rounded-lg object-cover" />
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium truncate">${t.title}</p>
              <p class="text-xs text-surface-200/40 truncate">${t.artist}</p>
            </div>
            <span class="text-xs text-surface-200/30">${["2h ago","5h ago","Yesterday","2 days ago","3 days ago","Last week"][i]}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `);
}
// ── Jam real-time ───────────────────
function updateClock() {
  document.getElementById('jam').textContent = new Date().toLocaleTimeString('id-ID');
}
setInterval(updateClock, 1000);
updateClock();

// ── Helper ──────────────────────────
const escapeHtml = s =>
  s.replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

// ── Counter klik (tersimpan di DB) ──
async function loadCounter() {
  try {
    const r = await fetch('/api/clicks');
    const { total } = await r.json();
    document.getElementById('counter').textContent = total;
  } catch { /* ignore */ }
}

document.getElementById('tombol').addEventListener('click', async () => {
  const pesan = document.getElementById('pesan');
  try {
    const r = await fetch('/api/clicks', { method: 'POST' });
    const { total } = await r.json();
    document.getElementById('counter').textContent = total;
    pesan.textContent = 'Tombol berhasil diklik! ✅ (tersimpan di DB)';
  } catch (e) {
    pesan.textContent = 'Gagal klik: ' + e.message;
  }
});

// ── Buku tamu ───────────────────────
async function loadMessages() {
  const list = document.getElementById('list-pesan');
  try {
    const r = await fetch('/api/messages');
    const data = await r.json();
    if (!data.length) {
      list.innerHTML = '<p class="loading">Belum ada pesan.</p>';
      return;
    }
    list.innerHTML = data.map(m => `
      <div class="item-pesan">
        <div class="meta">
          <strong>${escapeHtml(m.nama)}</strong>
          <small>${new Date(m.created_at).toLocaleString('id-ID')}</small>
        </div>
        <p>${escapeHtml(m.pesan)}</p>
      </div>
    `).join('');
  } catch {
    list.innerHTML = '<p class="loading">Gagal memuat pesan.</p>';
  }
}

document.getElementById('form-tamu').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nama = document.getElementById('nama').value.trim();
  const pesan = document.getElementById('isi-pesan').value.trim();
  if (!nama || !pesan) return;

  try {
    const r = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, pesan })
    });
    if (!r.ok) throw new Error((await r.json()).error);
    e.target.reset();
    loadMessages();
  } catch (err) {
    alert('Gagal kirim: ' + err.message);
  }
});

// ── Init ────────────────────────────
loadCounter();
loadMessages();
(() => {
  const $ = (s) => document.querySelector(s);
  const grid = $("#grid"), cats = $("#cats"), search = $("#search"), empty = $("#empty");
  const nextBtn = $("#next"), countEl = $("#count"), countLabel = $("#countLabel"), bar = $("#bar");
  const sheet = $("#sheet"), picked = $("#picked"), toast = $("#toast");

  const selected = new Set();
  let activeCat = "الكل";
  const ar = (n) => n.toLocaleString("ar-SA");

  $("#storeName").textContent = SETTINGS.storeName;
  document.title = `اختر تطبيقاتك · ${SETTINGS.storeName}`;

  // Muted colors for the letter fallback when an icon image is missing
  const tones = ["#3F6B5A", "#6B5A3F", "#4A5A78", "#7A4B4B", "#5B5B5B", "#6A5A80", "#3E6E74", "#80653A"];
  const toneFor = (s) => tones[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % tones.length];

  function iconHTML(app) {
    const letter = app.name.trim().charAt(0);
    return `<span class="icon" style="background:${toneFor(app.id)}">
      <span class="mono">${letter}</span>
      ${app.image ? `<img src="${app.image}" alt="" loading="lazy" onerror="this.remove()">` : ""}
    </span>`;
  }

  function label(n) {
    if (n === 0) return "ما اخترت شي للحين";
    if (n === 1) return "تطبيق واحد مختار";
    if (n === 2) return "تطبيقين مختارة";
    if (n <= 10) return "تطبيقات مختارة";
    return "تطبيق مختار";
  }

  function renderCats() {
    const all = ["الكل", ...CATEGORIES];
    cats.innerHTML = all.map((c) => {
      const n = c === "الكل" ? APPS.length : APPS.filter((a) => a.category === c).length;
      return `<button type="button" data-cat="${c}" aria-pressed="${c === activeCat}">${c}<span>${ar(n)}</span></button>`;
    }).join("");
  }

  function renderGrid() {
    const q = search.value.trim().toLowerCase();
    const list = APPS.filter((a) =>
      (activeCat === "الكل" || a.category === activeCat) &&
      (!q || a.name.toLowerCase().includes(q) || a.id.includes(q))
    );
    grid.innerHTML = list.map((a) => `
      <li><button type="button" class="tile" data-id="${a.id}" aria-pressed="${selected.has(a.id)}">
        <span class="check"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>
        ${iconHTML(a)}
        <span class="name">${a.name}</span>
        ${a.note ? `<span class="note">${a.note}</span>` : ""}
      </button></li>`).join("");
    empty.hidden = list.length > 0;
  }

  function updateBar() {
    const n = selected.size;
    countEl.textContent = ar(n);
    countEl.hidden = n === 0;
    countLabel.textContent = label(n);
    nextBtn.disabled = n === 0;
    bar.dataset.count = n;
  }

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast.t);
    showToast.t = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function toggle(id) {
    if (selected.has(id)) selected.delete(id);
    else {
      if (SETTINGS.maxSelection && selected.size >= SETTINGS.maxSelection) {
        showToast(`تقدر تختار ${ar(SETTINGS.maxSelection)} تطبيقات بالكثير`);
        return;
      }
      selected.add(id);
    }
    const tile = grid.querySelector(`[data-id="${id}"]`);
    if (tile) tile.setAttribute("aria-pressed", selected.has(id));
    updateBar();
  }

  function renderPicked() {
    const list = APPS.filter((a) => selected.has(a.id));
    picked.innerHTML = list.map((a) => `
      <li>${iconHTML(a)}<span class="pname">${a.name}</span>
      <button type="button" data-remove="${a.id}">إزالة</button></li>`).join("");
  }

  function buildMessage() {
    const name = $("#custName").value.trim();
    const note = $("#custNote").value.trim();
    const list = APPS.filter((a) => selected.has(a.id));
    let msg = `السلام عليكم، هذي التطبيقات اللي أبيها:\n\n`;
    msg += list.map((a, i) => `${i + 1}. ${a.name}`).join("\n");
    msg += `\n\nالاسم: ${name || "-"}`;
    if (note) msg += `\nملاحظة: ${note}`;
    return msg;
  }

  // Events
  cats.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cat]");
    if (!b) return;
    activeCat = b.dataset.cat;
    renderCats(); renderGrid();
  });
  search.addEventListener("input", renderGrid);
  grid.addEventListener("click", (e) => {
    const t = e.target.closest(".tile");
    if (t) toggle(t.dataset.id);
  });

  nextBtn.addEventListener("click", () => { renderPicked(); sheet.showModal(); });
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });

  picked.addEventListener("click", (e) => {
    const b = e.target.closest("[data-remove]");
    if (!b) return;
    toggle(b.dataset.remove);
    renderPicked();
    if (selected.size === 0) sheet.close();
  });

  $("#send").addEventListener("click", (e) => {
    const nameInput = $("#custName");
    if (!nameInput.value.trim()) { e.preventDefault(); nameInput.focus(); showToast("اكتب اسمك عشان نعرف الطلب لمين"); return; }
    e.preventDefault();
    const url = `https://wa.me/${SETTINGS.whatsappNumber}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, "_blank");
  });

  $("#copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(buildMessage()); showToast("انتسخت القائمة"); }
    catch { showToast("ما قدرنا ننسخ، جرب مرة ثانية"); }
  });

  renderCats(); renderGrid(); updateBar();
})();

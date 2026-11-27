(() => {
  const grid = document.getElementById("grid");
  const bar = document.getElementById("bar");
  const count = document.getElementById("count");
  const selected = new Set();
  const ar = (n) => n.toLocaleString("ar-SA");

  document.getElementById("storeName").textContent = SETTINGS.storeName;

  grid.innerHTML = APPS.map((a) => `
    <li><button type="button" class="app" data-id="${a.id}" aria-pressed="false">
      <span class="thumb">
        <img src="${a.image}" alt="" loading="lazy">
        <span class="tick"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>
      </span>
      <span class="name" dir="auto">${a.name}</span>
    </button></li>`).join("");

  grid.addEventListener("click", (e) => {
    const b = e.target.closest(".app");
    if (!b) return;
    const id = b.dataset.id;
    selected.has(id) ? selected.delete(id) : selected.add(id);
    b.setAttribute("aria-pressed", selected.has(id));
    const n = selected.size;
    bar.classList.toggle("show", n > 0);
    if (n) count.innerHTML = n === 1 ? "<b>تطبيق واحد</b>" : n === 2 ? "<b>تطبيقين</b>" : `<b>${ar(n)}</b> تطبيقات`;
  });

  document.getElementById("send").addEventListener("click", () => {
    const list = APPS.filter((a) => selected.has(a.id)).map((a, i) => `${i + 1}. ${a.name}`).join("\n");
    const msg = `السلام عليكم، أبي هالتطبيقات:\n\n${list}`;
    window.open(`https://wa.me/${SETTINGS.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
  });
})();

// endemic-detail.js — สร้างหน้ารายละเอียดพืชหายาก & ถิ่นเดียวจาก endemic-data.js
// เปิดหน้านี้ด้วย endemic-detail.html?id=nepenthes  (id ดูได้ใน endemic-data.js)

(function () {
  const host = document.getElementById("plant-detail");
  const missing = document.getElementById("plant-missing");
  const pager = document.getElementById("plant-pager");
  const plants = window.ENDEMICS || [];
  const id = new URLSearchParams(location.search).get("id");
  const index = plants.findIndex((h) => h.id === id);

  if (index < 0) {
    missing.hidden = false;
    return;
  }
  const plant = plants[index];
  document.title = plant.th + " / " + plant.en + " - Little Roots";

  const pair = (p) => p.th + " (" + p.en + ")";
  const listItems = (arr) =>
    arr.map((p) => `<li><span class="th">${p.th}</span><span class="en">${p.en}</span></li>`).join("");
  const sciLine = plant.sci + (plant.author ? " " + plant.author : "");

  // sprite คนนำทาง (ตัวเดียวกับในหน้ารายการ)
  const npc = `
    <svg class="detail-npc" fill="none" viewBox="0 0 32 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect fill="#2b1d0c" height="8" width="16" x="8" y="2" /><rect fill="#2b1d0c" height="8" width="4" x="6" y="6" />
      <rect fill="#2b1d0c" height="8" width="4" x="22" y="6" /><rect fill="#ffd5b5" height="12" width="16" x="8" y="8" />
      <rect fill="#1b1b1b" height="4" width="2" x="10" y="12" /><rect fill="#1b1b1b" height="4" width="2" x="18" y="12" />
      <rect fill="#d95763" height="2" width="4" x="13" y="16" /><rect fill="#387b3e" height="12" width="20" x="6" y="20" />
      <rect fill="#ffccaa" height="4" width="8" x="12" y="20" /><rect fill="#ffd5b5" height="6" width="4" x="24" y="16" />
      <rect fill="#ffd5b5" height="6" width="4" x="2" y="22" /><rect fill="#2b4263" height="8" width="6" x="8" y="32" />
      <rect fill="#2b4263" height="8" width="6" x="18" y="32" />
    </svg>`;

  host.innerHTML = `
    <section class="detail-left">
      <figure class="photo-card">
        <span class="photo-label"><b>รูปภาพจริง</b> / Real Photo</span>
        <img class="photo-main" src="img/endemic/${plant.photo}" alt="${plant.th} (${plant.en})">
        <div class="art-chip">
          <span class="art-label"><b>ภาพ 8-bit</b><br>8-bit Art</span>
          <div class="art-box">
            <img src="img/endemic/8bit/${plant.photo.replace(/\.[^/.]+$/, '')}_8bit.png" alt="${plant.th} 8-bit">
          </div>
        </div>
      </figure>
      <h1 class="herb-title">${plant.th} <span class="slash">/</span> <span class="title-en">${plant.en}</span></h1>
      <p class="herb-sci"><i>${plant.sci}</i> ${plant.author}</p>
      <p class="herb-family">Family: ${plant.family}</p>
      <div class="herb-attrs">
        <span class="attr-label">Common attributes:</span>
        ${plant.tags.map((t) => `<span class="mini-tag ${t.cls} attr-pill">${t.th}</span>`).join("\n        ")}
      </div>
    </section>

    <section class="detail-right">
      ${npc}
      <div class="parchment">
        <div class="detail-tabs" role="tablist">
          <button class="detail-tab active" data-tab="props" role="tab" type="button"><b>จุดเด่น &amp; ความน่ารู้</b><span>Features &amp; Facts</span></button>
          <button class="detail-tab" data-tab="usage" role="tab" type="button"><b>ถิ่นที่อยู่ &amp; การอนุรักษ์</b><span>Habitat &amp; Conservation</span></button>
          <button class="detail-tab" data-tab="caution" role="tab" type="button"><b>ข้อควรระวัง</b><span>Cautions</span></button>
        </div>
        <div class="tab-panels">
          <div class="tab-panel" data-panel="props" role="tabpanel">
            <ul class="bullet-list">${listItems(plant.props)}</ul>
          </div>
          <div class="tab-panel" data-panel="usage" role="tabpanel" hidden>
            <h2 class="panel-heading"><b>ถิ่นที่อยู่ &amp; การอนุรักษ์</b> / Habitat &amp; Conservation</h2>
            <ul class="bullet-list">${listItems(plant.usage)}</ul>
            <h2 class="panel-heading"><b>ข้อมูลพืช</b> / Plant Data</h2>
            <dl class="data-grid">
              <dt>ประเภท / Type</dt><dd>${pair(plant.group)}</dd>
              <dt>ลักษณะเด่น / Highlight</dt><dd>${pair(plant.highlight)}</dd>
              <dt>ถิ่นที่พบ / Habitat</dt><dd>${pair(plant.habitat)}</dd>
              <dt>สถานะ / Status</dt><dd>${pair(plant.status)}</dd>
            </dl>
          </div>
          <div class="tab-panel" data-panel="caution" role="tabpanel" hidden>
            <h2 class="panel-heading"><span class="warn-icon">⚠</span> <b>ข้อควรระวัง</b> / Cautions</h2>
            <ul class="bullet-list">${listItems(plant.cautions)}</ul>
            <p class="doctor-note">พืชหายากและพืชถิ่นเดียวห้ามเก็บหรือขุดจากป่า ถ้าอยากปลูกให้ซื้อต้นที่เพาะเลี้ยงอย่างถูกกฎหมายเท่านั้น<br>
              <span class="en">Rare and endemic plants must not be picked or dug up from the wild. If you want to grow one, buy only legally propagated plants.</span></p>
          </div>
        </div>
      </div>
    </section>`;

  // ---------- ยังไม่มีไฟล์รูป: โชว์ emoji แทน (กล่องรูปจริงและกล่อง 8-bit ยังอยู่ตำแหน่งเดิม) ----------
  const mainImg = host.querySelector(".photo-main");
  const artImg = host.querySelector(".art-box img");
  function photoMissing() {
    const box = document.createElement("div");
    box.className = "photo-main photo-fallback";
    box.textContent = plant.emoji;
    mainImg.replaceWith(box);
  }
  function artMissing() {
    const ph = document.createElement("span");
    ph.className = "art-placeholder";
    ph.textContent = plant.emoji;
    artImg.replaceWith(ph);
  }
  if (mainImg.complete && mainImg.naturalWidth === 0) photoMissing();
  else mainImg.addEventListener("error", photoMissing);
  if (artImg.complete && artImg.naturalWidth === 0) artMissing();
  else artImg.addEventListener("error", artMissing);

  // ---------- สลับแท็บ ----------
  const tabs = Array.from(host.querySelectorAll(".detail-tab"));
  const panels = Array.from(host.querySelectorAll(".tab-panel"));
  function showTab(name) {
    tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
    panels.forEach((p) => (p.hidden = p.dataset.panel !== name));
  }
  tabs.forEach((t) => t.addEventListener("click", () => showTab(t.dataset.tab)));

  // ---------- ปุ่มพืชก่อนหน้า / ถัดไป ----------
  const prev = plants[(index + plants.length - 1) % plants.length];
  const next = plants[(index + 1) % plants.length];
  pager.innerHTML = `
    <a class="pager-link" href="endemic-detail.html?id=${prev.id}">← ${prev.th}</a>
    <a class="pager-link" href="endemic-detail.html?id=${next.id}">${next.th} →</a>`;
  pager.hidden = false;
})();

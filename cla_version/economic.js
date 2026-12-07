// economic.js — หน้ารายการพืชเศรษฐกิจ (economic.html)
// รูปจริงอยู่ใน img/economic/ ถ้าไฟล์ไหนหาไม่เจอ ให้ซ่อนรูปที่เสีย แล้วโชว์ภาพพิกเซลเดิม (SVG) ที่อยู่ด้านหลังแทน
(function () {
  document.querySelectorAll(".plant-thumb-box img").forEach((img) => {
    const hide = () => img.remove();
    if (img.complete && img.naturalWidth === 0) hide();
    else img.addEventListener("error", hide);
  });
})();

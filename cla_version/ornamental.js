// ornamental.js — หน้ารายการไม้ประดับ (ornamental.html)
// รูปจริงอยู่ใน img/ornamental/ ถ้ายังไม่มีไฟล์รูป ให้ซ่อนรูปที่เสีย แล้วโชว์ emoji ที่อยู่ด้านหลังแทน
(function () {
  document.querySelectorAll(".plant-thumb-box img").forEach((img) => {
    const hide = () => img.remove();
    if (img.complete && img.naturalWidth === 0) hide();
    else img.addEventListener("error", hide);
  });
})();

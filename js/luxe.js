(() => {
  // ปุ่มก่อนหน้า/ถัดไปในหน้าต่างผลงาน (ใช้ปุ่มลูกศรบนคีย์บอร์ดได้)
  const dlg = document.getElementById("view"), bar = document.createElement("div");
  let current;
  bar.className = "nav";
  const go = d => {
    const list = [...document.querySelectorAll(".work:not([hidden])")];
    list[(list.indexOf(current) + d + list.length) % list.length].click();
  };
  for (const [text, d, label] of [["Back", -1, "ก่อนหน้า"], ["Next", 1, "ถัดไป"]]) {
    const b = document.createElement("button");
    b.className = "ib"; b.textContent = text; b.setAttribute("aria-label", label); b.onclick = () => go(d); bar.append(b);
  }
  dlg.prepend(bar);
  document.getElementById("grid").addEventListener("click", e => current = e.target.closest(".work") || current);
  dlg.addEventListener("keydown", e => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); });

  // หยุดวิดีโอเด่นเมื่อเลื่อนพ้นจอ
  const v = document.querySelector("#feature video");
  if (window.IntersectionObserver) new IntersectionObserver(a => a[0].isIntersecting ? v.play().catch(() => {}) : v.pause()).observe(v);

  // ส่วนต่าง ๆ ค่อย ๆ เผยตอนเลื่อนถึง
  if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.remove("reveal"); io.unobserve(x.target); } }));
  document.querySelectorAll(".band").forEach(el => { el.classList.add("reveal"); io.observe(el); });
})();

(() => {
  // ตัวการ์ตูน: ค่อย ๆ ปรากฏ พูด แล้วจางหาย
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const style = document.createElement("style");
  style.textContent = `
  #buddy{position:fixed;bottom:0;width:180px;z-index:4;border:0;background:none;padding:0;cursor:pointer;opacity:0;visibility:hidden;filter:blur(8px);transition:opacity 1.2s,filter 1.2s,visibility 1.2s}
  #buddy.up{opacity:1;visibility:visible;filter:none}
  #buddy img{display:block;width:100%}
  #buddy span{position:absolute;bottom:100%;left:50%;translate:-50% 0;white-space:nowrap;padding:6px 12px;border-radius:14px;background:#e8f4ff;color:#07101a;font-size:13px;font-weight:600}
  @media (max-width:760px){#buddy{width:120px}}`;
  document.head.append(style);
  const b = document.createElement("button");
  b.id = "buddy"; b.setAttribute("aria-label", "ตัวการ์ตูน แตะเพื่อให้หายไป");
  b.innerHTML = `<span></span><img src="works/mascot.png" alt="">`;
  document.body.append(b);
  const words = ["SYDNEY VFX", "RENDERING…", "เช็กผลงานยัง", "STAY SHARP"];
  let timer, n = 0;
  const hide = () => { b.classList.remove("up"); clearTimeout(timer); timer = setTimeout(show, 12000); };
  function show(){
    // ไม่โผล่ตอนเปิดหน้าต่างผลงาน หน้าเริ่มต้น หรือสลับแท็บอยู่
    const gate = document.querySelector("#enter:not([hidden])");
    if (document.hidden || gate || document.querySelector("dialog[open]")) return void (timer = setTimeout(show, 3000));
    b.style.left = n % 2 ? "auto" : "16px"; b.style.right = n % 2 ? "16px" : "auto";
    // ยกให้อยู่เหนือเครื่องเล่นเพลง
    const p = document.querySelector("#player:not([hidden])");
    b.style.bottom = p && innerWidth < 760 ? innerHeight - p.getBoundingClientRect().top + "px" : "0";
    b.querySelector("span").textContent = words[n++ % words.length];
    b.classList.add("up");
    timer = setTimeout(hide, 4200);
  }
  b.onclick = () => { dispatchEvent(new CustomEvent("burst", {detail: [b.offsetLeft + b.offsetWidth / 2, b.offsetTop + b.offsetHeight / 2]})); hide(); };
  timer = setTimeout(show, 3000);
})();

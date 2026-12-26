(function(){
  const tips = ["Empty standing water at least once a week.","Dengue mosquitoes bite mostly during the day.","Keep water containers tightly closed.","Fever with body pain or rash? See a doctor early."];
  const box = document.createElement("div"); box.id = "dengueTip";
  let i = 0; const show = () => box.textContent = "Dengue tip: " + tips[i++ % tips.length];
  show(); setInterval(show, 8000);
  (document.querySelector(".main") || document.querySelector("main") || document.body).appendChild(box);
  const link = document.createElement("link"); link.rel = "icon"; link.href = "dengue-icon.svg"; document.head.appendChild(link);
  document.addEventListener("pointermove", e => {
    const c = e.target.closest(".glass,.card,.sbox,.note,.stat,.al");
    if(!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px");
    c.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = document.createElement("canvas"); cv.id = "fx"; document.body.appendChild(cv);
  const g = cv.getContext("2d");
  let w, h;
  const size = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
  size(); addEventListener("resize", size);
  const dots = Array.from({length:40}, () => ({x:Math.random()*w, y:Math.random()*h, vx:(Math.random()-.5)*.5, vy:(Math.random()-.5)*.5, r:Math.random()*2+.6}));
  function draw(t){
    g.clearRect(0,0,w,h);
    const cx = w - 60, cy = h - 60, a = t/1400;
    g.strokeStyle = "rgba(74,222,128,.16)";
    for(let k = 1; k <= 4; k++){ g.beginPath(); g.arc(cx, cy, k*85, 0, 7); g.stroke(); }
    for(let k = 0; k < 24; k++){ g.strokeStyle = "rgba(163,230,53," + (.3*(1-k/24)) + ")"; g.beginPath(); g.moveTo(cx,cy); g.lineTo(cx + Math.cos(a-k*.035)*340, cy + Math.sin(a-k*.035)*340); g.stroke(); }
    g.fillStyle = "#86efac"; g.shadowColor = "#4ade80"; g.shadowBlur = 12;
    dots.forEach(d => { d.x = (d.x + d.vx + w) % w; d.y = (d.y + d.vy + h) % h; g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill(); });
    g.shadowBlur = 0;
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
(function pageTitle(){
  const side = document.querySelector("#side, .sidebar"), h1 = document.querySelector("h1");
  if(!side || !h1 || document.querySelector(".page-title")) return;
  let shop = null, last = "";
  if(side.id === "side"){
    shop = document.createElement("div");
    shop.dataset.keep = "1";
    shop.style.cssText = "font-size:14px;font-weight:700;color:#86efac;margin-bottom:2px";
    h1.before(shop);
  }
  function update(){
    const b = side.querySelector("button.active, button.on");
    if(!b) return;
    if(shop && h1.textContent !== last && shop.textContent !== h1.textContent) shop.textContent = h1.textContent;
    last = b.textContent.trim();
    if(h1.textContent !== last) h1.textContent = last;
  }
  const watch = { childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:["class"] };
  new MutationObserver(update).observe(side, watch);
  new MutationObserver(update).observe(h1, watch);
  update();
})();
(function aedesTag(){
  const h1 = document.querySelector("h1");
  if(!document.getElementById("aware") || !h1) return;
  const p = document.createElement("p");
  p.textContent = "See the outbreak before it bites.";
  p.style.cssText = "font-size:20px;font-weight:700;color:#a3e635;margin:6px 0";
  h1.after(p);
})();
(function aedesNav(){
  const side = document.querySelector("#side, .sidebar");
  if(!side) return;
  const svg = (p, s) => '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;pointer-events:none">'+p+'</svg>';
  const grid = '<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>';
  const map = '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>';
  const globe = '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>';
  const bell = '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21h4"/>';
  const edit = '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>';
  const chart = '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>';
  const user = '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>';
  const file = '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>';
  const byKey = { secOverview:grid, secMap:map, secAll:globe, secAlerts:bell, "0":edit, "1":chart, "3":user, "4":file };
  const shield = '<path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>';
  function decorate(){
    let brand = side.querySelector(".brand");
    if(!brand){ brand = document.createElement("div"); brand.className = "brand"; brand.textContent = "AedesEye"; side.prepend(brand); }
    if(!brand.querySelector("svg")) brand.insertAdjacentHTML("afterbegin", svg(shield, 28));
    side.querySelectorAll("button").forEach(b => {
      const p = byKey[b.dataset.go || b.dataset.v];
      if(!p || b.querySelector("svg,i")) return;
      b.classList.add("aicon");
      b.insertAdjacentHTML("afterbegin", svg(p, 20));
    });
  }
  new MutationObserver(decorate).observe(side, {childList:true, subtree:true});
  decorate();
})();
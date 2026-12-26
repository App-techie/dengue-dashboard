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
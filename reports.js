(function(){
  const isOp = !!document.getElementById("alertsSection");
  const side = document.querySelector(".sidebar");
  const first = document.querySelector(isOp ? ".section" : ".sec");
  if(!side || !first) return;
  const cls = isOp ? "section" : "sec";

  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "nav"; btn.dataset.go = "reportSection";
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" style="pointer-events:none"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg><span>Reports</span>';
  const after = side.querySelector('[data-go="' + (isOp ? "alertsSection" : "secAlerts") + '"]');
  if(after) after.after(btn); else side.appendChild(btn);

  const sec = document.createElement("section");
  sec.id = "reportSection"; sec.className = cls;
  sec.innerHTML = '<style>#reportSection .glass{padding:20px;margin-bottom:16px;overflow-x:auto}#reportSection table{width:100%;border-collapse:collapse;font-size:15px}#reportSection th,#reportSection td{padding:10px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}#reportSection th:first-child,#reportSection td:first-child{text-align:left}#reportSection .bar{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}#reportSection .bar button{width:auto;margin:0;padding:9px 16px}#reportSection label{margin:0;font-size:13px}#reportSection label input,#reportSection label select{display:block;width:auto;margin-top:4px}#reportSection select,#reportSection input{max-width:320px;padding:10px 14px;color:var(--text);background:#0b2615;border:1px solid var(--line);border-radius:10px;font:inherit}</style>'
    + '<div class="glass"><h3>Compare with the previous period</h3><div class="bar">'
    + '<button type="button" class="btn" data-days="7">Week</button><button type="button" class="btn ghost" data-days="30">Month</button><button type="button" class="btn ghost" data-days="365">Year</button></div>'
    + (isOp ? '<input type="search" id="repSearch" placeholder="Search ward" aria-label="Search ward">' : '')
    + '<div id="repCompare"></div></div>'
    + '<div class="glass"><h3>Report</h3><div class="bar"><label>From<input type="date" id="repFrom"></label><label>To<input type="date" id="repTo"></label>'
    + (isOp ? '<label>Ward<select id="repWard"><option value="">All wards</option></select></label>' : '')
    + '<label>Show<select id="repShow"><option value="all">All days</option><option value="data">Only days with data</option></select></label></div><div class="bar"><button type="button" class="btn" id="repDownload">Download Excel</button></div><div id="repWeek"></div></div>'
    + '<p class="muted" id="repNote"></p>';
  first.parentNode.appendChild(sec);

  let span = 7, sales = [], buzz = {}, note = "", ready = false;
  const $ = id => document.getElementById(id);
  const key = d => d.toLocaleDateString("en-CA");
  const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return key(d); };
  const area = n => String(String(n || "").split("-")[1] || "").trim().toLowerCase();
  const safe = t => String(t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  function myWards(){
    if(!isOp) return (typeof ward !== "undefined" && ward) ? [ward] : [];
    const q = ($("repSearch").value || "").trim().toLowerCase();
    return wards.filter(w => w.name.toLowerCase().includes(q));
  }
  function daySales(w, day){
    const r = sales.filter(x => x.day === day && area(w.name) && String(x.ward || "").toLowerCase().includes(area(w.name)));
    return r.length ? r.reduce((s,x) => s + Number(x.units), 0) : null;
  }
  const dayBuzz = (w, day) => (w.isLive && buzz[day]) ? buzz[day].sum / buzz[day].n : null;

  function period(w, from, fn){
    const v = [];
    for(let i = from; i < from + span; i++){ const x = fn(w, ago(i)); if(x !== null) v.push(x); }
    if(!v.length) return { value:null, days:0 };
    const total = v.reduce((a,b) => a + b, 0);
    return { value: fn === dayBuzz ? total / v.length : total, days: v.length };
  }
  const show = p => p.value === null ? "No data" : Math.round(p.value) + ' <small class="muted">(' + p.days + 'd)</small>';
  function change(now, before){
    if(now.value === null || !before.value) return "--";
    const c = Math.round((now.value - before.value) / before.value * 100);
    return '<span style="color:' + (c > 0 ? "#f87171" : "#4ade80") + '">' + (c > 0 ? "+" : "") + c + '%</span>';
  }

  function weekRows(){
    const rows = [], from = $("repFrom").value, to = $("repTo").value, only = isOp ? $("repWard").value : "";
    if(!from || !to || from > to) return rows;
    myWards().filter(w => !only || w.name === only).forEach(w => {
      const d = new Date(from + "T12:00:00");
      for(let i = 0; i < 731 && key(d) <= to; i++, d.setDate(d.getDate() + 1)){
        const day = key(d), b = dayBuzz(w, day), v = daySales(w, day);
        if($("repShow").value === "data" && b === null && v === null) continue;
        rows.push([day, w.name, v === null ? "" : v, b === null ? "" : Math.round(b)]);
      }
    });
    return rows;
  }

  function draw(){
    if(!ready) return;
    const list = myWards();
    if(!list.length){ $("repCompare").innerHTML = $("repWeek").innerHTML = '<p class="muted">No ward found.</p>'; return; }
    const name = span === 7 ? "week" : span === 30 ? "30 days" : "year";
    $("repCompare").innerHTML = '<table><tr><th>Ward</th><th>Sales, this ' + name + '</th><th>Previous</th><th>Change</th><th>Avg buzz, this ' + name + '</th><th>Previous</th><th>Change</th></tr>'
      + list.map(w => {
          const s = period(w, 0, daySales), sp = period(w, span, daySales), b = period(w, 0, dayBuzz), bp = period(w, span, dayBuzz);
          return '<tr><td>' + safe(w.name) + '</td><td>' + show(s) + '</td><td>' + show(sp) + '</td><td>' + change(s,sp) + '</td><td>' + show(b) + '</td><td>' + show(bp) + '</td><td>' + change(b,bp) + '</td></tr>';
        }).join("") + '</table>';
    $("repWeek").innerHTML = '<table><tr><th>Date</th><th>Ward</th><th>Medicine sales</th><th>Avg buzz</th></tr>'
      + weekRows().map(r => '<tr>' + r.map(c => '<td>' + safe(c === "" ? "--" : c) + '</td>').join("") + '</tr>').join("") + '</table>';
    if(!weekRows().length) $("repWeek").innerHTML = '<p class="muted">No rows for this filter. Check the From and To dates.</p>';
    $("repNote").textContent = "(d) = days that have data. Wards without a sensor show no buzz data. " + note;
  }

  async function loadSales(){
    let all = [];
    for(let from = 0; from < 10000; from += 1000){
      const { data, error } = await sb.rpc("ward_sales_history").order("day").order("ward").range(from, from + 999);
      if(error) throw error;
      all = all.concat(data || []);
      if(!data || data.length < 1000) break;
    }
    return all;
  }
  async function loadBuzz(){
    const out = {}; let end = "", complete = false;
    const oldest = ago(729);
    for(let page = 0; page < 30 && !complete; page++){
      const res = await fetch(THINGSPEAK_URL.replace("results=50", "results=8000") + end, { cache:"no-store" });
      if(!res.ok) throw new Error(res.status);
      const feeds = (await res.json()).feeds || [];
      feeds.forEach(f => {
        if(f.field1 === null || f.field1 === "" || isNaN(Number(f.field1))) return;
        const day = key(new Date(f.created_at));
        const o = out[day] || (out[day] = { sum:0, n:0 });
        o.sum += Number(f.field1); o.n++;
      });
      if(feeds.length < 8000 || key(new Date(feeds[0].created_at)) < oldest) complete = true;
      else end = "&end=" + encodeURIComponent(new Date(Date.parse(feeds[0].created_at) - 1000).toISOString().slice(0,19).replace("T"," "));
    }
    if(!complete) note += "Older buzz readings were not loaded.";
    return out;
  }
  async function load(){
    ready = false; note = "";
    $("repCompare").innerHTML = $("repWeek").innerHTML = '<p class="muted">Loading...</p>';
    try{ sales = await loadSales(); }catch(e){ sales = []; note += "Could not load medicine sales. "; }
    try{ buzz = await loadBuzz(); }catch(e){ buzz = {}; note += "Could not load buzz readings. "; }
    ready = true; draw();
  }

  btn.addEventListener("click", function(){
    document.querySelectorAll(".nav").forEach(x => { x.classList.remove("active"); x.removeAttribute("aria-current"); });
    document.querySelectorAll("." + cls).forEach(x => x.classList.remove("active"));
    btn.classList.add("active"); sec.classList.add("active");
    load();
  });
  sec.addEventListener("click", function(e){
    const p = e.target.closest("[data-days]");
    if(p){ span = Number(p.dataset.days); sec.querySelectorAll("[data-days]").forEach(x => x.classList.toggle("ghost", x !== p)); draw(); }
    if(e.target.closest("#repDownload") && ready) downloadExcel();
  });
  function loadExcel(){
    if(window.ExcelJS) return Promise.resolve();
    return new Promise((ok, fail) => {
      const t = document.createElement("script");
      t.src = "https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js";
      t.onload = ok; t.onerror = () => { t.remove(); fail(new Error("load")); };
      document.head.appendChild(t);
    });
  }
  async function downloadExcel(){
    const rows = weekRows(), from = $("repFrom").value, to = $("repTo").value;
    if(!rows.length) return;
    try{ await loadExcel(); }catch(e){ $("repNote").textContent = "Could not load the Excel library. Check the internet and try again."; return; }
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet("Report", { views:[{ state:"frozen", ySplit:4 }], pageSetup:{ orientation:"portrait", fitToPage:true, fitToWidth:1, fitToHeight:0, paperSize:9 } });
    ws.columns = [{ width:16 }, { width:30 }, { width:18 }, { width:18 }];
    const fill = c => ({ type:"pattern", pattern:"solid", fgColor:{ argb:c } });
    const line = { style:"thin", color:{ argb:"FFD1D5DB" } };
    ws.mergeCells("A1:D1"); ws.mergeCells("A2:D2");
    ws.getCell("A1").value = "AedesEye Dengue Report";
    ws.getCell("A1").font = { size:16, bold:true, color:{ argb:"FF14532D" } };
    ws.getRow(1).height = 26;
    const nice = t => new Date(t + "T12:00:00").toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" });
    ws.getCell("A2").value = "Period: " + nice(from) + " to " + nice(to) + "   |   Blank cell = no data";
    ws.getCell("A2").font = { italic:true, color:{ argb:"FF6B7280" } };
    const head = ws.getRow(4);
    head.values = ["Date", "Ward", "Medicine sales", "Average buzz"];
    head.height = 22;
    head.eachCell(c => { c.font = { bold:true, color:{ argb:"FFFFFFFF" } }; c.fill = fill("FF166534"); c.alignment = { horizontal:"center", vertical:"middle" }; });
    rows.forEach((r, i) => {
      const [y,m,d] = r[0].split("-").map(Number);
      const row = ws.addRow([new Date(Date.UTC(y, m-1, d)), r[1], r[2] === "" ? null : r[2], r[3] === "" ? null : r[3]]);
      row.height = 18;
      for(let c = 1; c <= 4; c++){
        const cell = row.getCell(c);
        cell.border = { bottom:line, left:line, right:line };
        cell.alignment = { horizontal: c === 2 ? "left" : "center", vertical:"middle" };
        if(i % 2) cell.fill = fill("FFF0FDF4");
      }
      row.getCell(1).numFmt = "dd-mmm-yyyy";
    });
    ws.autoFilter = "A4:D" + (4 + rows.length);
    const data = await wb.xlsx.writeBuffer();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([data], { type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
    a.download = "AedesEye-report-" + from + "-to-" + to + ".xlsx";
    document.body.appendChild(a); a.click(); a.remove();
  }
  $("repFrom").value = ago(6); $("repTo").value = ago(0);
  if(isOp) wards.forEach(w => $("repWard").add(new Option(w.name, w.name)));
  ["repFrom","repTo","repShow"].concat(isOp ? ["repWard"] : []).forEach(id => $(id).addEventListener("change", draw));
  if(isOp) $("repSearch").addEventListener("input", draw);
})();

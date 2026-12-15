/* =====================================================
   4. UI: form handling and rendering results
   ===================================================== */
const findPlace = text => {
  const q = text.trim().toLowerCase();
  return PLACES.find(p => p.name.toLowerCase() === q) ||
         (PLACES.filter(p => p.name.toLowerCase().includes(q)).length === 1 && q ? PLACES.find(p => p.name.toLowerCase().includes(q)) : null);
};

function search(){
  const err = m => { $("formErr").textContent = m; };
  err("");
  const from = findPlace($("from").value), to = findPlace($("to").value);
  const budget = +$("budget").value, priority = document.querySelector("input[name=prio]:checked").value;
  if (!from) return err("Pick a starting location from the suggestions list.");
  if (!to)   return err("Pick a destination from the suggestions list.");
  if (from === to) return err("Start and destination must be different.");
  if (!(budget > 0)) return err("Enter a budget greater than 0.");

  const {routes, road, noneAffordable} = generateRoutes(from, to, budget, priority);
  render(routes, from, to, road, budget, priority, noneAffordable);
}

function el(tag, cls, html){ const e = document.createElement(tag); if(cls) e.className = cls; if(html!==undefined) e.innerHTML = html; return e; }

function render(routes, from, to, road, budget, priority, noneAffordable){
  const box = $("results"); box.innerHTML = "";
  const sum = el("div","summary",
    `<div><b>${from.name}</b> → <b>${to.name}</b> · ~${road.toFixed(1)} km by road</div>
     <div>Budget ₹${budget} · Priority: <b>${priority==="money" ? "Save money" : "Save time"}</b></div>`);
  box.appendChild(sum);

  if (noneAffordable){
    box.appendChild(el("div","card route",
      "⚠️ No route fits within ₹"+budget+". Showing the cheapest options so you can see what’s closest — consider raising your budget."));
  }

  routes.forEach(r => {
    const card = el("div","card route" + (r.recommended ? " rec" : ""));
    const badges = el("div","badges");
    if (r.recommended) badges.appendChild(el("span","badge rec","★ BEST FOR YOU"));
    r.tags.forEach(t => badges.appendChild(el("span","badge", t.toUpperCase() + " ROUTE")));
    badges.appendChild(el("span","badge " + (r.withinBudget?"ok":"over"), r.withinBudget ? "Within budget" : "Over budget"));
    card.appendChild(badges);

    // Merge consecutive duplicate modes for the headline chain (e.g. walk, bus, walk → Walk → Bus → Walk)
    const chain = el("div","chain");
    r.legs.filter(l => l.mode!=="walk" || l.km >= .5).forEach((l,i,a) => {
      chain.appendChild(el("span",null, MODES[l.mode].icon + " " + MODES[l.mode].label));
      if (i < a.length-1) chain.appendChild(el("i",null,"→"));
    });
    card.appendChild(chain);

    // Proportional time bar
    const bar = el("div","bar");
    r.legs.forEach(l => { const s = el("div"); s.style.width = (l.minutes/ r.legs.reduce((a,b)=>a+b.minutes,0)*100)+"%"; s.style.background = MODES[l.mode].color; s.title = MODES[l.mode].label+" · "+Math.round(l.minutes)+" min"; bar.appendChild(s); });
    card.appendChild(bar);
    const used = [...new Set(r.legs.map(l=>l.mode))];
    card.appendChild(el("div","legend", used.map(m => `<em style="--c:${MODES[m].color}">${MODES[m].label}</em>`).join("")));

    card.appendChild(el("div","stats",
      `<div class="stat"><small>Estimated time</small><strong>${r.time} min</strong></div>
       <div class="stat"><small>Estimated cost</small><strong>₹${r.cost}</strong></div>
       <div class="stat"><small>Distance</small><strong>${r.km} km</strong></div>
       <div class="stat"><small>Transfers</small><strong>${r.transfers}</strong></div>`));

    const steps = r.legs.map(l => `<li>${MODES[l.mode].icon} ${MODES[l.mode].label} · ${l.km.toFixed(1)} km · ~${Math.round(l.minutes)} min${l.cost? " · ₹"+Math.round(l.cost) : ""}${MODES[l.mode].wait? " (incl. "+MODES[l.mode].wait+" min wait)":""}</li>`).join("");
    card.appendChild(el("details",null,`<summary>Step-by-step breakdown</summary><ol>${steps}</ol>`));
    box.appendChild(card);
  });
  box.scrollIntoView({behavior:"smooth", block:"start"});
}

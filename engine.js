/* =====================================================
   2. ROUTE ENGINE: generate, score and tag routes
   ===================================================== */
function haversine(a, b){                       // straight-line distance in km
  const R = 6371, rad = x => x * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat/2)**2 + Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLng/2)**2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Each template splits the trip into legs: [mode, share of road distance or fixed km]
function templates(d, hasMetro){
  const t = [
    {name:"Direct cab",             legs:[["cab", d]]},
    {name:"Direct rickshaw",        legs:[["auto", d]]},
    {name:"Direct bus",             legs:[["walk",.5],["bus", d],["walk",.4]]},
    {name:"Bus + rickshaw",         legs:[["walk",.4],["bus", d*.65],["walk",.5],["auto", d*.35]]},
    {name:"Bus + cab",              legs:[["walk",.4],["bus", d*.6],["cab", d*.4]]},
    {name:"Rickshaw + bus + walk",  legs:[["auto", d*.2],["bus", d*.8],["walk",.6]]}
  ];
  if (hasMetro) t.push({name:"Metro + rickshaw", legs:[["walk",.4],["metro", d*.55],["auto", d*.45]]});
  return t;
}

function buildRoute(tpl){
  const legs = tpl.legs.map(([mode, km]) => {
    const m = MODES[mode];
    const minutes = (km / m.speed) * 60 + m.wait;
    return {mode, km, minutes, cost: FARE[mode](km)};
  });
  return {
    name: tpl.name, legs,
    time:  Math.round(legs.reduce((s,l) => s + l.minutes, 0)),
    cost:  Math.round(legs.reduce((s,l) => s + l.cost, 0)),
    km:    +legs.reduce((s,l) => s + l.km, 0).toFixed(1),
    transfers: legs.length - 1,
    tags: []
  };
}

function generateRoutes(from, to, budget, priority){
  const road = haversine(from, to) * 1.3;       // roads are ~30% longer than a straight line
  let routes = templates(road, from.metro || to.metro).map(buildRoute);

  routes.forEach(r => r.withinBudget = r.cost <= budget);

  // Normalise cost & time to 0..1 so "balanced" weighs both equally
  const minC = Math.min(...routes.map(r=>r.cost)), maxC = Math.max(...routes.map(r=>r.cost));
  const minT = Math.min(...routes.map(r=>r.time)), maxT = Math.max(...routes.map(r=>r.time));
  const norm = (v, lo, hi) => hi === lo ? 0 : (v - lo) / (hi - lo);
  routes.forEach(r => r.balance = norm(r.cost,minC,maxC) + norm(r.time,minT,maxT));

  const pick = (list, key) => list.reduce((a,b) => b[key] < a[key] ? b : a);
  pick(routes,"cost").tags.push("Cheapest");
  pick(routes,"time").tags.push("Fastest");
  pick(routes,"balance").tags.push("Balanced");

  // Recommendation: best by priority among routes that fit the budget
  const affordable = routes.filter(r => r.withinBudget);
  const pool = affordable.length ? affordable : routes;
  const rec = pick(pool, priority === "money" ? "cost" : "time");
  rec.recommended = true;

  // Sort: recommended first, then by the user's priority
  const key = priority === "money" ? "cost" : "time";
  routes.sort((a,b) => (b.recommended?1:0) - (a.recommended?1:0) || a[key] - b[key]);
  return {routes, road, noneAffordable: !affordable.length};
}

/* =====================================================
   5. WIRING: events and start-up
   ===================================================== */
$("tabLogin").onclick  = () => setAuthMode("login");
$("tabSignup").onclick = () => setAuthMode("signup");
$("authBtn").onclick   = submitAuth;
["aEmail","aPass","aName"].forEach(id => $(id).addEventListener("keydown", e => { if(e.key==="Enter") submitAuth(); }));
$("logoutBtn").onclick = showAuth;
$("findBtn").onclick   = search;
$("swapBtn").onclick   = () => { const f=$("from").value; $("from").value=$("to").value; $("to").value=f; };
document.querySelectorAll(".quick button").forEach(b => b.onclick = () => { $("from").value=b.dataset.f; $("to").value=b.dataset.t; search(); });
$("places").innerHTML = PLACES.map(p => `<option value="${p.name}">`).join("");

store.get("sr_session") ? showApp() : showAuth();

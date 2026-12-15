/* =====================================================
   3. AUTH (demo only: localStorage + SHA-256 hash)
   ===================================================== */
const mem = {};                                  // fallback if storage is blocked
const store = {
  get(k){ try{ return localStorage.getItem(k); }catch(e){ return mem[k] ?? null; } },
  set(k,v){ try{ localStorage.setItem(k,v); }catch(e){ mem[k] = v; } },
  del(k){ try{ localStorage.removeItem(k); }catch(e){ delete mem[k]; } }
};
const users = () => { try{ return JSON.parse(store.get("sr_users") || "{}"); }catch(e){ return {}; } };

async function hash(text){
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2,"0")).join("");
}

let mode = "login";
const $ = id => document.getElementById(id);

function setAuthMode(m){
  mode = m;
  $("tabLogin").classList.toggle("on", m==="login");
  $("tabSignup").classList.toggle("on", m==="signup");
  $("nameRow").classList.toggle("hidden", m==="login");
  $("authTitle").textContent = m==="login" ? "Welcome back" : "Create your account";
  $("authBtn").textContent  = m==="login" ? "Log in" : "Sign up";
  $("authErr").textContent = "";
}

async function submitAuth(){
  const email = $("aEmail").value.trim().toLowerCase(), pass = $("aPass").value, name = $("aName").value.trim();
  const err = msg => $("authErr").textContent = msg;
  if (!/^\S+@\S+\.\S+$/.test(email)) return err("Please enter a valid email.");
  if (pass.length < 6) return err("Password must be at least 6 characters.");
  const db = users(), h = await hash(pass);
  if (mode === "signup"){
    if (!name) return err("Please enter your name.");
    if (db[email]) return err("An account with this email already exists.");
    db[email] = {name, h};
    store.set("sr_users", JSON.stringify(db));
  } else if (!db[email] || db[email].h !== h){
    return err("Incorrect email or password.");
  }
  store.set("sr_session", email);
  showApp();
}

function showApp(){
  const email = store.get("sr_session"), u = users()[email];
  if (!u){ return showAuth(); }
  $("hello").textContent = "Hi, " + u.name.split(" ")[0];
  $("authView").classList.add("hidden");
  $("appView").classList.remove("hidden");
}
function showAuth(){
  store.del("sr_session");
  $("appView").classList.add("hidden");
  $("authView").classList.remove("hidden");
  $("aPass").value = "";
}

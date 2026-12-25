"use strict";
/* Real TOUSI 25-agent roster names and domains. Status, task counts and activity are simulated for this demo. */
var AGENTS = [
  { name: "Prestige", domain: "LinkedIn", group: "Social", status: "Active", role: "LinkedIn presence: drafts posts for Boss approval, never auto-publishes." },
  { name: "Privé", domain: "WhatsApp", group: "Social", status: "Standby", role: "WhatsApp watch: full standby, watches and notifies, acts only on explicit command." },
  { name: "Signature", domain: "Email", group: "Work", status: "Active", role: "Email help: draft-only replies, Boss approves before anything is sent." },
  { name: "Gallery", domain: "Instagram", group: "Social", status: "Planned", role: "Instagram presence, planned for a later build." },
  { name: "Foundry", domain: "Factory", group: "Work", status: "Standby", role: "Factory and operations support for family business work." },
  { name: "Cinema", domain: "YouTube", group: "Creative", status: "Planned", role: "YouTube channel help: ideas, titles, and upload preparation." },
  { name: "Society", domain: "Facebook", group: "Social", status: "Planned", role: "Facebook presence and community updates." },
  { name: "Capital", domain: "Finance", group: "Life", status: "Standby", role: "Money tracking, budgets, and earning-goal reminders in INR." },
  { name: "Estate", domain: "Home", group: "Life", status: "Standby", role: "Home and household coordination for the family." },
  { name: "Herald", domain: "X / Twitter", group: "Social", status: "Active", role: "X presence: post drafts and profile updates with approval." },
  { name: "Boutique", domain: "Shopping", group: "Life", status: "Planned", role: "Shopping research and price comparison help." },
  { name: "Odyssey", domain: "Travel", group: "Life", status: "Planned", role: "Trip planning, routes, and travel checklists." },
  { name: "Architect", domain: "Coding", group: "Work", status: "Active", role: "Coding partner for building and reviewing projects." },
  { name: "Sentinel", domain: "Security", group: "Work", status: "Active", role: "Security watch: hardening checks and alert summaries." },
  { name: "Chronicle", domain: "News", group: "Life", status: "Standby", role: "News summaries on topics Boss follows." },
  { name: "Vitality", domain: "Health", group: "Life", status: "Planned", role: "Health reminders and routine tracking." },
  { name: "Symphony", domain: "Music", group: "Creative", status: "Planned", role: "Music picks and playlist help." },
  { name: "Academy", domain: "Study", group: "Work", status: "Active", role: "Study planner and learning support for BCA preparation." },
  { name: "Portrait", domain: "Photo", group: "Creative", status: "Standby", role: "Photo selection and cleanup guidance." },
  { name: "Gourmet", domain: "Recipe", group: "Life", status: "Planned", role: "Recipe ideas and kitchen help." },
  { name: "Archive", domain: "Document", group: "Work", status: "Standby", role: "Document organisation and quick retrieval." },
  { name: "Atelier", domain: "Design", group: "Creative", status: "Active", role: "Design work: layouts, branding, and visual polish." },
  { name: "Atmosphere", domain: "Weather", group: "Life", status: "Standby", role: "Weather updates and day planning." },
  { name: "Rosetta", domain: "Translation", group: "Work", status: "Standby", role: "Translation between Hindi, Urdu, Telugu, English, and Malayalam." },
  { name: "Maestro", domain: "Task", group: "Work", status: "Active", role: "Task coordination across the agent roster." }
];
var LEVELS = [
  { name: "Beginner", count: 54 },
  { name: "Intermediate", count: 89 },
  { name: "Advanced", count: 57 },
  { name: "Cybersecurity", count: 50 },
  { name: "AI", count: 30 }
];
var SERIES = [
  { name: "Original projects", count: 152 },
  { name: "Advanced extension", count: 48 },
  { name: "Cybersecurity", count: 50 },
  { name: "AI", count: 30 }
];
var store = {
  get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function sum(list) { return list.reduce(function (a, x) { return a + x.count; }, 0); }
var selected = null;
var activity = store.get("tousi280_activity", []);
var tickCount = store.get("tousi280_ticks", 0);

function renderLevels() {
  document.getElementById("levelStats").innerHTML = LEVELS.map(function (l) {
    return "<div><strong>" + l.count + "</strong><span>" + esc(l.name) + "</span></div>";
  }).join("");
  document.getElementById("heroTotal").textContent = sum(SERIES);
  var max = Math.max.apply(null, LEVELS.map(function (l) { return l.count; }));
  document.getElementById("chart").innerHTML = LEVELS.map(function (l) {
    var w = Math.round((l.count / max) * 100);
    return '<div class="bar-row"><span>' + esc(l.name) + '</span><div class="bar-track">' +
      '<svg width="100%" height="18" role="img" aria-label="' + esc(l.name) + " " + l.count + ' projects">' +
      '<rect x="0" y="0" width="' + w + '%" height="18" rx="9" fill="#7fd4ff"></rect></svg></div>' +
      "<strong>" + l.count + "</strong></div>";
  }).join("");
  document.getElementById("totals").innerHTML =
    "By level: 54 + 89 + 57 + 50 + 30 = <strong>" + sum(LEVELS) + "</strong><br>" +
    "By series: 152 + 48 + 50 + 30 = <strong>" + sum(SERIES) + "</strong><br>" +
    "Agents on roster: <strong>" + AGENTS.length + "</strong>";
}
function filteredAgents() {
  var q = document.getElementById("searchInput").value.trim().toLowerCase();
  var st = document.getElementById("statusFilter").value;
  var gr = document.getElementById("groupFilter").value;
  return AGENTS.filter(function (a) {
    var hay = (a.name + " " + a.domain + " " + a.group + " " + a.role).toLowerCase();
    return (!q || hay.indexOf(q) !== -1) &&
      (st === "all" || a.status === st) &&
      (gr === "all" || a.group === gr);
  });
}
function renderAgents() {
  var list = filteredAgents();
  document.getElementById("resultCount").textContent =
    "Showing " + list.length + " of " + AGENTS.length + " agents (simulated status).";
  document.getElementById("noResults").textContent =
    list.length ? "" : "No agents match. Clear the search or change the filters.";
  document.getElementById("agentGrid").innerHTML = list.map(function (a) {
    var idx = AGENTS.indexOf(a);
    return '<button type="button" class="agent' + (selected === idx ? " selected" : "") + '" data-idx="' + idx + '">' +
      '<span class="num">AGENT ' + (idx + 1) + " / 25</span><h3>" + esc(a.name) + "</h3>" +
      '<div class="domain">' + esc(a.domain) + '</div><div class="group">' + esc(a.group) + "</div>" +
      '<span class="status ' + a.status + '">' + a.status + " (simulated)</span></button>";
  }).join("");
}
function showDetail(idx) {
  selected = idx;
  var a = AGENTS[idx];
  var tasks = (idx * 7 + 13) % 40;
  document.getElementById("agentDetail").innerHTML =
    "<h3>" + esc(a.name) + " - " + esc(a.domain) + "</h3><p class=\"muted\">" + esc(a.role) + "</p>" +
    '<div class="detail-grid">' +
    "<div><span>Group</span>" + esc(a.group) + "</div>" +
    "<div><span>Status (simulated)</span>" + a.status + "</div>" +
    "<div><span>Simulated tasks done</span>" + tasks + "</div>" +
    "<div><span>Roster position</span>" + (idx + 1) + " of 25</div></div>" +
    '<p class="muted">Honest note: this dashboard shows the real roster names, but status and task counts are simulated demo data. It does not start, stop, or command any live agent.</p>';
  renderAgents();
}
function renderActivity() {
  var el = document.getElementById("activityFeed");
  if (!activity.length) {
    el.innerHTML = "<li>No simulated activity yet. Press Simulate activity.<small>SIMULATION</small></li>";
    return;
  }
  el.innerHTML = activity.slice(0, 8).map(function (item) {
    return "<li>" + esc(item.text) + "<small>SIMULATED - " + esc(item.when) + "</small></li>";
  }).join("");
}
var SIM_LINES = [
  "checked its queue and found nothing urgent",
  "prepared a draft and kept it waiting for Boss approval",
  "finished a routine summary for the dashboard",
  "reported healthy status in the simulation",
  "queued a reminder for later review"
];
function simulate() {
  tickCount += 1;
  var a = AGENTS[(tickCount * 7) % AGENTS.length];
  var line = a.name + " (" + a.domain + ") " + SIM_LINES[tickCount % SIM_LINES.length] + ".";
  activity.unshift({ text: line, when: "tick " + tickCount });
  activity = activity.slice(0, 30);
  store.set("tousi280_activity", activity);
  store.set("tousi280_ticks", tickCount);
  renderActivity();
  return line;
}
function tousiReply(text) {
  var t = String(text).toLowerCase();
  function has() {
    for (var i = 0; i < arguments.length; i++) if (t.indexOf(arguments[i]) !== -1) return true;
    return false;
  }
  if (has("agent", "roster", "kitne agent")) {
    return "Boss, roster me total 25 agents hain - Prestige (LinkedIn) se Maestro (Task) tak. Main yahi dashboard par sab ke naam aur domain dikha dungi, upar search karke dekh lijiye. Status simulation hai, live control nahi hai.";
  }
  if (has("project", "280", "kitne project", "total")) {
    return "Boss, total 280 projects complete hain: Beginner 54, Intermediate 89, Advanced 57, Cybersecurity 50, aur AI 30. Series wise 152 + 48 + 50 + 30 = 280. Ye project 280 khud capstone hai, main iski report bhi bana dungi jab aap bolenge.";
  }
  if (has("status", "active", "standby", "planned", "chal")) {
    var counts = { Active: 0, Standby: 0, Planned: 0 };
    AGENTS.forEach(function (a) { counts[a.status] += 1; });
    return "Boss, simulation me " + counts.Active + " agents Active, " + counts.Standby + " Standby, aur " + counts.Planned + " Planned dikh rahe hain. Sach ye hai ke ye demo status hai - main live agents ko yahan se control nahi karungi, kyunki ye page sirf dashboard demo hai.";
  }
  if (has("security", "sentinel", "safe")) {
    return "Boss, security ke liye Sentinel agent hai. Main aapko uski detail panel me khol kar dikha dungi - bas Sentinel card par click kijiye. Yaad rahe, yahan ka status simulated hai.";
  }
  if (has("email", "signature", "mail")) {
    return "Boss, email ke liye Signature agent hai. Wahan draft-only kaam hoga - bina aapki approval ke kuch send nahi hoga. Main detail yahi dikha dungi, Signature card select kijiye.";
  }
  if (has("whatsapp", "prive")) {
    return "Boss, WhatsApp ke liye Privé agent hai - full standby mode, sirf watch aur notify, aur action sirf aapke explicit command par. Calls nahi li ja sakti, sirf notification milegi. Main detail panel me dikha dungi.";
  }
  if (has("kaun", "tum", "tousi", "who are")) {
    return "Boss, main TOUSI hun - aapki assistant. Ye panel rule-based demo hai, cloud LLM nahi. Main Hinglish me jawab dungi aur jo kaam hoga, seedha bolungi ke kya karungi aur kya nahi.";
  }
  if (has("hello", "hi", "hey", "salam", "namaste")) {
    return "Assalamu Alaikum Boss, main TOUSI hun. 280 projects complete ho gaye hain. Boliye, agents ke baare me bataun ya project counts dikhaun? Jo bolenge, wahi karungi.";
  }
  if (has("thank", "shukriya", "great", "mubarak")) {
    return "Shukriya Boss. 280 ka safar aapki mehnat hai, main bas saath dungi. Aage jo build karna hai, boliye - plan bana dungi.";
  }
  return "Boss, ye wala sawal mere rule-based demo me match nahi hua - main cloud LLM nahi hun, isliye guess nahi karungi. Agents, projects, status, security, email, ya WhatsApp ke baare me puchiye, main seedha jawab dungi.";
}
var tousiHistory = store.get("tousi280_chat", []);
function addTousi(role, text, save) {
  var box = document.getElementById("tousiMessages");
  var div = document.createElement("div");
  div.className = "tmsg " + (role === "user" ? "user" : "tousi-msg");
  div.innerHTML = '<span class="meta">' + (role === "user" ? "Boss" : "TOUSI") + "</span>" + esc(text);
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  if (save !== false) {
    tousiHistory.push({ role: role, text: text });
    if (tousiHistory.length > 60) tousiHistory = tousiHistory.slice(-60);
    store.set("tousi280_chat", tousiHistory);
  }
}
function askTousi(text) {
  var clean = String(text || "").trim();
  var err = document.getElementById("tousiError");
  if (!clean) { err.textContent = "Boss, pehle kuch likhiye."; return false; }
  err.textContent = "";
  addTousi("user", clean);
  addTousi("tousi", tousiReply(clean));
  return true;
}
var QUICK = ["Kitne agents hain?", "Total projects kitne hue?", "Agents ka status batao", "Tum kaun ho?"];
document.getElementById("tousiQuick").innerHTML = QUICK.map(function (q, i) {
  return '<button type="button" data-q="' + i + '">' + esc(q) + "</button>";
}).join("");
document.getElementById("tousiQuick").addEventListener("click", function (e) {
  var b = e.target.closest ? e.target.closest("button[data-q]") : null;
  if (b) askTousi(QUICK[Number(b.getAttribute("data-q"))]);
});
document.getElementById("tousiForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var input = document.getElementById("tousiInput");
  if (askTousi(input.value)) input.value = "";
});
["searchInput", "statusFilter", "groupFilter"].forEach(function (id) {
  document.getElementById(id).addEventListener("input", renderAgents);
  document.getElementById(id).addEventListener("change", renderAgents);
});
document.getElementById("agentGrid").addEventListener("click", function (e) {
  var b = e.target.closest ? e.target.closest("button[data-idx]") : null;
  if (b) showDetail(Number(b.getAttribute("data-idx")));
});
document.getElementById("tickBtn").addEventListener("click", simulate);
renderLevels(); renderAgents(); renderActivity();
if (tousiHistory.length) {
  tousiHistory.forEach(function (m) { addTousi(m.role, m.text, false); });
} else {
  addTousi("tousi", "Assalamu Alaikum Boss, main TOUSI hun. Project 280 of 280 - capstone ready hai. Main rule-based demo hun, cloud LLM nahi. Agents ya projects ke baare me puchiye, main jawab dungi.");
}
window.__tousi280 = { AGENTS: AGENTS, LEVELS: LEVELS, SERIES: SERIES, sum: sum, tousiReply: tousiReply, askTousi: askTousi, simulate: simulate, filteredAgents: filteredAgents };

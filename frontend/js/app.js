import { api } from "./api.js";

const MEAL_COLORS = {
  "Café da Manhã": "#d97745",
  "Almoço (12h)": "#739e7a",
  "Sobremesa": "#c47b8c",
  "Lanche da Tarde (16h)": "#9f8bb5",
  "Jantar": "#6c96b2",
};
const MEAL_ORDER = Object.keys(MEAL_COLORS);
const DAYS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const MONTHS = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];

function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

const state = {
  activeTab: "hoje",
  meta: null,
  menu: [],
  fruits: [],
  guidelines: [],
  supplements: [],
  todayLog: { log_date: todayIso(), water_ml: 0, meals_done: {}, supps_done: {} },
  monthLogs: {},
  planner: { meals: {}, water: Array(7).fill(false) },
  shopping: [],
  histYear: new Date().getFullYear(),
  histMonth: new Date().getMonth() + 1,
  menuFilter: "Todas",
  menuQuery: "",
  shopFilter: "all",
  chart: null,
};

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window.__tt);
  window.__tt = setTimeout(() => el.classList.add("hidden"), 2200);
}

async function bootstrap() {
  try {
    const [meta, menu, fruits, guidelines, supplements, todayLog, planner, shopping, monthLogs] = await Promise.all([
      api.getMeta(),
      api.getMenu(),
      api.getFruits(),
      api.getGuidelines(),
      api.getSupplements(),
      api.getDayLog(todayIso()),
      api.getPlanner(),
      api.getShopping(),
      api.getMonthLogs(state.histYear, state.histMonth),
    ]);
    Object.assign(state, { meta, menu, fruits, guidelines, supplements, todayLog, planner, shopping });
    state.monthLogs = Object.fromEntries(monthLogs.map(r => [r.log_date, r]));
    document.getElementById("api-status").textContent = "API conectada";
    renderAll();
  } catch (err) {
    document.getElementById("api-status").textContent = "API offline";
    document.getElementById("api-status").style.color = "#d97745";
    toast("Não foi possível conectar ao backend FastAPI.");
  }
}

async function persistToday() {
  const saved = await api.saveDayLog(state.todayLog.log_date, {
    water_ml: state.todayLog.water_ml,
    meals_done: state.todayLog.meals_done,
    supps_done: state.todayLog.supps_done,
  });
  state.todayLog = saved;
  state.monthLogs[saved.log_date] = saved;
  renderHoje();
  renderHistorico();
}

function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.add("hidden"));
  document.getElementById(`tab-${tab}`).classList.remove("hidden");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  if (tab === "historico") renderHistorico();
}

function renderHoje() {
  const ml = state.todayLog.water_ml || 0;
  document.getElementById("water-liters").textContent = (ml / 1000).toFixed(1).replace(".", ",");
  document.getElementById("water-bar").style.width = `${Math.min(100, (ml / 2500) * 100)}%`;
  document.getElementById("water-msg").textContent = ml >= 2500 ? "Meta atingida." : `Faltam ${2500 - ml} ml para a meta.`;

  const mealsHtml = MEAL_ORDER.map(m => {
    const done = !!state.todayLog.meals_done[m];
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #262622;">
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="width:8px;height:8px;border-radius:99px;background:${MEAL_COLORS[m]}"></span>
          <span style="font-size:14px;${done ? "color:#78746c;text-decoration:line-through" : ""}">${m}</span>
        </div>
        <button class="btn" data-toggle-meal="${m}">${done ? "Feito" : "Marcar"}</button>
      </div>`;
  }).join("");
  const mlEl = document.getElementById("today-meals");
  mlEl.innerHTML = mealsHtml;
  mlEl.querySelectorAll("[data-toggle-meal]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const m = btn.dataset.toggleMeal;
      state.todayLog.meals_done[m] = !state.todayLog.meals_done[m];
      await persistToday();
    });
  });

  const spEl = document.getElementById("today-supps");
  spEl.innerHTML = state.supplements.map(s => {
    const done = !!state.todayLog.supps_done[s.id];
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #262622;">
        <div>
          <div style="font-size:14px;${done ? "color:#78746c;text-decoration:line-through" : ""}">${s.name}</div>
          <div style="font-size:11px;color:#78746c;">${s.detail}</div>
        </div>
        <button class="btn" data-toggle-supp="${s.id}">${done ? "Ok" : "Marcar"}</button>
      </div>`;
  }).join("");
  spEl.querySelectorAll("[data-toggle-supp]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.toggleSupp;
      state.todayLog.supps_done[id] = !state.todayLog.supps_done[id];
      await persistToday();
    });
  });
}

function renderMenu(isExtra = false) {
  const container = document.getElementById(isExtra ? "extras-grid" : "menu-grid");
  const q = state.menuQuery.toLowerCase();
  const list = state.menu.filter(i => i.is_extra === isExtra && (isExtra || state.menuFilter === "Todas" || i.meal === state.menuFilter) && (!q || `${i.name} ${i.ingredients.join(" ")}`.toLowerCase().includes(q)));
  container.innerHTML = list.map(i => `
    <article class="card" style="padding:18px;border-top:2px solid ${i.is_extra ? "#c2a85b" : MEAL_COLORS[i.meal]}">
      <div style="display:flex;justify-content:space-between;font-size:11px;color:${i.is_extra ? "#c2a85b" : MEAL_COLORS[i.meal]}">
        <span>${i.meal}</span>
        <span style="color:#78746c">${i.option}</span>
      </div>
      <h3 class="font-serif" style="margin:8px 0 10px;font-size:18px;font-weight:400;">${i.name}</h3>
      <ul style="margin:0;padding-left:16px;font-size:12px;color:#c9c5bc;line-height:1.6;">
        ${i.ingredients.map(ing => `<li>${ing}</li>`).join("")}
      </ul>
      <p style="margin:12px 0 0;padding-top:10px;border-top:1px solid #262622;font-size:11px;color:#8d8980;">${i.tip}</p>
    </article>`).join("");
}

function renderPlanner() {
  const tbl = document.getElementById("planner-table");
  const header = `<tr><th style="text-align:left;padding:10px;border-bottom:1px solid #2c2c27;color:#8d8980;">Refeição</th>${DAYS.map(d => `<th style="padding:10px;border-bottom:1px solid #2c2c27;color:#8d8980;">${d}</th>`).join("")}</tr>`;
  const rows = MEAL_ORDER.map(m => {
    const opts = m === "Sobremesa"
      ? ["1 porção de fruta","Chocolate: 20 g","1 bombom","Gelatina zero","Refeição Livre"]
      : [...state.menu.filter(x => x.meal === m).map(x => `${x.is_extra ? "[Extra]" : x.option} - ${x.name}`), "Refeição Livre"];
    const cells = DAYS.map((_, idx) => {
      const val = (state.planner.meals[m] || [])[idx] || "";
      return `<td style="padding:6px;border-bottom:1px solid #22221e;">
        <select class="input" style="width:100%;min-width:120px;" data-pm="${m}" data-pd="${idx}">
          <option value="">—</option>
          ${opts.map(o => `<option value="${o.replace(/"/g,"&quot;")}" ${val===o?"selected":""}>${o}</option>`).join("")}
        </select>
      </td>`;
    }).join("");
    return `<tr><td style="padding:10px;border-bottom:1px solid #22221e;border-left:2px solid ${MEAL_COLORS[m]};font-size:12px;">${m}</td>${cells}</tr>`;
  }).join("");
  tbl.innerHTML = `<thead>${header}</thead><tbody>${rows}</tbody>`;
  tbl.querySelectorAll("select").forEach(sel => {
    sel.addEventListener("change", async () => {
      if (!state.planner.meals[sel.dataset.pm]) state.planner.meals[sel.dataset.pm] = Array(7).fill("");
      state.planner.meals[sel.dataset.pm][Number(sel.dataset.pd)] = sel.value;
      state.planner = await api.savePlanner(state.planner);
      toast("Planejador salvo no backend.");
    });
  });
}

function renderFruits() {
  document.getElementById("fruits-body").innerHTML = state.fruits.map(f => `
    <tr>
      <td style="padding:9px 8px;border-bottom:1px solid #22221e;color:#8d8980;">${f.group}</td>
      <td style="padding:9px 8px;border-bottom:1px solid #22221e;font-weight:500;">${f.name}</td>
      <td class="tabular" style="padding:9px 8px;border-bottom:1px solid #22221e;font-family:monospace;">${f.quantity}</td>
      <td style="padding:9px 8px;border-bottom:1px solid #22221e;color:#a09c93;">${f.measure}</td>
      <td style="padding:9px 8px;border-bottom:1px solid #22221e;color:#78746c;">${f.note}</td>
    </tr>`).join("");
  document.getElementById("guidelines-list").innerHTML = state.guidelines.map(g => `<p style="font-size:12px;color:#b8b4ab;border-bottom:1px solid #22221e;padding-bottom:10px;">${g}</p>`).join("");
}

function renderShopping() {
  const buyCnt = state.shopping.filter(i => i.status === "Comprar").length;
  document.getElementById("nav-buy-count").textContent = String(buyCnt);
  const list = state.shopping.filter(i => state.shopFilter === "all" || i.status === state.shopFilter);
  const sectors = [...new Set(list.map(i => i.sector))];
  document.getElementById("shopping-grid").innerHTML = sectors.map(sec => `
    <div class="card" style="padding:18px;">
      <h3 class="font-serif" style="margin:0 0 10px;font-size:17px;font-weight:400;border-bottom:1px solid #262622;padding-bottom:8px;">${sec}</h3>
      ${list.filter(i => i.sector === sec).map(it => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #22221e;font-size:12px;">
          <span style="${it.status === "Em estoque" ? "color:#6f6c64;text-decoration:line-through" : ""}">${it.item}</span>
          <button data-shop="${it.id}" data-next="${it.status === "Comprar" ? "Em estoque" : "Comprar"}" style="background:none;border:0;cursor:pointer;font-family:monospace;font-size:11px;color:${it.status === "Comprar" ? "#d97745" : "#739e7a"}">${it.status}</button>
        </div>`).join("")}
    </div>`).join("");
  document.querySelectorAll("[data-shop]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const updated = await api.toggleShoppingItem(btn.dataset.shop, btn.dataset.next);
      const idx = state.shopping.findIndex(x => x.id === updated.id);
      if (idx >= 0) state.shopping[idx] = updated;
      renderShopping();
    });
  });
}

function renderHistorico() {
  document.getElementById("hist-month-label").textContent = `${MONTHS[state.histMonth - 1]} ${state.histYear}`;
  const daysInMonth = new Date(state.histYear, state.histMonth, 0).getDate();
  const labels = [], water = [], meals = [];
  let hits = 0, reg = 0;
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${state.histYear}-${String(state.histMonth).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    const r = state.monthLogs[iso];
    labels.push(String(d));
    const w = r ? r.water_ml : 0;
    const m = r ? Object.values(r.meals_done || {}).filter(Boolean).length : 0;
    water.push(+(w / 1000).toFixed(2));
    meals.push(m);
    if (w > 0 || m > 0) reg++;
    if (w >= 2500) hits++;
  }
  document.getElementById("hist-days").textContent = `${reg}/${daysInMonth}`;
  document.getElementById("hist-water").textContent = String(hits);

  const canvas = document.getElementById("hist-chart");
  if (canvas && window.Chart && state.activeTab === "historico") {
    if (state.chart) state.chart.destroy();
    state.chart = new Chart(canvas.getContext("2d"), {
      type: "bar",
      data: {
        labels,
        datasets: [
          { label: "Água (L)", data: water, backgroundColor: "rgba(108,150,178,0.75)", yAxisID: "y" },
          { type: "line", label: "Refeições (0–5)", data: meals, borderColor: "#739e7a", backgroundColor: "#739e7a", yAxisID: "y1" },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { ticks: { color: "#6f6c64" }, grid: { display: false } },
          y: { beginAtZero: true, suggestedMax: 3, ticks: { color: "#6c96b2" }, grid: { color: "rgba(156,152,143,0.1)" } },
          y1: { position: "right", beginAtZero: true, max: 5, ticks: { stepSize: 1, color: "#739e7a" }, grid: { display: false } },
        },
        plugins: { legend: { labels: { color: "#a09c93" } } },
      },
    });
  }
}

function renderAll() {
  renderHoje();
  renderMenu(false);
  renderMenu(true);
  renderPlanner();
  renderFruits();
  renderShopping();
  renderHistorico();
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".nav-btn").forEach(b => b.addEventListener("click", () => switchTab(b.dataset.tab)));
  document.querySelectorAll("[data-add-water]").forEach(b => b.addEventListener("click", async () => {
    state.todayLog.water_ml = Math.min(6000, (state.todayLog.water_ml || 0) + Number(b.dataset.addWater));
    await persistToday();
  }));
  document.getElementById("btn-water-reset").addEventListener("click", async () => {
    state.todayLog.water_ml = 0;
    await persistToday();
  });

  const mf = document.getElementById("menu-filters");
  ["Todas", ...MEAL_ORDER].forEach(m => {
    const b = document.createElement("button");
    b.className = `pill ${m === "Todas" ? "active" : ""}`;
    b.textContent = m;
    b.addEventListener("click", () => {
      state.menuFilter = m;
      mf.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p.textContent === m));
      renderMenu(false);
    });
    mf.appendChild(b);
  });

  document.getElementById("menu-search").addEventListener("input", e => {
    state.menuQuery = e.target.value;
    renderMenu(false);
  });

  document.getElementById("shop-form").addEventListener("submit", async e => {
    e.preventDefault();
    const inp = document.getElementById("shop-input");
    const sec = document.getElementById("shop-sector").value;
    if (!inp.value.trim()) return;
    const item = await api.addShoppingItem(sec, inp.value.trim());
    state.shopping.unshift(item);
    inp.value = "";
    renderShopping();
    toast("Item salvo.");
  });

  document.getElementById("btn-prev-month").addEventListener("click", async () => {
    state.histMonth--;
    if (state.histMonth < 1) { state.histMonth = 12; state.histYear--; }
    const rows = await api.getMonthLogs(state.histYear, state.histMonth);
    rows.forEach(r => { state.monthLogs[r.log_date] = r; });
    renderHistorico();
  });

  document.getElementById("btn-next-month").addEventListener("click", async () => {
    state.histMonth++;
    if (state.histMonth > 12) { state.histMonth = 1; state.histYear++; }
    const rows = await api.getMonthLogs(state.histYear, state.histMonth);
    rows.forEach(r => { state.monthLogs[r.log_date] = r; });
    renderHistorico();
  });

  bootstrap();
});

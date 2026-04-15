const state = {
  period: "—",
  total: 0,
  light: 0,
  medium: 0,
  heavy: 0,
  produced: 0,
  updatedAt: null
};

const fmtInt = n => (Number(n)||0).toLocaleString("pt-BR");

function render(){
  document.getElementById("totalValue").textContent = fmtInt(state.total);
  document.getElementById("lightValue").textContent = fmtInt(state.light);
  document.getElementById("mediumValue").textContent = fmtInt(state.medium);
  document.getElementById("heavyValue").textContent = fmtInt(state.heavy);

  document.getElementById("lightShare").textContent =
    Math.round(state.light / state.total * 100 || 0) + "%";

  document.getElementById("periodPill").textContent =
    "Período: " + state.period;

  document.getElementById("lastUpdateText").textContent =
    "Última atualização: " +
    (state.updatedAt ? new Date(state.updatedAt).toLocaleString("pt-BR") : "--");
}

function loadDemo(){
  state.period = "Abril/2026";
  state.total = 12000;
  state.light = 11520;
  state.medium = 360;
  state.heavy = 120;
  state.produced = 7800;
  state.updatedAt = new Date().toISOString();
  render();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btnLoadDemo").addEventListener("click", loadDemo);
  render();
});

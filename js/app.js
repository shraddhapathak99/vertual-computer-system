import { routes, renderRoute } from "./router.js";
import { attachSimulatorControls } from "./simulatorcontroller.js";
import { systemState } from "./state.js";

const navigation = document.getElementById("main-navigation");
const pageContent = document.getElementById("page-content");
const pageName = document.getElementById("page-name");
const clockValue = document.getElementById("clock-value");
const systemIndicator = document.querySelector(".system-pill");
const sidebar = document.querySelector(".sidebar");

function render() {
  const route = renderRoute(pageContent);
  navigation.innerHTML = `<div class="nav-list">${routes.map((item) => `<a class="nav-link ${item.id === route.id ? "active" : ""}" href="#${item.id}"><span class="nav-icon">${item.icon}</span>${item.label}</a>`).join("")}</div>`;
  pageName.textContent = route.label;
  clockValue.textContent = systemState.clock.cycles.toLocaleString();
  systemIndicator.textContent = systemState.cpu.halted ? "● HALTED" : systemState.running ? "● RUNNING" : "● READY";
}

attachSimulatorControls(render);
window.addEventListener("hashchange", () => {
  sidebar.classList.remove("open");
  render();
});
document.getElementById("menu-toggle").addEventListener("click", () => sidebar.classList.toggle("open"));
render();

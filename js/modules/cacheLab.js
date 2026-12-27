import { systemState } from "../state.js";
import { hex, pageHeading, metric } from "../utils.js";

export function render() {
  const { cache, memory } = systemState;
  const rate = cache.hits + cache.misses ? Math.round(cache.hits * 100 / (cache.hits + cache.misses)) : 0;
  return `${pageHeading("Memory hierarchy", "Cache mapping lab", "Compare direct, fully associative and set-associative cache placements.")}
    <div class="grid grid-3" style="margin-bottom:15px">${metric("MAPPING", cache.mode.toUpperCase(), `${cache.lineCount} cache lines`)}${metric("HITS / MISSES", `${cache.hits} / ${cache.misses}`, `${rate}% hit rate`)}${metric("LAST ACCESS", memory.lastAccess ? hex(memory.lastAccess.address) : "—", memory.lastAccess?.hit ? "hit" : "miss or no access")}</div>
    <div class="grid grid-2"><section class="card"><div class="card-title">Mapping configuration</div><div class="grid grid-2"><label class="metric-label">Mapping<select class="field" data-input="cache-mode"><option value="direct" ${cache.mode === "direct" ? "selected" : ""}>Direct mapped</option><option value="associative" ${cache.mode === "associative" ? "selected" : ""}>Fully associative</option><option value="set-associative" ${cache.mode === "set-associative" ? "selected" : ""}>Set associative</option></select></label><label class="metric-label">Ways<input class="field" type="number" min="1" max="${cache.lineCount}" data-input="cache-ways" value="${cache.ways}"></label></div>
      <button class="button" data-action="cache-mode" style="margin-top:12px">APPLY MAPPING</button>
      <div class="split" style="margin-top:22px"><input class="field" type="number" data-input="cache-address" value="0" min="0" max="255"><button class="button primary" data-action="cache-read">READ ADDRESS</button></div></section>
      <section class="card"><div class="card-title">Cache lines <small>valid · tag · data</small></div><div class="cache-line">${cache.lines.map((line, index) => `<div class="cache-block ${line.valid ? "valid" : ""}"><b>L${index}</b><br>${line.valid ? `${hex(line.tag, 3)} · ${hex(line.data[0] ?? 0, 4)}` : "EMPTY"}</div>`).join("")}</div></section></div>`;
}

export const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

export const hex = (value, width = 4) => `0x${(Number(value) >>> 0).toString(16).toUpperCase().padStart(width, "0")}`;

export function pageHeading(section, title, description) {
  return `<div class="page-heading"><div><div class="eyebrow">${escapeHtml(section)}</div><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p></div></div>`;
}

export function metric(label, value, detail = "") {
  return `<article class="card stat-card"><div class="metric-label">${escapeHtml(label)}</div><div class="metric-value">${escapeHtml(value)}</div><div class="metric-label">${escapeHtml(detail)}</div></article>`;
}

export function registerGrid(cpu) {
  return `<div class="register-grid">${Object.entries(cpu.registers.values).map(([name, value]) =>
    `<div class="register-cell"><span>${name}</span><b>${hex(value)}</b></div>`).join("")}</div>`;
}

export function table(headers, rows) {
  return `<table class="table"><thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead><tbody>${rows.length
    ? rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")
    : `<tr><td colspan="${headers.length}" class="empty-state">No activity recorded yet</td></tr>`}</tbody></table>`;
}

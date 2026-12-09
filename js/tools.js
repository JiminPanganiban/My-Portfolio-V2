/* ==========================================================================
   tools.js — Tools / Softwares page
   To add a tool or a category, just edit the TOOL_CATEGORIES list below.
   Icons: any name from https://icons.getbootstrap.com (e.g. "bi-palette").
   ========================================================================== */

const TOOL_CATEGORIES = [
  {
    title: "Office Productivity",
    icon: "bi-file-earmark-text",
    tools: ["MS Word", "Excel", "PowerPoint"],
  },
  {
    title: "Conferencing & Collaboration",
    icon: "bi-people",
    tools: ["Microsoft Teams", "Zoom", "Google Meet"],
  },
  {
    title: "Developer Tools",
    icon: "bi-tools",
    tools: ["VS Code", "Npm", "Firebase"],
  },
  {
    title: "Web Development (Frontend)",
    icon: "bi-window",
    tools: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  },
  {
    title: "Web Development (Backend & Database)",
    icon: "bi-hdd-stack",
    tools: ["PHP", "MySQL", "Firebase"],
  },
  {
    title: "Graphics Design",
    icon: "bi-palette",
    tools: ["Canva", "Inkscape", "GIMP", "Adobe Photoshop"],
  },
  {
    title: "Video Editing",
    icon: "bi-camera-video",
    tools: ["Canva", "CapCut", "DaVinci Resolve"],
  },
  {
    title: "AI Tools",
    icon: "bi-cpu",
    tools: ["Copilot", "ChatGPT", "Gemini", "Cursor", "Google AI Studio", "NotebookLM"],
  },
];

/* Builds one card for a category */
function createToolCard(category) {
  const col = document.createElement("div");
  col.className = "col-md-6";

  const chips = category.tools
    .map((tool, i) => `<span class="chip" style="--i: ${i}">${tool}</span>`)
    .join("");

  col.innerHTML = `
    <section class="tech-card reveal">
      <h2 class="tech-header">
        <span class="tech-icon"><i class="bi ${category.icon}" aria-hidden="true"></i></span>
        ${category.title}
      </h2>
      ${chips}
    </section>
  `;
  return col;
}

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("techContainer");
  TOOL_CATEGORIES.forEach((category) => container.appendChild(createToolCard(category)));

  Portfolio.observeReveal(container); // animate the new cards on scroll
});

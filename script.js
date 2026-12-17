// Builds one timeline step per artifact. The artifacts happen in order over the
// quarter, so they're an <ol>, labeled y1 to y5 like the steps of Euler's method.
const grid = document.getElementById("card-grid");

for (const a of artifacts) {
  const step = document.createElement("li");
  step.className = `step ${a.status}`;

  const linkHTML = a.link
    ? `<a href="${a.link}" target="_blank" rel="noopener">View artifact<span class="visually-hidden"> (opens in a new tab)</span></a>`
    : `<span class="muted">Link coming soon</span>`;

  // Optional demo video, stored in this repo's demo/ folder
  const videoHTML = a.video
    ? ` · <a href="${a.video}" target="_blank" rel="noopener">Watch demo video<span class="visually-hidden"> (opens in a new tab)</span></a>`
    : "";

  // Status text for each card; "in-progress" shows the current week of 5 if set
  let label = "Idea";
  if (a.status === "done") label = "Complete";
  if (a.status === "in-progress") label = a.week ? `In progress, week ${a.week} of 5` : "In progress";

  // Extra artifacts (beyond the required five) count separately: x1, x2, x3
  const symbol = a.extra ? "x" : "y";
  const kind = a.extra ? "Extra artifact" : "Artifact";

  step.innerHTML = `
    <span class="step-label" aria-hidden="true">${symbol}<sub>${a.number}</sub></span>
    <span class="rail" aria-hidden="true"><span class="dot"></span></span>
    <div class="step-body">
      <h3>${a.title}</h3>
      <p class="status">${kind} ${a.number}, ${label.toLowerCase()}</p>
      <p>${a.body}</p>
      ${linkHTML}${videoHTML}
    </div>
  `;

  grid.appendChild(step);
}

// Builds one timeline step per artifact. The artifacts happen in order over the
// quarter, so they're an <ol>, labeled y1 to y5 like the steps of Euler's method.
const grid = document.getElementById("card-grid");

for (const a of artifacts) {
  const step = document.createElement("li");
  step.className = `step ${a.status}`;

  const linkHTML = a.link
    ? `<a href="${a.link}" target="_blank" rel="noopener">View artifact<span class="visually-hidden"> (opens in a new tab)</span></a>`
    : `<span class="muted">Link coming soon</span>`;

  // Status text for each card; "in-progress" shows the current week of 5 if set
  let label = "Idea";
  if (a.status === "done") label = "Complete";
  if (a.status === "in-progress") label = a.week ? `In progress, week ${a.week} of 5` : "In progress";

  step.innerHTML = `
    <span class="step-label" aria-hidden="true">y<sub>${a.number}</sub></span>
    <span class="rail" aria-hidden="true"><span class="dot"></span></span>
    <div class="step-body">
      <h3>${a.title}</h3>
      <p class="status">Artifact ${a.number}, ${label.toLowerCase()}</p>
      <p>${a.body}</p>
      ${linkHTML}
    </div>
  `;

  grid.appendChild(step);
}

const stages = [
  { number: 1, slug: "stage-1-production-worker", title: "PRODUCTION WORKER", subtitle: "Technical knowledge and daily production operations.", start: 1, end: 10 },
  { number: 2, slug: "stage-2-quality-food-safety", title: "QUALITY CONTROL & FOOD SAFETY", subtitle: "Hygiene, HACCP, quality inspections and compliance.", start: 11, end: 20 },
  { number: 3, slug: "stage-3-senior-operator", title: "SENIOR OPERATOR", subtitle: "Production monitoring, problem-solving and employee training.", start: 21, end: 30 },
  { number: 4, slug: "stage-4-team-leader-supervisor", title: "TEAM LEADER & SUPERVISOR", subtitle: "Staff coordination, leadership and workplace management.", start: 31, end: 40 },
  { number: 5, slug: "stage-5-production-manager", title: "PRODUCTION MANAGER", subtitle: "Production planning, operational efficiency and business reporting.", start: 41, end: 50 }
];
const storagePrefix = "teetalk-meat-processing-lesson-";

function completedLessons() {
  return Array.from({ length: 50 }, (_, i) => i + 1).filter(n =>
    localStorage.getItem(storagePrefix + String(n).padStart(2, "0")) === "complete"
  );
}

function refreshProgress() {
  const completed = completedLessons();
  const overall = document.getElementById("course-progress");
  const overallText = document.getElementById("course-progress-text");
  if (overall) { overall.value = completed.length; overallText.textContent = `${completed.length} of 50 lessons complete`; }

  document.querySelectorAll("[data-stage]").forEach(card => {
    const stage = stages.find(s => s.number === Number(card.dataset.stage));
    const count = completed.filter(n => n >= stage.start && n <= stage.end).length;
    card.querySelector("[data-stage-progress]").value = count;
    card.querySelector("[data-stage-text]").textContent = `${count} of 10 lessons complete`;
  });
}

const grid = document.getElementById("stage-grid");
if (grid) {
  grid.innerHTML = stages.map(stage => `
    <article class="stage-card" data-stage="${stage.number}">
      <div class="stage-topline">
        <span class="stage-number">STAGE ${stage.number}</span>
        <span class="stage-status" data-stage-text>0 of 10 lessons complete</span>
      </div>
      <h3>${stage.title}</h3>
      <p>${stage.subtitle}</p>
      <progress max="10" value="0" data-stage-progress aria-label="Stage ${stage.number} progress"></progress>
      <a class="button-link" href="${stage.slug}/index.html">View 10 lessons</a>
    </article>
  `).join("");
  refreshProgress();
  window.addEventListener("storage", refreshProgress);
}

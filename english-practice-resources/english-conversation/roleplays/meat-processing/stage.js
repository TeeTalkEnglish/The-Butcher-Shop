const stageMatch = location.pathname.match(/stage-(\d)/);
const stageNumber = stageMatch ? Number(stageMatch[1]) : 1;
const stage = stages.find(s => s.number === stageNumber);
const lessonTitles = window.lessonTitles;
if (stage) {
  document.title = `Stage ${stage.number}: ${stage.title}`;
  document.getElementById("stage-eyebrow").textContent = `CAREER STAGE ${stage.number} OF 5`;
  document.getElementById("stage-title").textContent = stage.title;
  document.getElementById("stage-intro").textContent = stage.subtitle;
  const grid = document.getElementById("lesson-grid");
  grid.innerHTML = lessonTitles.slice(stage.start - 1, stage.end).map((title, i) => {
    const number = stage.start + i;
    const id = String(number).padStart(2, "0");
    const complete = localStorage.getItem(storagePrefix + id) === "complete";
    return `<article class="lesson-card"><div class="lesson-meta"><span class="stage-number">LESSON ${number}</span><span>${complete ? "Complete" : "Not started"}</span></div><h3>${title}</h3><p>Practise workplace English through a realistic Australian industry roleplay.</p><a class="button-link" href="lesson-${id}.html">Open lesson</a></article>`;
  }).join("");
  const completeCount = lessonTitles.slice(stage.start - 1, stage.end).filter((_, i) => localStorage.getItem(storagePrefix + String(stage.start + i).padStart(2, "0")) === "complete").length;
  document.getElementById("stage-progress").value = completeCount;
  document.getElementById("stage-progress-text").textContent = `${completeCount} of 10 lessons complete`;
}

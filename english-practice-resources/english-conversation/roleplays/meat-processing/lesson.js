const main = document.getElementById("lesson-main");
const lessonNumber = Number(document.body.dataset.lesson);
const lessonIndex = lessonNumber - 1;
const title = window.lessonTitles[lessonIndex];

function stageForLesson(number) {
  if (number <= 10) return { number: 1, name: "PRODUCTION WORKER", slug: "stage-1-production-worker", role: "Supervisor", worker: "Employee" };
  if (number <= 20) return { number: 2, name: "QUALITY CONTROL & FOOD SAFETY", slug: "stage-2-quality-food-safety", role: "QA Officer", worker: "Quality Technician" };
  if (number <= 30) return { number: 3, name: "SENIOR OPERATOR", slug: "stage-3-senior-operator", role: "Senior Operator", worker: "Team Member" };
  if (number <= 40) return { number: 4, name: "TEAM LEADER & SUPERVISOR", slug: "stage-4-team-leader-supervisor", role: "Production Supervisor", worker: "Team Leader" };
  return { number: 5, name: "PRODUCTION MANAGER", slug: "stage-5-production-manager", role: "Production Manager", worker: "Management Colleague" };
}

const stage = stageForLesson(lessonNumber);
const pad = String(lessonNumber).padStart(2, "0");

const vocabSets = [
["plant","A building where production happens","The plant starts at six o'clock.","plant"], ["workflow","The sequence of production steps","We follow the workflow exactly.","work-flow"], ["carcass","An animal body after slaughter","Check the carcass before it moves forward.","kar-us"], ["deboning","Removing bones from meat","I am responsible for deboning beef.","dee-bon-ing"], ["trimming","Removing unwanted fat or tissue","Please trim only the marked areas.","trim-ing"], ["portioning","Cutting products into set portions","The portioning target is twenty kilograms.","por-shun-ing"], ["grading","Sorting products by standard","The staff are grading the primals.","gray-ding"], ["production line","Equipment and workers making products","The production line needs a reset.","pro-duk-shun line"], ["labelling","Adding information to a package","Check every label before labelling.","lay-bul-ing"], ["dispatch","Sending finished product to storage or customers","Dispatch is scheduled after chilling.","dis-patch"]
];
const stageSets = {
1: [["PPE","Protective clothing and equipment","You must wear the required PPE.","pee pee ee"],["SOP","An approved step-by-step procedure","Follow the SOP for this task.","ess oh pee"],["primal cut","A large primary meat section","Place the primal cuts on the rack.","pry-muhl"],["cold chain","Keeping product at approved temperatures","Protect the cold chain during transfer.","kold chain"],["chilling","Cooling product safely","Chilling starts as soon as packing finishes.","chil-ing"],["traceability","Ability to identify a product's history","Traceability records link the batch to stock.","tray-suh-bil-i-tee"],["yield","Usable product obtained from raw material","We monitor meat yield every shift.","yeeld"],["sanitising","Cleaning and reducing contamination","Sanitising follows the approved method.","san-i-tiz-ing"],["boning room","Room where meat is separated from bone","We use safety equipment in the boning room.","boh-ning room"],["workstation","The area assigned for one task","Keep your workstation clean and organised.","work-stay-shun"]],
2: [["HACCP","A system for managing food safety hazards","The HACCP team reviews this process.","hak-up"],["cross-contamination","Transfer of hazards between products or surfaces","Prevent cross-contamination with separate tools.","cross con-tam-i-nay-shun"],["critical limit","A measurable point that controls a hazard","Report immediately if the limit is outside the approved range.","krit-i-kuhl lim-it"],["foreign material","An unwanted object in product","Stop the line if foreign material is found.","for-in ma-teer-ee-ul"],["non-conforming product","Product that does not meet requirements","Hold the non-conforming product securely.","non kon-for-ming"],["corrective action","Action that brings a process or product back under control","Document the corrective action.","ka-rect-iv ak-shun"],["verification","Checking that a control activity works","Verification is part of the release process.","ver-i-fi-kay-shun"],["allergen","A substance that can trigger an allergic reaction","Check allergen information before labelling.","al-er-juhn"],["temperatures","How hot or cold a product is","Record temperatures at the specified points.","tem-per-a-churs"],["quarantine","Keeping affected product separate until it is assessed","Quarantine the affected pallet.","kwor-an-teen"]],
3: [["bottleneck","A point that slows production","A damaged conveyor is creating a bottleneck.","bot-ul-neck"],["downtime","Time when the line is not producing","Record downtime accurately.","down-time"],["throughput","Amount of product completed in a period","Throughput improved after the change.","throo-put"],["waste","Material that cannot be used as intended","Investigate any unexplained waste.","wayst"],["pre-shift","A briefing before work begins","The pre-shift meeting covers safety and targets.","pree shift"],["handover","Passing work information to the next person","The handover included one open issue.","hand-oh-ver"],["root cause","The main reason a problem occurred","We need to confirm the root cause.","root kawz"],["standard work","Agreed approved way to complete a task","Use the standard work instructions.","stan-dard work"],["process check","Observation that confirms a process is operating correctly","Complete the process check at the set time.","pro-sess check"],["performance","How well work meets targets or standards","Performance is improving this week.","per-for-mans"]],
4: [["delegation","Giving an appropriate task to a team member","Delegation must include clear expectations.","del-i-gay-shun"],["coordination","Organising people and work together","Good coordination prevents line delays.","koh-or-dih-nay-shun"],["feedback","Specific information about work performance","Give feedback calmly and clearly.","feed-back"],["workplace conflict","A disagreement that affects work","Address workplace conflict early.","work-place con-flikt"],["absence","An occasion when an employee does not attend work","Record the absence through the approved process.","ab-sens"],["performance review","A formal discussion about work performance","Prepare examples for the performance review.","per-for-mans ree-view"],["incident investigation","Systematic review of what happened and why","Use the approved incident investigation process.","in-si-dent in-ves-ti-gay-shun"],["customer complaint","Feedback that a customer is unhappy with product or service","Investigate each customer complaint.","kus-tuh-mer kom-playnt"],["action plan","Specific tasks, owners and dates for improvement","The action plan has two owners.","ak-shun plan"],["escalation","Passing a matter to the right higher authority","Escalation is appropriate for serious risk.","es-ka-lay-shun"]],
5: [["production plan","Schedule of volumes, staff and resources","The production plan covers all shifts.","pro-duk-shun plan"],["variance","Difference between actual and planned results","Explain the main variance in the report.","vair-ee-uns"],["cost control","Managing spending while meeting requirements","Cost control does not mean bypassing safety.","cost kon-trol"],["inventory","Stock held for use or sale","Inventory levels are reviewed at close.","in-ven-tor-ee"],["capacity","Maximum output an process can achieve","Check capacity before accepting the order.","kuh-pass-i-tee"],["key performance indicator","A measure of important operational results","Yield is a key performance indicator.","kee per-for-mans in-di-kay-tur"],["audit","A formal assessment of compliance or systems","An audit will verify documented evidence.","aw-dit"],["continuous improvement","Ongoing work to improve processes","Continuous improvement is supported by good data.","kon-tin-yoo-us im-proov-munt"],["forecast","An estimate of future demand or need","The forecast supports labour planning.","for-kast"],["process capability","Ability of a process to meet requirements consistently","Confirm process capability before approval.","pro-sess kay-puh-bil-i-tee"]]
};

function vocabRows() {
  const base = lessonNumber <= 10 ? vocabSets : stageSets[stage.number];
  return base.map(([word, meaning, sentence, pronunciation]) => `
    <tr><td><button class="vocab-word" data-vocab="${word}">${word}</button><button class="speak-button" data-speak="${word}" aria-label="Pronounce ${word}">🔊</button></td><td>${meaning}</td><td>${sentence}</td></tr>
  `).join("");
}

const situationStarts = [
"You are reporting for work in an Australian meat processing plant.",
"You arrive in your designated workplace area at the start of the shift.",
"A supervisor approaches you while production is underway.",
"You are reviewing your daily tasks with a colleague.",
"An issue has been identified during normal operations.",
"The team is preparing to complete an important workplace task.",
"You are taking part in a structured handover.",
"A planned inspection or meeting is about to begin.",
"Your team is responding to a changing production situation.",
"You are communicating with management about an operational matter."
];
const situation = `${situationStarts[(lessonIndex) % situationStarts.length]} Your lesson focus is ${title.toLowerCase()}. The setting is an Australian workplace, and you must communicate clearly, follow approved procedures and seek clarification when needed.`;

const objectives = stage.number === 1
 ? "Understand the instructions, use the correct technical words, ask for help clearly and describe the next safe action."
 : stage.number === 2
 ? "Explain the procedure, report observations accurately, identify risks and document the appropriate follow-up."
 : stage.number === 3
 ? "Give clear instructions, monitor the process, explain an issue and suggest a practical authorised solution."
 : stage.number === 4
 ? "Lead the discussion, coordinate the team, show respectful leadership and agree an action plan."
 : "Analyse the situation, discuss operational priorities, present evidence and propose a responsible improvement.";

const dialogueLines = [
["Student",`Good morning. I am ready to work on ${title.toLowerCase()}.`],
["Teacher",`Good. Before we begin ${title.toLowerCase()}, what is the first thing you need to confirm?`],
["Student","I need to confirm the approved procedure, the task priority and any required checks."],
["Teacher",`Exactly. For lesson ${lessonNumber}, what information has been communicated about ${title.toLowerCase()}?`],
["Student","The team has identified the work area, the product or process, and the expected standard."],
["Teacher","What could happen if we do not follow the approved process?"],
["Student","There could be a safety, quality or production problem. I would pause and seek guidance."],
["Teacher","That is a good approach. Please explain the situation to a coworker."],
["Student","I would describe what I observed, when it happened and which requirement may be affected."],
["Teacher","How would you check that everyone understands?"],
["Student","I would ask the team to repeat the action clearly and confirm the next responsible person."],
["Teacher",`There is an unexpected change while we are handling ${title.toLowerCase()}. How do you respond?`],
["Student","I will stop only as my procedure requires, make the area safe, notify the right person and record the facts."],
["Teacher","Please give me a professional summary of the plan."],
["Student","The plan is to follow the approved process, communicate clearly, monitor the result and escalate any unresolved risk."]
];

const challenges = [
{ title:"Clarify the instruction", situation:`The next task involving ${title.toLowerCase()} is described unclearly.`, objective:"Ask a professional question and confirm the priority, standard and responsible person." },
{ title:"Respond to an unexpected issue", situation:"A coworker or process change introduces a new detail while work is continuing.", objective:"Explain what you observed, recommend a safe next step and identify who should decide." },
{ title:"Coordinate the team", situation:"Production is under time pressure and two people need to share information.", objective:"Give a concise update, clarify roles and suggest how to monitor the outcome." }
];

const professionalPairs = [
["The machine stopped.","The machine has stopped and production has been interrupted."],
["The meat is wrong.","This product does not appear to meet the required specification."],
["There is a problem.","I have identified an issue that needs to be assessed before work continues."],
["Please help.","Could you please check this with me?"],
["I do not understand.","Could you clarify the instruction and show me the approved procedure?"],
["It is late.","The task is behind schedule and may affect the next production stage."],
["We need to tell the boss.","I recommend escalating this matter to the appropriate supervisor."]
];

const questions = [
"What is the main objective in this workplace situation?",
"Which technical terms from this lesson are most important?",
"How should you communicate the issue professionally?",
"What information should you gather before taking action?",
"How would you respond if the supervisor gives you an unexpected instruction?"
];
const answers = [
"The objective is to complete or coordinate the task safely and accurately according to approved workplace procedures.",
"Use the terms that describe the process, product, standard or risk from the vocabulary table in the correct context.",
"State the facts, the impact, the action you recommend and the person who should take responsibility.",
"Gather the time, location, product or equipment involved, expected standard, observed result and any immediate risks.",
"Listen carefully, repeat or paraphrase the instruction, ask for clarification and confirm the next authorised action."
];

main.innerHTML = `
  <section class="lesson-section" id="situation">
    <p class="section-label">SECTION A · WORKPLACE SITUATION</p>
    <h2>${title}</h2>
    <p>${situation}</p>
    <p><strong>Your objective:</strong> ${objectives}</p>
    <p class="caution-note"><strong>Safety reminder:</strong> This lesson teaches workplace communication. Use only approved procedures and perform tasks only after appropriate training, authorisation and supervision.</p>
  </section>
  <section class="lesson-section" id="vocabulary">
    <p class="section-label">SECTION B · INDUSTRY VOCABULARY</p>
    <h2>Key words and phrases</h2>
    <table class="vocab-table"><thead><tr><th>Vocabulary</th><th>Simple definition</th><th>Example sentence</th></tr></thead><tbody>${vocabRows()}</tbody></table>
  </section>
  <section class="lesson-section" id="conversation">
    <p class="section-label">SECTION C · PROFESSIONAL CONVERSATION</p>
    <h2>Natural workplace dialogue</h2>
    <div class="conversation" id="conversation-lines">${dialogueLines.map((line,i)=>`<div class="dialogue-line ${i===0?'visible current':''}" data-line="${i}"><span class="speaker">${line[0]}</span>${line[1]}</div>`).join("")}</div>
  </section>
  <section class="lesson-section" id="roleplay">
    <p class="section-label">SECTION D · INTERACTIVE ROLEPLAY</p>
    <h2>Choose a role and practise</h2>
    <div class="mode-tabs"><button class="nav-button" data-mode="student">Student Mode</button><button class="nav-button secondary" data-mode="teacher">Teacher Mode</button></div>
    <div class="mode-panel active" data-panel="student"><p><strong>Your role:</strong> ${stage.worker}. You are responsible for clear communication and must respond independently.</p><p class="prompt-note" id="student-prompt"><strong>Conversation prompt:</strong> Greet the ${stage.role.toLowerCase()} and confirm the purpose of the conversation.</p></div>
    <div class="mode-panel" data-panel="teacher"><p><strong>Your role:</strong> ${stage.role}. Lead the roleplay and reveal suggested responses only after the student responds.</p><p class="prompt-note" id="teacher-prompt"><strong>Prompt:</strong> Ask for the employee's understanding of the task and the first safe or appropriate action.</p><details><summary>Suggested response</summary><p>The employee should explain the task in sequence, identify the relevant standard and ask for clarification if information is missing.</p></details></div>
    <div class="roleplay-controls"><button class="nav-button" id="reveal-next">Reveal next exchange</button><button class="nav-button secondary" id="restart-conversation">Restart</button></div>
  </section>
  <section class="lesson-section" id="challenges">
    <p class="section-label">SECTION E · WORKPLACE CHALLENGE</p>
    <h2>Respond to three situations</h2>
    <div class="challenge-grid">${challenges.map((c,i)=>`<article class="challenge-card"><h3>Challenge ${i+1}: ${c.title}</h3><p>${c.situation}</p><p><strong>Communication objective:</strong> ${c.objective}</p><p>Explain the problem and suggest an appropriate action.</p></article>`).join("")}</div>
  </section>
  <section class="lesson-section" id="professional">
    <p class="section-label">SECTION F · SPEAK LIKE A PROFESSIONAL</p>
    <h2>Use clear workplace language</h2>
    <div class="comparison-list">${professionalPairs.map(p=>`<div class="comparison-row"><div class="basic"><strong>Basic:</strong> ${p[0]}</div><div class="professional"><strong>Professional:</strong> ${p[1]}</div></div>`).join("")}</div>
  </section>
  <section class="lesson-section" id="assessment">
    <p class="section-label">SECTION G · SPEAKING ASSESSMENT</p>
    <h2>Answer independently</h2>
    <ol>${questions.map(q=>`<li>${q}</li>`).join("")}</ol>
    <details><summary>Teacher-only suggested answers</summary><ol>${answers.map(a=>`<li>${a}</li>`).join("")}</ol></details>
  </section>
  <div class="complete-wrap"><label><input type="checkbox" id="complete-lesson"> Mark this lesson as completed</label></div>
  <nav class="lesson-nav" id="lesson-nav"></nav>
`;

document.getElementById("lesson-stage").textContent = `STAGE ${stage.number} · ${stage.name}`;
document.title = `Lesson ${lessonNumber}: ${title}`;

const currentKey = storagePrefix + pad;
const completeCheckbox = document.getElementById("complete-lesson");
completeCheckbox.checked = localStorage.getItem(currentKey) === "complete";
completeCheckbox.addEventListener("change", () => {
  if (completeCheckbox.checked) localStorage.setItem(currentKey,"complete");
  else localStorage.removeItem(currentKey);
});

document.querySelectorAll("[data-speak]").forEach(button => button.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(button.dataset.speak);
  utterance.lang = "en-AU";
  window.speechSynthesis.speak(utterance);
}));

document.querySelectorAll("[data-vocab]").forEach(button => button.addEventListener("click", () => {
  const row = button.closest("tr");
  const meaning = row.cells[1].textContent;
  alert(`${button.dataset.vocab}: ${meaning}`);
}));

let currentLine = 0;
function updateConversation(index) {
  document.querySelectorAll(".dialogue-line").forEach((line,i) => {
    line.classList.toggle("visible", i <= index);
    line.classList.toggle("current", i === index);
  });
}
document.getElementById("reveal-next").addEventListener("click", () => {
  currentLine = Math.min(currentLine + 1, dialogueLines.length - 1);
  updateConversation(currentLine);
});
document.getElementById("restart-conversation").addEventListener("click", () => { currentLine = 0; updateConversation(0); });
document.querySelectorAll("[data-mode]").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll("[data-mode]").forEach(b=>b.classList.toggle("secondary", b!==button));
  document.querySelectorAll(".mode-panel").forEach(p=>p.classList.toggle("active", p.dataset.panel===button.dataset.mode));
}));

const stageLessonStart = stage.number === 1 ? 1 : stage.number === 2 ? 11 : stage.number === 3 ? 21 : stage.number === 4 ? 31 : 41;
const stageLessonEnd = stageLessonStart + 9;
const prev = lessonNumber > stageLessonStart ? `lesson-${String(lessonNumber-1).padStart(2,"0")}.html` : null;
const next = lessonNumber < stageLessonEnd ? `lesson-${String(lessonNumber+1).padStart(2,"0")}.html` : null;
let prevHref = prev;
let nextHref = next;
if (!prevHref && stage.number > 1) {
  const previousStage = stage.number === 2 ? "stage-1-production-worker" : stage.number === 3 ? "stage-2-quality-food-safety" : stage.number === 4 ? "stage-3-senior-operator" : "stage-4-team-leader-supervisor";
  prevHref = `../${previousStage}/lesson-${String(stageLessonStart-1).padStart(2,"0")}.html`;
}
if (!nextHref && stage.number < 5) {
  const nextStage = stage.number === 1 ? "stage-2-quality-food-safety" : stage.number === 2 ? "stage-3-senior-operator" : stage.number === 3 ? "stage-4-team-leader-supervisor" : "stage-5-production-manager";
  nextHref = `../${nextStage}/lesson-${String(stageLessonEnd+1).padStart(2,"0")}.html`;
}
document.getElementById("lesson-nav").innerHTML = `
  ${prevHref ? `<a class="nav-button secondary" href="${prevHref}">← Previous lesson</a>` : `<a class="nav-button secondary" href="../index.html">← Stage page</a>`}
  <a class="nav-button" href="index.html">Back to stage</a>
  ${nextHref ? `<a class="nav-button" href="${nextHref}">Next lesson →</a>` : `<a class="nav-button" href="../index.html">Back to course</a>`}
`;

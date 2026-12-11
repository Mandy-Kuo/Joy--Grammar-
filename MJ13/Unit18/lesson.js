// MJ13 Unit 18 · Tag questions with have / has, can, will ("…, haven’t you?" / "…, will she?")
// Sources: textbook "Listen and say", "Read and write" (4-panel comic); ACT D1–D4, ACT E, ACT F; Unit 18 Quiz (C, D, E).
// Quiz practice keeps only the Quiz's multiple-choice items and the writing parts (no listening, no word spelling).
// Roles: v = helping verb in the statement, k = the tag, s = helping verb in the short answer, g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
// item.beforeGap = blanks in the dialogue line above (item.before). item.dialog = [[line, gaps], …] for the comic panels.
// The comic kids have no names in the book; the site labels them "Boy" and "Girl".
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "g:You|v:have|g:selected a topic,|k:haven’t you?",
  "g:Yes, I|s:have.|g:/ No, I|s:haven’t.",
  "g:He|v:hasn’t|g:corrected the error,|k:has he?",
  "g:Yes, he|s:has.|g:/ No, he|s:hasn’t.",
  "g:We|v:can|g:do some research,|k:can’t we?",
  "g:Yes, we|s:can.|g:/ No, we|s:can’t.",
  "g:She|v:won’t|g:complete the project today,|k:will she?",
  "g:Yes, she|s:will.|g:/ No, she|s:won’t."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"g:Tag questions with|v:have / has, can, will", legend:true, rows:[
  {label:"<b class='v'>positive</b> → <b class='k'>negative tag</b>", ex:"g:You|v:have|g:selected a topic,|k:haven’t you?"},
  {label:"<b class='v'>negative</b> → <b class='k'>positive tag</b>", ex:"g:He|v:hasn’t|g:corrected the error,|k:has he?"},
  {label:"Same helping verb<br><i>can → can’t · will → won’t</i>", ex:"g:We|v:can|g:do some research,|k:can’t we?"},
  {label:"The tag uses a pronoun<br><i>your dad → he · the scientists → they</i>", ex:"g:Your dad|v:will|g:pick you up,|k:won’t he?"},
  {label:"<b class='v'>It’s been</b> = It <b class='v'>has</b> been", ex:"g:It’s been a long time,|k:hasn’t it?"}
 ]},

 {type:"rule", phase:"Concept", title:"g:Short answers", legend:true, rows:[
  {label:"Yes → <b class='s'>have / has / can / will</b>", ex:"g:Yes, I|s:have.|g:/ Yes, we|s:can."},
  {label:"No → <b class='s'>haven’t / hasn’t / can’t / won’t</b>", ex:"g:No, he|s:hasn’t.|g:/ No, she|s:won’t."},
  {label:"<i>She won’t complete the project today, will she?</i><br>She WILL complete it →", ex:"g:Yes, she|s:will."},
  {label:"She will NOT complete it →", ex:"g:No, she|s:won’t."}
 ]},

 {type:"practice", phase:"Concept", title:"g:Make the|k:tag", noFull:true, items:[
  {a:"g:You|v:have|g:finished,|k:haven’t you?", gap:[3,4]},
  {a:"g:She|v:has|g:left,|k:hasn’t she?", gap:[3,4]},
  {a:"g:Tom|v:can|g:swim,|k:can’t he?", gap:[3,4]},
  {a:"g:They|v:will|g:come,|k:won’t they?", gap:[3,4]},
  {a:"g:He|v:hasn’t|g:eaten,|k:has he?", gap:[3,4]},
  {a:"g:We|v:can’t|g:go,|k:can we?", gap:[3,4]},
  {a:"g:Amy|v:won’t|g:be late,|k:will she?", gap:[4,5]},
  {a:"g:The kids|v:haven’t|g:slept,|k:have they?", gap:[4,5]}
 ]},

 // Textbook "Read and write": the 4-panel comic, blanks as printed.
 {type:"model", phase:"Practice · Read and write", title:"Read and write", art:"comic1", who:"Panel 1", lines:[
  "g:Boy: I’ve completed my project.",
  "g:Girl: Really? I haven’t started yet."
 ]},
 {type:"practice", phase:"Practice · Read and write", title:"Read and write", art:"comic2", who:"Panel 2", noFull:true, dialog:[
  ["g:Boy: You|v:have|g:selected a topic,|k:haven’t you?", [6]],
  ["g:Girl: No, I|s:haven’t.|g:You|v:will|g:help me,|k:won’t you?", [8]],
  ["g:Boy: Of course, I|s:will.", [4]]
 ]},
 {type:"practice", phase:"Practice · Read and write", title:"Read and write", art:"comic3", who:"Panel 3", noFull:true, dialog:[
  ["g:Girl: I have an idea. We|v:can|g:try it out now,|k:can’t we?", [11]],
  ["g:Boy: Sure, we|s:can.", [2,3]]
 ]},
 {type:"practice", phase:"Practice · Read and write", title:"Read and write", art:"comic4", who:"Panel 4", boom:"Boom!", noFull:true, dialog:[
  ["g:Boy: You|v:haven’t|g:done any research for your project yet,|k:have you?", [10]],
  ["g:Girl: No, I|s:haven’t.|g:Sorry.", [1,3]]
 ]},

 // ACT D1–D4 as printed.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"g:Zack: Your dad|v:will|g:pick you up at the airport,|k:won’t he?", after:"g:Tina: No. I will go home by metro.",
   gap:[11], choices:["you","he","I","we"], correct:"he", choiceRole:"k", note:"your dad → he"},
  {a:"g:Chris: Jenny|v:can’t|g:swim,|k:can she?", after:"g:Pat: No. She has never learned to swim.",
   gap:[4], choices:["can","does","can’t","doesn’t"], correct:"can", choiceRole:"k", note:"can’t → can"},
  {a:"g:Gina: You|v:haven’t|g:completed your project,|k:have you?", after:"g:Vic: No. I’ll finish it this weekend.",
   gap:[6,7], choices:["has it","will it","have you","will you"], correct:"have you", choiceRole:"k", note:"You haven’t … → have you?"},
  {a:"g:Sara: It’s been a long time since we last saw each other,|k:hasn’t it?", after:"g:Leo: Yes. Ten years have passed.",
   gap:[12,13], choices:["isn’t it","hasn’t it","aren’t we","haven’t we"], correct:"hasn’t it", choiceRole:"k", note:"It’s been = It has been → hasn’t it?"}
 ]},

 // ACT E as printed.
 {type:"practice", phase:"Practice", title:"Complete the tag question", noFull:true, items:[
  {cue:"Example", a:"g:The image of the army|v:can|g:be found online,|k:can’t it?", gap:[]},
  {a:"g:The scientists|v:haven’t|g:completed their research,|k:have they?", gap:[6,7]},
  {a:"g:You|v:will|g:try out the reading tips in the future,|k:won’t you?", gap:[10,11]}
 ]},

 // ACT F1–F3 as printed (the whole answer line is the answer).
 {type:"practice", phase:"Practice", title:"Look and answer", art:"speech", who:"Mr. Hill", noFull:true,
  before:"g:Mr. Hill|v:will|g:give a speech,|k:won’t he?", a:"g:Yes, he|s:will.", gap:[0,1,2]},
 {type:"practice", phase:"Practice", title:"Look and answer", art:"waves", who:"People", noFull:true,
  before:"g:People|v:can|g:swim at the beach,|k:can’t they?", a:"g:No, they|s:can’t.", gap:[0,1,2]},
 {type:"practice", phase:"Practice", title:"Look and answer", art:"suitcase", who:"The baggage", noFull:true,
  before:"g:The baggage|v:hasn’t|g:been packed,|k:has it?", a:"g:No, it|s:hasn’t.", gap:[0,1,2]},

 // Quiz practice: the Unit 18 Quiz C1–C3 (multiple choice), D1–D3 and E1–E2 as printed.
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"g:You|v:will|g:design the building,|k:won’t you?",
   gap:[5], choices:["won’t","can’t","wouldn’t","couldn’t"], correct:"won’t", choiceRole:"k", note:"will → won’t"},
  {a:"g:Kate|v:can’t|g:drive a car,|k:can she?",
   gap:[5], choices:["has","will","can","does"], correct:"can", choiceRole:"k", note:"can’t → can"},
  {a:"g:Your parents|v:haven’t|g:seen your report card,|k:have they?",
   gap:[7,8], choices:["have you","have they","don’t you","don’t they"], correct:"have they", choiceRole:"k", note:"your parents → they"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Complete the tag question", noFull:true, items:[
  {a:"g:Mr. Jackson|v:will|g:take over the flower shop,|k:won’t he?", gap:[8,9]},
  {a:"g:Your sister still|v:can’t|g:decide on a drawing topic,|k:can she?", gap:[9,10]},
  {a:"g:The grocery store|v:has|g:been closed for three weeks,|k:hasn’t it?", gap:[9,10]}
 ]},
 {type:"write", phase:"Quiz practice · Look and answer", title:"g:The girl|v:hasn’t|g:completed her homework,|k:has she?", art:"quizhomework", who:"The girl",
  a:"g:No, she|s:hasn’t|g:(completed her homework yet)."},
 {type:"write", phase:"Quiz practice · Look and answer", title:"g:The student|v:will|g:do some research at two o’clock,|k:won’t he?", art:"quizresearch", who:"The student", time:"two o’clock",
  a:"g:No, he|s:won’t|g:(do some research at two o’clock)."},

 // Closure: new pictures, new questions in the same pattern.
 {type:"write", phase:"Closure · Answer the question", title:"g:Lily|v:can|g:play the piano,|k:can’t she?", art:"piano", who:"Lily",
  a:"g:Yes, she|s:can."},
 {type:"write", phase:"Closure · Answer the question", title:"g:Dad|v:hasn’t|g:washed the dishes,|k:has he?", art:"dishes", who:"Dad",
  a:"g:Yes, he|s:has."}
];
const $ = id => document.getElementById(id);
const letters = "ABCD";
let page = pageFromLink();
let itemIndex = 0;
let full = false;
let shown = false;
let selected = null;

function pageFromLink() {
 const match = /^#page-(\d+)$/.exec(location.hash);
 const number = match ? Number(match[1]) : 1;
 return number >= 1 && number <= slides.length ? number - 1 : 0;
}

function sentenceParts(source, gaps = [], fills = []) {
 let position = 0;
 return source.split("|").map(part => {
  const marked = /^[svkg]:/.test(part);
  const role = marked ? part[0] : "";
  const words = (marked ? part.slice(2) : part).split(" ");
  const content = words.map(word => {
   const at = position++;
   if (fills.includes(at)) { const e = word.match(/[.?,!]$/)?.[0] || ""; return '<span class="fill">' + word.slice(0, word.length - e.length) + '</span>' + e; }
   if (!gaps.includes(at)) return word;
   const end = word.match(/[.?,!]$/)?.[0] || "";
   const width = Math.max(2.2, (word.length - end.length) * 0.58);
   return '<span class="blank" aria-label="blank" style="width:' + width + 'em"></span>' + end;
  }).join(" ");
  return '<span class="' + role + '">' + content + '</span>';
 }).join(" ");
}

function sentence(source, gaps) {
 return '<div class="sentence">' + sentenceParts(source, gaps) + '</div>';
}

function legend() {
 return '<div class="legend" aria-label="Colour key">'
  + '<span class="v">■ have / has / can / will</span><span class="k">■ tag</span><span class="s">■ short answer</span></div>';
}

function makeButton(id, label, onClick) {
 const button = document.createElement("button");
 button.type = "button";
 button.id = id;
 button.textContent = label;
 button.onclick = onClick;
 return button;
}

function resetExercise() {
 full = false;
 shown = false;
 selected = null;
}

function showQuestionPicker(items) {
 const picker = $("question-picker");
 picker.replaceChildren();
 picker.hidden = !items;
 if (!items) return;

 const label = document.createElement("span");
 label.textContent = "Question";
 picker.append(label);
 items.forEach((_, index) => {
  const id = "question-" + (index + 1);
  const button = makeButton(id, String(index + 1), () => {
   if (index === itemIndex) return;
   itemIndex = index;
   resetExercise();
   render();
   $(id).focus({preventScroll:true});
  });
  button.setAttribute("aria-label", "Question " + (index + 1) + " of " + items.length);
  button.setAttribute("aria-pressed", String(index === itemIndex));
  picker.append(button);
 });
}

function showChoices(item) {
 const options = document.createElement("div");
 options.className = "option-grid";
 options.setAttribute("role", "group");
 options.setAttribute("aria-label", "Answer choices");
 item.choices.forEach((choice, index) => {
  const id = "option-" + letters[index];
  const button = makeButton(id, "", () => {
   selected = choice;
   shown = false;
   render();
   $(id).focus({preventScroll:true});
  });
  button.className = "option";
  button.setAttribute("aria-pressed", String(selected === choice));
  let mark = "";
  if (shown && choice === item.correct) { button.classList.add("correct"); mark = '<span class="mark">✓</span>'; }
  else if (shown && choice === selected) { button.classList.add("wrong"); mark = '<span class="mark">✗</span>'; }
  button.innerHTML = '<span class="letter">' + letters[index] + '</span><span class="' + item.choiceRole + '">' + choice + '</span>' + mark;
  options.append(button);
 });
 $("task").append(options);
}

function renderPractice(slide, item) {
 const bank = item.words
  ? '<div class="choices">' + item.words.map(word => '<span class="chip">' + word + '</span>').join("") + '</div>'
  : "";
 const line = '<div class="long" aria-label="Full sentence answer line"></div>';
 if (item.dialog) { $("task").innerHTML = '<div class="dialog">' + item.dialog.map(([l, g]) => '<div class="sentence">' + sentenceParts(l, shown ? [] : g, shown ? g : []) + '</div>').join("") + '</div>'; return; }
 $("task").innerHTML = full ? line : bank + (item.before && !full ? sentence(item.before, item.beforeGap) : "") + (item.noSentence ? "" : sentence(item.a, item.gap));
 if (item.after) $("task").insertAdjacentHTML("beforeend", sentence(item.after));
 if (item.choices && !full) showChoices(item);
 if (slide.noFull || item.choices) return;

 $("actions").append(makeButton("mode", full ? "Back to blanks" : "Say the whole sentence", () => {
  full = !full;
  shown = false;
  render();
  $("mode").focus({preventScroll:true});
 }));
}

function renderRule(slide) {
 $("task").innerHTML = (slide.legend ? legend() : "") + '<div class="rule">' + slide.rows.map(row =>
  '<div class="rule-row"><div class="rule-label">' + row.label + '</div>' + sentence(row.ex) + '</div>'
 ).join("") + '</div>';
}

function render() {
 const slide = slides[page];
 const item = slide.items ? slide.items[itemIndex] : slide;
 $("title").innerHTML = sentenceParts(slide.title);
 $("phase").textContent = slide.phase;
 $("count").textContent = (page + 1) + " / " + slides.length;
 $("bar").style.width = (100 * (page + 1) / slides.length) + "%";

 $("card").classList.toggle("text-only", !slide.art);
 $("card").classList.toggle("plain-visual", !!slide.plain);
 $("visual").innerHTML = slide.art
  ? (slide.sign ? '<span class="shop-sign">' + slide.sign + '</span>' : '')
    + (slide.boom ? '<span class="boom">' + slide.boom + '</span>' : '')
    + '<img alt="' + slide.who + '" src="art/' + slide.art + '.jpg?v=1"><b>' + slide.who + '</b>'
    + (slide.time ? '<small>' + slide.time + '</small>' : '')
  : "";
 showQuestionPicker(slide.items);
 $("cue").innerHTML = item.cue ? '<div class="cue-text">' + item.cue + '</div>' : "";
 $("actions").replaceChildren();

 if (slide.type === "model") {
  $("task").innerHTML = (slide.legend ? legend() : "")
   + (slide.lines ? slide.lines.map(l => sentence(l)).join("") : sentence(item.a));
 } else if (slide.type === "rule") {
  renderRule(slide);
 } else if (slide.type === "write") {
  $("task").innerHTML = '<div class="long" aria-label="Full sentence answer line"></div>';
 } else {
  renderPractice(slide, item);
 }

 const answer = $("answer");
 answer.hidden = !shown || !!item.dialog;
 answer.replaceChildren();
 if (shown) {
  if (item.choices) {
   const letter = document.createElement("b");
   letter.className = "answer-letter";
   letter.textContent = letters[item.choices.indexOf(item.correct)] + ". " + item.correct;
   answer.append(letter);
  }
  if (item.before) answer.insertAdjacentHTML("beforeend", sentence(item.before));
  if (!item.dialog) answer.insertAdjacentHTML("beforeend", sentence(item.a));
  if (item.after) answer.insertAdjacentHTML("beforeend", sentence(item.after));
  if (item.note) answer.insertAdjacentHTML("beforeend", '<div class="cue-text">' + item.note + '</div>');
 }
 if (slide.type === "practice" || slide.type === "write") {
  const button = makeButton("show", shown ? "Hide Answer" : "Show Answer", () => {
   shown = !shown;
   render();
   $("show").focus({preventScroll:true});
  });
  button.setAttribute("aria-expanded", String(shown));
  button.setAttribute("aria-controls", "answer");
  $("actions").append(button);
 }
 $("back").disabled = page === 0;
 $("next").disabled = page === slides.length - 1;
}

function openPage(index) {
 if (index < 0 || index >= slides.length) return;
 page = index;
 itemIndex = 0;
 resetExercise();
 render();
 window.scrollTo(0, 0);
}

function go(delta) {
 const next = page + delta;
 if (next < 0 || next >= slides.length) return;
 openPage(next);
 history.replaceState(null, "", "#page-" + (page + 1));
}

$("back").onclick = () => go(-1);
$("next").onclick = () => go(1);
window.addEventListener("hashchange", () => openPage(pageFromLink()));
document.addEventListener("keydown", event => {
 if (event.altKey || event.ctrlKey || event.metaKey) return;
 if (event.key === "ArrowRight") go(1);
 if (event.key === "ArrowLeft") go(-1);
});
render();

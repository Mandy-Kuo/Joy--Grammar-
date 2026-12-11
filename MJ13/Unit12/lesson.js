// MJ13 Unit 12 · borrow … from / lend … to / lend someone something
// Sources: textbook "Listen and say", "Look and say", "Look and write"; ACT D1–D4, ACT E, ACT F; Unit 12 Quiz (C, D; A pictures for closure).
// Quiz practice keeps only the Quiz's multiple-choice items and the writing part (no listening, no word spelling).
// Roles: v = borrow / lend, k = something (the thing), s = from / to, g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
// alt = the book's second answer, shown under the first one.
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "g:Mary|v:borrowed|k:some change|s:from|g:Dave.",
  "g:Dave|v:lent|k:some change|s:to|g:Mary.",
  "g:Dave|v:lent|g:Mary|k:some change."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"v:borrow|g:… from ·|v:lend|g:… to", legend:true, rows:[
  {label:"<b class='v'>borrow</b> = get something from someone", ex:"g:Mary|v:borrowed|k:some change|s:from|g:Dave."},
  {label:"<b class='v'>lend</b> = give something to someone", ex:"g:Dave|v:lent|k:some change|s:to|g:Mary."},
  {label:"<b class='v'>lend</b> + someone + something (no <i>to</i>)", ex:"g:Dave|v:lent|g:Mary|k:some change."},
  {label:"Past: <b class='v'>borrow → borrowed</b> · <b class='v'>lend → lent</b>", ex:"g:Mary|v:borrowed|g:… ·|g:Dave|v:lent|g:…"}
 ]},

 {type:"rule", phase:"Concept", title:"v:borrow|g:↔|v:lend", rows:[
  {label:"A borrowed … from B", ex:"g:Luke|v:borrowed|k:a hammer|s:from|g:Bob."},
  {label:"→ B lent … to A", ex:"g:Bob|v:lent|k:a hammer|s:to|g:Luke."},
  {label:"→ B lent A …", ex:"g:Bob|v:lent|g:Luke|k:a hammer."},
  {label:"I borrowed the shirt from Dad. →", ex:"g:Dad|v:lent|k:the shirt|s:to|g:me."}
 ]},

 {type:"practice", phase:"Concept", title:"v:borrow|g:↔|v:lend", noFull:true, items:[
  {a:"g:borrow →|v:borrowed", gap:[2]},
  {a:"g:lend →|v:lent", gap:[2]},
  {a:"g:I borrowed it from you. →|g:You|v:lent|k:it|s:to|g:me.", gap:[7,9,10]},
  {a:"g:We borrowed it from them. →|g:They|v:lent|k:it|s:to|g:us.", gap:[7,9,10]},
  {a:"g:She lent it to him. →|g:He|v:borrowed|k:it|s:from|g:her.", gap:[7,9,10]},
  {a:"g:They lent it to me. →|g:I|v:borrowed|k:it|s:from|g:them.", gap:[7,9,10]}
 ]},

 // Textbook "Look and say" 1–2.
 {type:"model", phase:"Teacher model", title:"Look and say", art:"change", who:"The girl · The man",
  cue:"What did the girl borrow from the man? (some change)", a:"g:She|v:borrowed|k:some change|g:(from the man)."},
 {type:"write", phase:"Practice", title:"Look and say", art:"ladder", who:"Mr. Johnson · Mrs. Green",
  cue:"What did Mr. Johnson lend to Mrs. Green? (a ladder)", a:"g:He|v:lent|k:a ladder|s:to|g:Mrs. Green.", alt:"g:He|v:lent|g:Mrs. Green|k:a ladder."},

 // Textbook "Look and write" 1–3.
 {type:"practice", phase:"Practice", title:"Look and write", art:"hammer", who:"Bob (green) · Luke (blue)",
  cue:"Luke borrowed a hammer from Bob.", a:"g:Bob|v:lent|k:a hammer|s:to|g:Luke.", gap:[1,4]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"tape", who:"The girl · The boy",
  cue:"The girl lent the boy some tape.", a:"g:The boy|v:borrowed|k:some tape|s:from|g:the girl.", gap:[2,5]},
 {type:"write", phase:"Practice", title:"Look and write", art:"stepladder", who:"John · The worker",
  cue:"John borrowed a ladder from the worker.", a:"g:The worker|v:lent|k:a ladder|s:to|g:John.", alt:"g:The worker|v:lent|g:John|k:a ladder."},

 // ACT D1–D4 as printed, plus a new item.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"g:Mary had nothing nice to wear to the party, so she|v:borrowed|k:a dress|s:from|g:her sister.",
   gap:[14], choices:["to","on","at","from"], correct:"from", choiceRole:"s", note:"borrow + something + from + someone"},
  {a:"g:Leah: Can you|v:lend|k:your hammer|s:to|g:me, Max? Mine is broken.", after:"g:Max: Sure. Here you go.",
   gap:[6], choices:["×","to","from","of"], correct:"to", choiceRole:"s", note:"lend + something + to + someone"},
  {a:"g:Alex: Don’t|v:lend|k:money|s:to|g:Josh. He won’t give it back.", after:"g:Zoe: Okay. Thanks for telling me.",
   gap:[2,3,4], choices:["lend money to","tell your reason to","borrow $1,000 from","keep the change from"], correct:"lend money to", choiceRole:"g", note:"lend + something + to + someone"},
  {a:"g:Sally: I’m Sally Black. How do you do?", after:"g:Kate: I’m Kate Smith. Nice to meet you.",
   gap:[4,5,6,7], choices:["How do you do?","What are you doing?","How have you been?","What have you done?"], correct:"How do you do?", choiceRole:"g"},
  {a:"g:Tina|v:lent|k:her bike|s:to|g:her friend yesterday.",
   gap:[1], choices:["borrowed","lent","borrows","lends"], correct:"lent", choiceRole:"v", note:"lend + something + to + someone · lend → lent"}
 ]},

 // ACT E as printed.
 {type:"practice", phase:"Practice", title:"Rewrite the sentence with “lend.”", items:[
  {cue:"I borrowed the shirt from Dad. (Example)", a:"g:Dad|v:lent|k:the shirt|s:to|g:me.", gap:[]},
  {cue:"Joe will borrow money from Debbie.", a:"g:Debbie will|v:lend|k:money|s:to|g:Joe.", gap:[2,3,4]},
  {cue:"The housewife borrowed a flashlight from Mrs. Green.", a:"g:Mrs. Green|v:lent|g:the housewife|k:a flashlight.", alt:"g:Mrs. Green|v:lent|k:a flashlight|s:to|g:the housewife.", gap:[2,3,4,5,6]}
 ]},

 // ACT F as printed.
 {type:"practice", phase:"Practice", title:"Unscramble the sentence", items:[
  {words:["you","Can","us","lend","a hammer","?"],
   a:"g:Can you|v:lend|g:us|k:a hammer?", gap:[0,1,2,3,4,5]},
  {words:["me","the tent","Emma","borrowed","from","."],
   a:"g:Emma|v:borrowed|k:the tent|s:from|g:me.", gap:[0,1,2,3,4,5]},
  {words:["Kevin","lend","our neighbors","is going to","a ladder","to","."],
   a:"g:Kevin is going to|v:lend|k:a ladder|s:to|g:our neighbors.", gap:[0,1,2,3,4,5,6,7,8,9]}
 ]},

 // Quiz practice: the Unit 12 Quiz C1–C3 (multiple choice) and D (rewrite) as printed.
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"g:David’s sister|v:lent|k:a dictionary|s:to|g:me.",
   gap:[5], choices:["at","from","of","to"], correct:"to", choiceRole:"s", note:"lend + something + to + someone"},
  {a:"g:Sam|v:borrowed|k:some batteries|s:from|g:me. He needs them for his flashlight.",
   gap:[1], choices:["lent","borrowed","gave","flowed"], correct:"borrowed", choiceRole:"v", note:"borrow + something + from + someone"},
  {a:"g:Nick: Can I|v:borrow|k:your phone?|g:I left mine at home, but I need to call my mom.", after:"g:Vicky: Sure. Here you are.",
   gap:[3,4,5], choices:["borrow your phone","sell my silver phone","have your phone number","lend my phone to you"], correct:"borrow your phone", choiceRole:"g"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Rewrite the sentence with “borrow” or “lend.”", items:[
  {cue:"Lily lent two chairs to her neighbor. (borrow) (Example)", a:"g:Lily’s neighbor|v:borrowed|k:two chairs|s:from|g:Lily.", gap:[]},
  {cue:"Mandy borrowed a coat from her sister. (lend)", a:"g:Mandy’s sister|v:lent|k:a coat|s:to|g:Mandy.", alt:"g:Mandy’s sister|v:lent|g:Mandy|k:a coat.", gap:[0,1,2,3,4,5,6]},
  {cue:"Joe lent the tape to me. (borrow)", a:"g:I|v:borrowed|k:the tape|s:from|g:Joe.", gap:[0,1,2,3,4,5]},
  {cue:"Sandy borrowed a hammer from Henry. (lend)", a:"g:Henry|v:lent|k:a hammer|s:to|g:Sandy.", alt:"g:Henry|v:lent|g:Sandy|k:a hammer.", gap:[0,1,2,3,4,5]},
  {cue:"Doris lent us some batteries. (borrow)", a:"g:We|v:borrowed|k:some batteries|s:from|g:Doris.", gap:[0,1,2,3,4,5]}
 ]},

 // Closure: Quiz A pictures, new questions in the same pattern.
 {type:"write", phase:"Closure · Answer the question", title:"g:What did the boy borrow from the girl?", art:"busmoney", who:"The boy · The girl",
  cue:"(some change)", a:"g:He|v:borrowed|k:some change|s:from|g:the girl."},
 {type:"write", phase:"Closure · Answer the question", title:"g:What did Mr. Lee lend to the painter?", art:"painter", who:"The painter",
  cue:"The painter borrowed a ladder from Mr. Lee.", a:"g:He|v:lent|k:a ladder|s:to|g:the painter.", alt:"g:He|v:lent|g:the painter|k:a ladder."}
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

function sentenceParts(source, gaps = []) {
 let position = 0;
 return source.split("|").map(part => {
  const marked = /^[svkg]:/.test(part);
  const role = marked ? part[0] : "";
  const words = (marked ? part.slice(2) : part).split(" ");
  const content = words.map(word => {
   if (!gaps.includes(position++)) return word;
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
  + '<span class="v">■ borrow / lend</span><span class="k">■ something</span><span class="s">■ from / to</span></div>';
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
 $("task").innerHTML = full ? line : bank + (item.noSentence ? "" : sentence(item.a, item.gap));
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
 answer.hidden = !shown;
 answer.replaceChildren();
 if (shown) {
  if (item.choices) {
   const letter = document.createElement("b");
   letter.className = "answer-letter";
   letter.textContent = letters[item.choices.indexOf(item.correct)] + ". " + item.correct;
   answer.append(letter);
  }
  answer.insertAdjacentHTML("beforeend", sentence(item.a));
  if (item.alt) answer.insertAdjacentHTML("beforeend", sentence(item.alt));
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

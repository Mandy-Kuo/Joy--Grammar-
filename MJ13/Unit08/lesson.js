// MJ13 Unit 8 · should / must + be + p.p. (passive voice with should and must)
// Sources: textbook "Listen and say", "Look and say", "Look and write"; ACT E1–E3, ACT F; Unit 8 Quiz (C, D).
// Quiz practice keeps only the Quiz's multiple-choice items and the final writing part (no listening, no word spelling).
// Roles: s = the thing (new subject), v = should / must + be + p.p., k = by + who, g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "s:Go-bags|v:should be packed|k:(by everyone).",
  "s:Extra batteries|v:must be bought|k:(by Emma)|g:today."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"v:should / must + be + p.p.", legend:true, rows:[
  {label:"<b class='v'>should + be + p.p.</b> = it’s a good idea", ex:"s:Go-bags|v:should be packed|k:by everyone."},
  {label:"<b class='v'>must + be + p.p.</b> = it’s a rule · it’s necessary", ex:"s:Ken’s test paper|v:must be signed|k:by his parent."},
  {label:"<b class='v'>must not (mustn’t) + be + p.p.</b> = don’t do it", ex:"s:The bowl|v:must not be put|g:into the microwave oven."}
 ]},

 {type:"rule", phase:"Concept", title:"g:will · can · should · must →|v:be + p.p.", rows:[
  {label:"Always <b class='v'>be + p.p.</b> after them &nbsp;(✗ should is packed · ✗ must packed)", ex:"s:Flashlights|v:must be prepared."},
  {label:"<b class='k'>by everyone / us / them</b> can be left out", ex:"s:Shoes|v:should be taken off."},
  {label:"take off · take care of → keep the little words", ex:"s:The wound|v:must be taken care of|k:by the doctor."}
 ]},

 {type:"practice", phase:"Concept", title:"v:should / must + be + p.p.", noFull:true, items:[
  {a:"should check →|v:should be checked", gap:[3,4,5]},
  {a:"should buy →|v:should be bought", gap:[3,4,5]},
  {a:"must prepare →|v:must be prepared", gap:[3,4,5]},
  {a:"should send →|v:should be sent", gap:[3,4,5]},
  {a:"must sign →|v:must be signed", gap:[3,4,5]},
  {a:"must clean →|v:must be cleaned", gap:[3,4,5]},
  {a:"should wash →|v:should be washed", gap:[3,4,5]},
  {a:"should recycle →|v:should be recycled", gap:[3,4,5]},
  {a:"should take off →|v:should be taken off", gap:[4,5,6,7]},
  {a:"must not put →|v:must not be put", gap:[4,5,6,7]}
 ]},

 // Textbook "Look and say" 1–3.
 {type:"model", phase:"Speaking", title:"Look and say", art:"gobags", who:"Before a typhoon comes …",
  cue:"go-bags / should / check", a:"g:Before a typhoon comes,|s:go-bags|v:should be checked."},
 {type:"practice", phase:"Speaking", title:"Look and say", art:"food", who:"Before a typhoon comes …",
  cue:"food / should / buy", a:"g:Before a typhoon comes,|s:food|v:should be bought.", gap:[5,6,7]},
 {type:"practice", phase:"Speaking", title:"Look and say", art:"flashlights", who:"Before a typhoon comes …",
  cue:"flashlights / must / prepare", a:"g:Before a typhoon comes,|s:flashlights|v:must be prepared.", gap:[4,5,6,7]},

 // Textbook "Look and write" 1–5.
 {type:"model", phase:"Teacher model", title:"Look and write", art:"worker", who:"The worker",
  cue:"the worker / should / send to the hospital", a:"s:The worker|v:should be sent|g:to the hospital."},
 {type:"practice", phase:"Practice", title:"Look and write", art:"testpaper", who:"Ken’s test paper",
  cue:"Ken’s test paper / must / sign / his parent", a:"s:Ken’s test paper|v:must be signed|k:by his parent.", gap:[3,4,5,6]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"shoes", who:"Shoes",
  cue:"shoes / should / take off", a:"s:Shoes|v:should be taken off.", gap:[1,2,3,4]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"wound", who:"The school nurse",
  cue:"the wound on the boy’s shoulder / must / clean / the school nurse", a:"s:The wound on the boy’s shoulder|v:must be cleaned|k:by the school nurse.", gap:[6,7,8,9,10,11,12]},
 {type:"write", phase:"Practice", title:"Look and write", art:"bowl", who:"The bowl",
  cue:"the bowl / must not / put into the microwave oven", a:"s:The bowl|v:must not be put|g:into the microwave oven."},

 // ACT E1–E3 as printed, plus a new item.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"g:The boy hurt his back seriously.|s:He|v:should be seen|k:by a doctor|g:right away.",
   gap:[9], choices:["see","saw","seen","seeing"], correct:"seen", choiceRole:"v"},
  {a:"s:Everything in the cart|v:should be paid|g:for before you leave the store.",
   gap:[4,5], choices:["×","be","has","should be"], correct:"should be", choiceRole:"v"},
  {a:"g:Neil: Could I send you the report next Monday? Amy: No.|s:It|v:must be handed in|g:this week. I’m on vacation next week.",
   gap:[12,13,14,15], choices:["will hand in","is handing in","must be handed in","shouldn’t be handed in"], correct:"must be handed in", choiceRole:"v"},
  {a:"s:The windows|v:should be closed|g:before the typhoon comes.",
   gap:[2,3], choices:["should","should be","should have","are"], correct:"should be", choiceRole:"v"}
 ]},

 // ACT F as printed.
 {type:"practice", phase:"Practice", title:"Complete the sentence in passive voice", items:[
  {cue:"the seat belt / must / fasten / Nick (Example)", a:"s:The seat belt|v:must be fastened|k:by Nick.", gap:[]},
  {cue:"this pair of jeans / should / wash", a:"s:This pair of jeans|v:should be washed.", gap:[5,6]},
  {cue:"the batteries / should / recycle", a:"s:The batteries|v:should be recycled.", gap:[2,3,4]},
  {cue:"cellphones / must not / use (when you drive)", a:"s:Cellphones|v:must not be used|g:when you drive.", gap:[0,1,2,3,4],
   note:"Another answer: Cellphones mustn’t be used when you drive."},
  {cue:"the wound / must / take care of / the doctor", a:"s:The wound|v:must be taken care of|k:by the doctor.", gap:[0,1,2,3,4,5,6,7,8,9]}
 ]},

 // Quiz practice: the Unit 8 Quiz C1–C3 (multiple choice) and D (complete in passive voice) as printed.
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"g:It’s hot today.|s:The food|v:should be put|g:in the refrigerator.",
   gap:[5,6], choices:["put","putting","be put","have put"], correct:"be put", choiceRole:"v"},
  {a:"s:The seat belt|v:must be fastened|g:before the plane starts flying.",
   gap:[3,4], choices:["must","must be","should","should have"], correct:"must be", choiceRole:"v"},
  {cue:"Ted: What caused the big fire?<br>Ken: ______", a:"g:Vic forgot to turn off the stove.", gap:[0,1,2,3,4,5,6], noSentence:true,
   choices:["The fire was not very serious.","Mom was in the house then.","Vic forgot to turn off the stove.","No one has called the fire station yet."], correct:"Vic forgot to turn off the stove.", choiceRole:"g"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Complete the sentence in passive voice", items:[
  {cue:"the dog / should / feed / Leo (Example)", a:"s:The dog|v:should be fed|k:by Leo.", gap:[]},
  {cue:"the trash / must / take out", a:"s:The trash|v:must be taken out.", gap:[0,1,2,3,4,5]},
  {cue:"the dishes / should / wash / us", a:"s:The dishes|v:should be washed|k:by us.", gap:[0,1,2,3,4,5,6]},
  {cue:"extra bottled water / should / prepare", a:"s:Extra bottled water|v:should be prepared.", gap:[0,1,2,3,4,5]},
  {cue:"the report / must / review / our boss", a:"s:The report|v:must be reviewed|k:by our boss.", gap:[0,1,2,3,4,5,6,7]}
 ]},

 // Closure: new questions on the Quiz A pictures.
 {type:"write", phase:"Closure · Write the sentence", title:"g:the homework / must / finish / before two", art:"homework", plain:true,
  who:"Before two o’clock", cue:"Write it in passive voice.", a:"s:The homework|v:must be finished|g:before two."},
 {type:"write", phase:"Closure · Write the sentence", title:"g:batteries / should / prepare / before a typhoon comes", art:"batteries", plain:true,
  who:"Before a typhoon comes", cue:"Write it in passive voice.", a:"s:Batteries|v:should be prepared|g:before a typhoon comes."}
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
  + '<span class="s">■ the thing</span><span class="v">■ should / must + be + p.p.</span><span class="k">■ by + who</span></div>';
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

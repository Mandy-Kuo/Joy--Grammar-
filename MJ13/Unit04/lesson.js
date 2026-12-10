// MJ13 Unit 4 · be busy + verb-ing
// Sources: textbook "Listen and say", "Look and say", "Look and write"; ACT D1–D3, E1–E4; Unit 4 Quiz (A, C, D).
// The Quiz's own grammar questions are practised in the "Quiz practice" slides; extra items follow the same patterns.
// Roles: s = who, v = am / is / are / was / were busy, k = verb-ing (and the key word in preposition items), g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "s:The worker|v:is busy|k:feeding|g:the sheep.",
  "s:The farmers|v:were busy|k:cutting|g:the grass."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"v:be busy|+|k:verb-ing", legend:true, rows:[
  {label:"<b class='v'>busy</b> + <b class='k'>verb-ing</b> &nbsp;(✗ busy feed · ✗ busy to feed)", ex:"s:Mom|v:is busy|k:cooking|g:dinner."},
  {label:"one → <b class='v'>is / was</b> · two or more → <b class='v'>are / were</b>", ex:"s:The hens|v:are busy|k:laying|g:eggs."},
  {label:"now → <b class='v'>am / is / are</b> · past → <b class='v'>was / were</b>", ex:"s:I|v:was busy|k:doing|g:my homework last night."}
 ]},

 {type:"rule", phase:"Concept", title:"g:What … busy|k:doing?", rows:[
  {label:"Question (now)", ex:"g:What|v:is|s:Dad|v:busy|k:doing?"},
  {label:"Answer with the same verb: <b class='v'>is → is</b>", ex:"s:He|v:is busy|k:washing|g:the car."},
  {label:"Question (past)", ex:"g:What|v:were|s:you|v:busy|k:doing|g:last night?"},
  {label:"<b class='v'>were you → I was</b>", ex:"s:I|v:was busy|k:studying|g:for the test."}
 ]},

 {type:"practice", phase:"Concept", title:"k:verb-ing", noFull:true, items:[
  {a:"feed →|k:feeding", gap:[2]},
  {a:"cut →|k:cutting", gap:[2]},
  {a:"lay →|k:laying", gap:[2]},
  {a:"chase →|k:chasing", gap:[2]},
  {a:"collect →|k:collecting", gap:[2]},
  {a:"write →|k:writing", gap:[2]},
  {a:"pack →|k:packing", gap:[2]},
  {a:"fix →|k:fixing", gap:[2]},
  {a:"welcome →|k:welcoming", gap:[2]},
  {a:"fold →|k:folding", gap:[2]}
 ]},

 // Textbook "Look and write" 1–4.
 {type:"model", phase:"Teacher model", title:"Look and write", art:"children", who:"The children · yesterday",
  cue:"the children / collect eggs", a:"s:The children|v:were busy|k:collecting|g:eggs."},
 {type:"practice", phase:"Practice", title:"Look and write", art:"sheep", who:"The man",
  cue:"the man / feed the sheep", a:"s:The man|v:is busy|k:feeding|g:the sheep.", gap:[4,5,6]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"hens", who:"The hens",
  cue:"the hens / lay eggs", a:"s:The hens|v:are busy|k:laying|g:eggs.", gap:[1,4,5]},
 {type:"write", phase:"Practice", title:"Look and write", art:"wolves", who:"The wolves",
  cue:"the wolves / chase the oxen", a:"s:The wolves|v:are busy|k:chasing|g:the oxen.",
  note:"Another answer: The wolves were busy chasing the oxen."},

 // Textbook "Look and say" 1 and 2.
 {type:"practice", phase:"Speaking", title:"g:What|v:are|s:the goats|v:busy|k:doing?", art:"goats", plain:true, who:"eat grass",
  a:"s:They|v:are busy|k:eating|g:grass.", gap:[1,2,3,4]},
 {type:"practice", phase:"Speaking", title:"g:What|v:was|s:the boy|v:busy|k:doing?", art:"horses", plain:true, who:"feed the horses",
  a:"s:He|v:was busy|k:feeding|g:the horses.", gap:[1,2,3,4,5]},

 // ACT E1–E4.
 {type:"practice", phase:"Practice", title:"Complete with busy", art:"taxi", who:"The taxi driver",
  cue:"the taxi driver / wash his car", a:"s:The taxi driver|v:is busy|k:washing|g:his car.", gap:[4,5]},
 {type:"practice", phase:"Practice", title:"Complete with busy", art:"woman", who:"The woman",
  cue:"the woman / pack for her trip", a:"s:The woman|v:is busy|k:packing|g:for her trip.", gap:[2,3,4]},
 {type:"practice", phase:"Practice", title:"Complete with busy", art:"girl-goats", who:"The girl",
  cue:"the girl / feed the goats", a:"s:The girl|v:is busy|k:feeding|g:the goats.", gap:[3,4,5,6]},
 {type:"write", phase:"Practice", title:"Complete with busy", art:"police", who:"The police officers",
  cue:"the police officers / chase the robber", a:"s:The police officers|v:are busy|k:chasing|g:the robber."},

 // ACT D1–D3 as printed, plus new busy items.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"s:Ian|v:was busy|k:feeding|g:the oxen when a wolf suddenly appeared behind him.",
   gap:[3], choices:["fed","feed","feeding","to feed"], correct:"feeding", choiceRole:"k"},
  {a:"s:Ben|v:was busy|k:playing|g:video games, so he didn’t do his homework.",
   gap:[3], choices:["play","playing","plays","to play"], correct:"playing", choiceRole:"k"},
  {a:"s:The farmers|v:are busy|k:cutting|g:the grass now.",
   gap:[2], choices:["is","are","was","be"], correct:"are", choiceRole:"v"},
  {a:"g:I have to go now. I’m meeting James|k:at|g:noon for lunch, and it’s already 11:50.",
   gap:[8], choices:["at","on","in","for"], correct:"at", choiceRole:"k", note:"at + a time: at noon · at 7:00"},
  {a:"g:This lovely stamp from England reminds me|k:of|g:my trip to London last year.",
   gap:[7], choices:["to","of","for","with"], correct:"of", choiceRole:"k", note:"remind someone of something"}
 ]},

 // Same pattern as Quiz D, new sentences.
 {type:"practice", phase:"Practice", title:"Rewrite with busy", items:[
  {cue:"Dad is washing the dishes.", a:"s:Dad|v:is busy|k:washing|g:the dishes.", gap:[1,2,3]},
  {cue:"The kids are cleaning the classroom.", a:"s:The kids|v:are busy|k:cleaning|g:the classroom.", gap:[2,3,4]},
  {cue:"Grandpa was reading the newspaper.", a:"s:Grandpa|v:was busy|k:reading|g:the newspaper.", gap:[1,2,3]},
  {cue:"I am writing my report.", a:"s:I|v:am busy|k:writing|g:my report.", gap:[1,2,3]}
 ]},

 // Quiz practice: the Unit 4 Quiz grammar questions as printed (C1–C3, D1–D3).
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"s:Ivy|v:was busy|k:writing|g:her report, so she didn’t go to the movies with us.",
   gap:[3], choices:["write","writing","writes","to write"], correct:"writing", choiceRole:"k"},
  {a:"g:We’ll meet Paul|k:at|g:noon and have lunch together.",
   gap:[3], choices:["in","on","at","during"], correct:"at", choiceRole:"k"},
  {a:"g:The ring is from my mom. It reminds me|k:of|g:her when I see it.",
   gap:[9], choices:["to","with","for","of"], correct:"of", choiceRole:"k"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Rewrite with busy", items:[
  {cue:"Joe is cleaning the refrigerator. (Example)", a:"s:Joe|v:is busy|k:cleaning|g:the refrigerator.", gap:[]},
  {cue:"The workers are fixing the bridge.", a:"s:The workers|v:are busy|k:fixing|g:the bridge.", gap:[2,3,4]},
  {cue:"The woman was welcoming her visitors.", a:"s:The woman|v:was busy|k:welcoming|g:her visitors.", gap:[2,3,4]},
  {cue:"The farmer is feeding the oxen.", a:"s:The farmer|v:is busy|k:feeding|g:the oxen.", gap:[2,3,4]}
 ]},

 // Closure: new questions on the Quiz A pictures.
 {type:"write", phase:"Closure · Write the sentence", title:"g:What|v:is|s:the farmer|v:busy|k:doing?", art:"farmer", plain:true,
  who:"The farmer", cue:"Answer with busy + verb-ing.", a:"s:He|v:is busy|k:feeding|g:the sheep."},
 {type:"write", phase:"Closure · Write the sentence", title:"g:What|v:was|s:Grandma|v:busy|k:doing|g:last night?", art:"grandma", plain:true,
  who:"Grandma · last night", cue:"Asked with was → answer with was.", a:"s:She|v:was busy|k:folding|g:her blankets."},
 {type:"write", phase:"Closure · Write the sentence", title:"g:What|v:is|s:the hen|v:busy|k:doing?", art:"hen", plain:true,
  who:"The hen", cue:"Answer with busy + verb-ing.", a:"s:It|v:is busy|k:laying|g:eggs."}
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
  + '<span class="s">■ who</span><span class="v">■ be busy</span><span class="k">■ verb-ing</span></div>';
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

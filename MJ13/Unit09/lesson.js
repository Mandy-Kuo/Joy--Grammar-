// MJ13 Unit 9 · has / have been + p.p. (present perfect passive)
// Sources: textbook "Listen and say", "Look and write", "Look and say"; ACT D1–D3, ACT E; Unit 9 Quiz (C, D, E).
// Quiz practice keeps only the Quiz's multiple-choice items and the writing parts (no listening, no word translation).
// Roles: s = the thing (new subject), v = has / have been + p.p., k = by + who (and the key word in other items), g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "s:The book|v:has been introduced|k:(by the teacher).",
  "s:The test papers|v:have been signed|k:(by Jill)."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"v:has / have been + p.p.", legend:true, rows:[
  {label:"one thing → <b class='v'>has been + p.p.</b>", ex:"s:The door|v:has been locked."},
  {label:"two or more → <b class='v'>have been + p.p.</b>", ex:"s:All the tickets|v:have been sold."},
  {label:"not → <b class='v'>has not (hasn’t) / have not (haven’t) been + p.p.</b>", ex:"s:The money|v:has not been counted|k:by the bank clerk."}
 ]},

 {type:"rule", phase:"Concept", title:"g:Active →|s:Passive", rows:[
  {label:"Active: has / have + p.p.", ex:"g:The police have found the robber."},
  {label:"Passive: the thing first + has / have <b class='v'>been</b> + p.p.", ex:"s:The robber|v:has been found|k:by the police."},
  {label:"has / have goes with the <b class='s'>new subject</b>: the robber → has", ex:"s:The pictures|v:have been signed|k:by the singer."}
 ]},

 {type:"practice", phase:"Concept", title:"v:has / have been + p.p.", noFull:true, items:[
  {a:"have built →|v:have been built", gap:[3,4,5]},
  {a:"has introduced →|v:has been introduced", gap:[3,4,5]},
  {a:"have defined →|v:have been defined", gap:[3,4,5]},
  {a:"has opened →|v:has been opened", gap:[3,4,5]},
  {a:"have counted →|v:have been counted", gap:[3,4,5]},
  {a:"have eaten →|v:have been eaten", gap:[3,4,5]},
  {a:"has hung →|v:has been hung", gap:[3,4,5]},
  {a:"has chosen →|v:has been chosen", gap:[3,4,5]},
  {a:"has closed →|v:has been closed", gap:[3,4,5]},
  {a:"has not counted →|v:has not been counted", gap:[4,5,6,7]}
 ]},

 // Textbook "Look and write" 1–3.
 {type:"model", phase:"Teacher model", title:"Look and write", art:"highways", who:"The highways",
  cue:"the highways / have built", a:"s:The highways|v:have been built."},
 {type:"practice", phase:"Practice", title:"Look and write", art:"newstudent", who:"“This is the new student, Amy.”",
  cue:"the new student / have introduced", a:"s:The new student|v:has been introduced.", gap:[3,4,5]},
 {type:"write", phase:"Practice", title:"Look and write", art:"rules", who:"Ms. Smith · RULES",
  cue:"the class rules / have defined / Ms. Smith", a:"s:The class rules|v:have been defined|k:by Ms. Smith."},

 // Textbook "Look and say" (Before → Now). Answers may vary.
 {type:"practice", phase:"Speaking", title:"Look and say · Before → Now", art:"beforenow", who:"Before → Now", items:[
  {cue:"the window / open (Example)", a:"s:The window|v:has been opened.", gap:[]},
  {cue:"the red book / open", a:"s:The red book|v:has been opened.", gap:[3,4,5]},
  {cue:"the coins / count", a:"s:The coins|v:have been counted.", gap:[2,3,4]},
  {cue:"the cookies / eat", a:"s:The cookies|v:have been eaten.", gap:[2,3,4]},
  {cue:"the picture / hang", a:"s:The picture|v:has been hung.", gap:[2,3,4], note:"hang → hung"}
 ]},

 // ACT D1–D3 as printed, plus a new item.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"s:The baggage|v:has been packed.|g:We’re ready for our trip.",
   gap:[2,3], choices:["has","have","has been","have been"], correct:"has been", choiceRole:"v"},
  {a:"g:Morris’s dog ran away from his house last week.|s:It|v:hasn’t been found,|g:and everyone in his family is worried.",
   gap:[10,11,12], choices:["must find","has found","mustn’t be found","hasn’t been found"], correct:"hasn’t been found", choiceRole:"v"},
  {a:"g:The doctor told Bella to avoid|k:staying up|g:because her body needs rest.",
   gap:[6,7], choices:["stay up","stayed up","staying up","to stay up"], correct:"staying up", choiceRole:"k", note:"avoid + verb-ing"},
  {a:"s:The letters|v:have been sent|g:already.",
   gap:[2], choices:["has","have","is","be"], correct:"have", choiceRole:"v", note:"the letters (two or more) → have been"}
 ]},

 // ACT E as printed.
 {type:"practice", phase:"Practice", title:"Rewrite the sentence in passive voice", items:[
  {cue:"The police have found the robber. (Example)", a:"s:The robber|v:has been found|k:by the police.", gap:[]},
  {cue:"The teacher has chosen a winner for the contest.", a:"s:A winner for the contest|v:has been chosen|k:by the teacher.", gap:[5,6,7]},
  {cue:"The bank clerk has not counted the money.", a:"s:The money|v:has not been counted|k:by the bank clerk.", gap:[3,4,5,6]},
  {cue:"The city has closed the highway because of the typhoon.", a:"s:The highway|v:has been closed|k:by the city|g:because of the typhoon.", gap:[0,1,2,3,4,5,6,7]},
  {cue:"The singer has signed the pictures.", a:"s:The pictures|v:have been signed|k:by the singer.", gap:[0,1,2,3,4,5,6,7]}
 ]},

 // Quiz practice: the Unit 9 Quiz C1–C3 (multiple choice), D (complete) and E (rewrite) as printed.
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"s:The door|v:has been|g:locked. I can’t get in the room.",
   gap:[2,3], choices:["has","have","has been","have been"], correct:"has been", choiceRole:"v"},
  {a:"g:Owen can’t go to May’s concert because|s:all the tickets|v:have been sold.",
   gap:[10,11,12], choices:["sold","have sold","were selling","have been sold"], correct:"have been sold", choiceRole:"v"},
  {a:"g:You should avoid|k:using|g:your phone before sleep. It will cause a bad sleep.",
   gap:[3], choices:["use","using","to use","used"], correct:"using", choiceRole:"k", note:"avoid + verb-ing"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Complete the sentence in passive voice", items:[
  {cue:"the girl / have found / by the police (Example)", a:"s:The girl|v:has been found|k:by the police.", gap:[]},
  {cue:"the scarf / have bought / the woman", a:"s:The scarf|v:has been bought|k:by the woman.", gap:[2,3,4]},
  {cue:"the microwave oven / have cleaned / Sam", a:"s:The microwave oven|v:has been cleaned|k:by Sam.", gap:[3,4,5,6,7]},
  {cue:"the gifts / have chosen / Emily", a:"s:The gifts|v:have been chosen|k:by Emily.", gap:[0,1,2,3,4,5,6]}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Rewrite the sentence in passive voice", items:[
  {cue:"Tom has fed the cat. (Example)", a:"s:The cat|v:has been fed|k:by Tom.", gap:[]},
  {cue:"The brave man has put out the fire.", a:"s:The fire|v:has been put out|k:by the brave man.", gap:[0,1,2,3,4,5,6,7,8,9]},
  {cue:"The writer has signed the books.", a:"s:The books|v:have been signed|k:by the writer.", gap:[0,1,2,3,4,5,6,7]}
 ]},

 // Closure: new sentences, same pattern.
 {type:"write", phase:"Closure · Write the sentence", title:"g:Rewrite: The workers have fixed the bridge.",
  cue:"The bridge comes first.", a:"s:The bridge|v:has been fixed|k:by the workers."},
 {type:"write", phase:"Closure · Write the sentence", title:"g:Rewrite: Mom has washed the dishes.",
  cue:"The dishes (two or more) → have been", a:"s:The dishes|v:have been washed|k:by Mom."}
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
  + '<span class="s">■ the thing</span><span class="v">■ has / have been + p.p.</span><span class="k">■ by + who</span></div>';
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

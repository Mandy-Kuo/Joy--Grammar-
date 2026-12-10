// MJ13 Unit 7 · will / can + be + p.p. (passive voice with will and can)
// Sources: textbook "Listen and say", "Look and say", "Look and write"; ACT D1–D3, ACT E; Unit 7 Quiz (C, D).
// Quiz practice keeps only the Quiz's multiple-choice items and the final writing part (no listening, no word spelling).
// Roles: s = the thing (new subject), v = will / can + be + p.p., k = by + who, g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "g:The woman will send the mail before two o’clock. →",
  "s:The mail|v:will be sent|k:(by the woman)|g:before two o’clock.",
  "g:They can fix my bike now. →",
  "s:My bike|v:can be fixed|k:(by them)|g:now."
 ], legend:true},
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "g:You cannot wash the clothes in the washing machine. →",
  "s:The clothes|v:cannot be washed|g:in the washing machine|k:(by you)."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"v:will / can + be + p.p.", legend:true, rows:[
  {label:"<b class='v'>will + be + p.p.</b>", ex:"s:The mail|v:will be sent|k:by the woman."},
  {label:"<b class='v'>can + be + p.p.</b>", ex:"s:My bike|v:can be fixed|k:by them."},
  {label:"<b class='v'>will not (won’t) · cannot (can’t) + be + p.p.</b>", ex:"s:The clothes|v:cannot be washed|g:in the machine."}
 ]},

 {type:"rule", phase:"Concept", title:"g:After will / can →|v:be", rows:[
  {label:"Always <b class='v'>be</b> after will / can &nbsp;(✗ will is sent · ✗ can are fed)", ex:"s:The goats|v:cannot be fed|k:by visitors."},
  {label:"<b class='k'>by you / them / anyone</b> can be left out", ex:"s:Mistakes|v:can be made|k:(by anyone)."},
  {label:"Change the verb to p.p.: buy → <b class='v'>bought</b> · see → <b class='v'>seen</b>", ex:"s:The skirt|v:can be bought|g:online."}
 ]},

 {type:"practice", phase:"Concept", title:"v:will / can + be + p.p.", noFull:true, items:[
  {a:"will send →|v:will be sent", gap:[3,4,5]},
  {a:"can fix →|v:can be fixed", gap:[3,4,5]},
  {a:"cannot wash →|v:cannot be washed", gap:[3,4,5]},
  {a:"will finish →|v:will be finished", gap:[3,4,5]},
  {a:"won’t decorate →|v:won’t be decorated", gap:[3,4,5]},
  {a:"can buy →|v:can be bought", gap:[3,4,5]},
  {a:"can see →|v:can be seen", gap:[3,4,5]},
  {a:"will eat →|v:will be eaten", gap:[3,4,5]},
  {a:"can make →|v:can be made", gap:[3,4,5]},
  {a:"will take →|v:will be taken", gap:[3,4,5]}
 ]},

 // Textbook "Look and say" 1–3.
 {type:"model", phase:"Speaking", title:"Look and say", art:"basketball", who:"The basketball game",
  cue:"the basketball game / will / finish in ten seconds", a:"s:The basketball game|v:will be finished|g:in ten seconds."},
 {type:"practice", phase:"Speaking", title:"Look and say", art:"hospital", who:"The woman",
  cue:"the woman / will / send to the hospital", a:"s:The woman|v:will be sent|g:to the hospital.", gap:[2,3,4]},
 {type:"practice", phase:"Speaking", title:"Look and say", art:"goats-visitors", who:"The goats",
  cue:"the goats / cannot / feed / visitors", a:"s:The goats|v:cannot be fed|k:by visitors.", gap:[2,3,4,5,6]},

 // Textbook "Look and write" 1–5.
 {type:"model", phase:"Teacher model", title:"Look and write", art:"cake", who:"Mom",
  cue:"a cake / will / bake / Mom", a:"s:A cake|v:will be baked|k:by Mom."},
 {type:"practice", phase:"Practice", title:"Look and write", art:"skirt", who:"The skirt",
  cue:"the skirt / can / buy online", a:"s:The skirt|v:can be bought|g:online.", gap:[2,3,4]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"flower", who:"The flower",
  cue:"the flower / will not / visit / bees", a:"s:The flower|v:will not be visited|k:by bees.", gap:[2,3,4,5,6]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"ducks", who:"Ducks",
  cue:"ducks / can / see / in the lake / visitors", a:"s:Ducks|v:can be seen|g:in the lake|k:by visitors.", gap:[1,2,3,7]},
 {type:"write", phase:"Practice", title:"Look and write", art:"cheer", who:"The teacher",
  cue:"the boy / will / cheer up / the teacher", a:"s:The boy|v:will be cheered up|k:by the teacher."},

 // ACT D1–D3 as printed, plus new items.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"s:Joe’s birthday party|v:will be held|k:by his friends|g:at Lee’s Kitchen next Sunday.",
   gap:[6], choices:["by","from","of","for"], correct:"by", choiceRole:"k"},
  {a:"s:The garbage|v:won’t be taken|g:out|k:by Mom|g:because she has to work late tonight.",
   gap:[3,4], choices:["take","be taking","be taken","have taken"], correct:"be taken", choiceRole:"v"},
  {a:"s:These word puzzles|v:can be solved|k:by Elisa.|g:She is smart.",
   gap:[5], choices:["solve","solved","solving","to solve"], correct:"solved", choiceRole:"v"},
  {a:"s:The house|v:will be painted|g:next week.",
   gap:[2,3], choices:["will","will be","is being","was"], correct:"will be", choiceRole:"v", note:"will + be + p.p."},
  {a:"s:This cake|v:can’t be eaten|g:now. It’s for the party.",
   gap:[3,4], choices:["eat","eaten","be eaten","be eating"], correct:"be eaten", choiceRole:"v"}
 ]},

 // ACT E as printed.
 {type:"practice", phase:"Practice", title:"Rewrite the sentence in passive voice", items:[
  {cue:"The wolf will eat the sheep. (Example)", a:"s:The sheep|v:will be eaten|k:by the wolf.", gap:[]},
  {cue:"Anyone can make mistakes.", a:"s:Mistakes|v:can be made|k:by anyone.", gap:[1,2,3]},
  {cue:"The police will take action.", a:"s:Action|v:will be taken|k:by the police.", gap:[1,2,3,4]},
  {cue:"Children cannot play this video game.", a:"s:This video game|v:cannot be played|k:by children.", gap:[3,4,5,6,7]},
  {cue:"The teacher will post the answers to the test later.", a:"s:The answers to the test|v:will be posted|k:by the teacher|g:later.", gap:[5,6,7,8,9,10]}
 ]},

 // Quiz practice: the Unit 7 Quiz C1–C3 (multiple choice) and D (rewrite) as printed.
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"s:The pancakes|v:will be made|k:by Grandpa.",
   gap:[5], choices:["by","to","from","at"], correct:"by", choiceRole:"k"},
  {a:"g:Claire is smart.|s:The question|v:can be answered|k:by her.",
   gap:[6,7], choices:["answer","answered","answering","be answered"], correct:"be answered", choiceRole:"v"},
  {a:"g:The kid is hit by his father every day. We need to|k:take|g:action to protect him.",
   gap:[12], choices:["make","take","do","have"], correct:"take", choiceRole:"k", note:"take action"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Rewrite the sentence in passive voice", items:[
  {cue:"Mom will feed the fish. (Example)", a:"s:The fish|v:will be fed|k:by Mom.", gap:[]},
  {cue:"The tool can correct the mistakes.", a:"s:The mistakes|v:can be corrected|k:by the tool.", gap:[2,3,4,5,6,7]},
  {cue:"The teacher won’t decorate the classroom.", a:"s:The classroom|v:won’t be decorated|k:by the teacher.", gap:[2,3,4,5,6,7]},
  {cue:"The workers will paint the house.", a:"s:The house|v:will be painted|k:by the workers.", gap:[0,1,2,3,4,5,6,7]},
  {cue:"Sam can’t solve the problem.", a:"s:The problem|v:can’t be solved|k:by Sam.", gap:[0,1,2,3,4,5,6]}
 ]},

 // Closure: new questions on the Quiz A pictures.
 {type:"write", phase:"Closure · Write the sentence", title:"g:Rewrite: The boy will pop the balloon.", art:"balloon", plain:true,
  who:"The boy", cue:"The balloon comes first.", a:"s:The balloon|v:will be popped|k:by the boy."},
 {type:"write", phase:"Closure · Write the sentence", title:"g:Rewrite: The girl can make a bird shadow.", art:"shadow", plain:true,
  who:"The girl", cue:"A bird shadow comes first.", a:"s:A bird shadow|v:can be made|k:by the girl."}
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
  + '<span class="s">■ the thing</span><span class="v">■ will / can + be + p.p.</span><span class="k">■ by + who</span></div>';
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

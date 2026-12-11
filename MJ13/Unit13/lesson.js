// MJ13 Unit 13 · too + adj. + (for someone) + to V
// Sources: textbook "Listen and say", "Look and say", "Look and write"; ACT D1–D4, ACT E; Unit 13 Quiz (C, D).
// Quiz practice keeps only the Quiz's multiple-choice items and the writing part (no listening, no word spelling).
// Roles: v = too + adj., s = for someone, k = to V, g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "g:The boy is|v:too shy|k:to say|g:a word.",
  "g:The milk is|v:too hot|s:for me|k:to drink."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"v:too + adj.|g:+|s:(for someone)|g:+|k:to V", legend:true, rows:[
  {label:"<b class='v'>too + adj.</b> + <b class='k'>to V</b>", ex:"g:The boy is|v:too shy|k:to say|g:a word."},
  {label:"<b class='v'>too + adj.</b> + <b class='s'>for someone</b> + <b class='k'>to V</b>", ex:"g:The milk is|v:too hot|s:for me|k:to drink."},
  {label:"someone → <b class='s'>me / you / him / her / us / them / Sandy</b>", ex:"g:The boxes are|v:too heavy|s:for Sandy|k:to carry."},
  {label:"<b class='v'>too</b> … <b class='k'>to</b> = can’t", ex:"g:The kid is|v:too young|k:to read.|g:(He can’t read.)"}
 ]},

 {type:"rule", phase:"Concept", title:"g:not … enough →|v:too …", rows:[
  {label:"not old enough → <b class='v'>too young</b>", ex:"g:Tina is|v:too young|k:to see|g:the movie."},
  {label:"not big enough → <b class='v'>too small</b>", ex:"g:The shoes are|v:too small|s:for me|k:to wear."},
  {label:"Two sentences → one<br><i>The milk is hot. I can’t drink it.</i>", ex:"g:The milk is|v:too hot|s:for me|k:to drink."}
 ]},

 {type:"practice", phase:"Concept", title:"g:not … enough →|v:too …", noFull:true, items:[
  {a:"g:not old enough →|v:too young", gap:[5]},
  {a:"g:not big enough →|v:too small", gap:[5]},
  {a:"g:not easy enough →|v:too difficult", gap:[5]},
  {a:"g:not light enough →|v:too heavy", gap:[5]},
  {a:"g:not tall enough →|v:too short", gap:[5]},
  {a:"g:not rich enough →|v:too poor", gap:[5]},
  {a:"g:not strong enough →|v:too weak", gap:[5]},
  {a:"g:not cool enough →|v:too hot", gap:[5]}
 ]},

 // Textbook "Look and say" 1–4.
 {type:"model", phase:"Teacher model", title:"Look and say", art:"young", who:"The kid",
  cue:"the kid / young / read", a:"g:The kid is|v:too young|k:to read."},
 {type:"practice", phase:"Practice", title:"Look and say", art:"tired", who:"The girl",
  cue:"the girl / tired / study", a:"g:The girl is|v:too tired|k:to study.", gap:[3,4,5,6]},
 {type:"practice", phase:"Practice", title:"Look and say", art:"heels", who:"The shoes",
  cue:"the shoes / big / wear", a:"g:The shoes are|v:too big|k:to wear.", gap:[3,4,5,6]},
 {type:"practice", phase:"Practice", title:"Look and say", art:"boxes", who:"Sandy",
  cue:"the boxes / heavy / Sandy / carry", a:"g:The boxes are|v:too heavy|s:for Sandy|k:to carry.", gap:[3,4,5,6,7,8]},

 // Textbook "Look and write" 1–5 (blanks as printed).
 {type:"practice", phase:"Practice", title:"Look and write", art:"smallshoe", who:"The shoe",
  cue:"the shoe / small / wear", a:"g:The shoe is|v:too small|k:to wear.", gap:[3,4,5,6]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"scooter", who:"The kid",
  cue:"the kid / young / ride a scooter", a:"g:The kid is|v:too young|k:to ride|g:a scooter.", gap:[3,4,5,6]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"jay", who:"Jay",
  cue:"the question / difficult / Jay / answer", a:"g:The question is|v:too difficult|s:for Jay|k:to answer.", gap:[5,6,7,8]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"dress", who:"The girl",
  cue:"the girl / poor / buy the dress", a:"g:The girl is|v:too poor|k:to buy|g:the dress.", gap:[3,4,5,6,7,8]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"ghost", who:"The boy",
  cue:"the boy / scared / watch the movie", a:"g:The boy is|v:too scared|k:to watch|g:the movie.", gap:[0,1,2,3,4,5,6,7,8]},

 // ACT D1–D4 as printed, plus a new item.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"g:The boy always hides behind his mother. He is|v:too shy|k:to talk|g:to others.",
   gap:[11,12], choices:["talk","talks","talking","to talk"], correct:"to talk", choiceRole:"k", note:"too + adj. + to V"},
  {a:"g:Sue’s son had a car accident. When Sue heard about it, she was|v:too worried|k:to say|g:a word.",
   gap:[13], choices:["so","too","very","really"], correct:"too", choiceRole:"v", note:"too + adj. + to V"},
  {before:"g:Lucy: Could you help me open this bottle? It was closed too tightly.", a:"g:Jerry: Sure. I’m glad to help.",
   gap:[2,3,4,5], choices:["I’m surprised.","I feel sorry.","I’m glad to help.","Please stop laughing."], correct:"I’m glad to help.", choiceRole:"g"},
  {a:"g:Some of you should take Ken’s car because mine is|v:too small|k:to carry|g:all of us.",
   gap:[10,11], choices:["too large","big enough","too small","not slow enough"], correct:"too small", choiceRole:"v", note:"too small → can’t carry all of us"},
  {a:"g:The water is|v:too cold|s:for us|k:to swim|g:in.",
   gap:[7,8], choices:["swim","swims","to swim","swimming"], correct:"to swim", choiceRole:"k", note:"too + adj. + for someone + to V"}
 ]},

 // ACT E as printed; the picture hint is shown as the cue.
 {type:"practice", phase:"Practice", title:"Rewrite with “too … to”", items:[
  {cue:"Ian is not tall enough to reach the top shelf. (Example)<br>Picture: “I’m too short.”", a:"g:Ian is|v:too short|k:to reach|g:the top shelf.", gap:[]},
  {cue:"Tina is not old enough to see the movie.<br>Picture: “You are too young.”", a:"g:Tina is|v:too young|k:to see|g:the movie.", gap:[2,4]},
  {cue:"The shoes are not big enough for me to wear.<br>Picture: “They’re too small.”", a:"g:The shoes are|v:too small|s:for me|k:to wear.", gap:[3,4,5]},
  {cue:"The math problem is not easy enough to solve.<br>Picture: “It’s too difficult.”", a:"g:The math problem is|v:too difficult|k:to solve.", gap:[0,1,2,3,4,5,6,7]},
  {cue:"The sofa is not light enough for Henry to move.<br>Picture: “It’s too heavy.”", a:"g:The sofa is|v:too heavy|s:for Henry|k:to move.", gap:[0,1,2,3,4,5,6,7,8]}
 ]},

 // Quiz practice: the Unit 13 Quiz C1–C3 (multiple choice) and D (combine) as printed.
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"g:Neal is|v:too shy|k:to talk|g:in front of people.",
   gap:[2,4], choices:["too; to","so; to","as; as","as; enough"], correct:"too; to", choiceRole:"v", note:"too + adj. + to V"},
  {a:"g:Be careful. The pizza is|v:too hot|k:to eat.",
   gap:[7,8], choices:["eat","eating","to eat","not eating"], correct:"to eat", choiceRole:"k", note:"too + adj. + to V"},
  {a:"g:The box is|v:too heavy|s:for Nancy|k:to carry.|g:Let’s help her.",
   gap:[5], choices:["to","for","by","with"], correct:"for", choiceRole:"s", note:"too + adj. + for someone + to V"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Combine with “too … to”", items:[
  {cue:"The tea is bitter. The children can’t drink the tea.", a:"g:The tea is|v:too bitter|s:for the children|k:to drink.", gap:[3,4,5,8]},
  {cue:"Jack is busy. Jack can’t go to the concert.", a:"g:Jack is|v:too busy|k:to go|g:to the concert.", gap:[1,2,3,4,5,6,7,8]},
  {cue:"The tasks are difficult. The secretary can’t finish the tasks.", a:"g:The tasks are|v:too difficult|s:for the secretary|k:to finish.", gap:[0,1,2,3,4,5,6,7,8,9]},
  {cue:"The juice is sour. Anita can’t drink the juice.", a:"g:The juice is|v:too sour|s:for Anita|k:to drink.", gap:[0,1,2,3,4,5,6,7,8]}
 ]},

 // Closure: new pictures, new questions in the same pattern.
 {type:"write", phase:"Closure · Answer the question", title:"g:Why can’t the boy reach the cookie jar?", art:"cookie", who:"The boy",
  cue:"(short)", a:"g:He is|v:too short|k:to reach|g:the cookie jar.", note:"Another answer: Because he is too short to reach the cookie jar."},
 {type:"write", phase:"Closure · Answer the question", title:"g:Can Grandpa drink the coffee now?", art:"coffee", who:"Grandpa",
  cue:"(hot)", a:"g:No, he can’t. The coffee is|v:too hot|s:for Grandpa|k:to drink.", note:"Another answer: No, he can’t. The coffee is too hot for him to drink."}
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
  + '<span class="v">■ too + adj.</span><span class="s">■ for someone</span><span class="k">■ to V</span></div>';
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
 $("task").innerHTML = full ? line : bank + (item.before && !full ? sentence(item.before) : "") + (item.noSentence ? "" : sentence(item.a, item.gap));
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
  if (item.before) answer.insertAdjacentHTML("beforeend", sentence(item.before));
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

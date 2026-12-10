// MJ13 Unit 6 · Passive voice (be + p.p. + by)
// Sources: textbook "Listen and say", "Look and write", "Look and say"; ACT D1–D3, ACT E; Unit 6 Quiz (D, E).
// Quiz practice keeps only the Quiz's multiple-choice items and the final writing part (no listening, no word translation).
// Roles: s = the thing (new subject), v = be + p.p., k = by + who, g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "g:Many people celebrate Christmas. →",
  "s:Christmas|v:is celebrated|k:by many people.",
  "g:Grandma bought the gifts. →",
  "s:The gifts|v:were bought|k:by Grandma."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"v:be + p.p.|k:by …", legend:true, rows:[
  {label:"Active: <b>who</b> does it comes first", ex:"g:Many people celebrate Christmas."},
  {label:"Passive: the <b class='s'>thing</b> comes first + <b class='v'>be + p.p.</b> + <b class='k'>by + who</b>", ex:"s:Christmas|v:is celebrated|k:by many people."},
  {label:"now → <b class='v'>is / are</b> · past → <b class='v'>was / were</b>", ex:"s:The gifts|v:were bought|k:by Grandma."}
 ]},

 {type:"rule", phase:"Concept", title:"v:is / are|·|v:was / were", rows:[
  {label:"one thing → <b class='v'>is / was</b>", ex:"s:The car|v:is owned|k:by Ms. Hill."},
  {label:"two or more → <b class='v'>are / were</b>", ex:"s:The hens|v:are fed|k:by the farmer."},
  {label:"he → <b class='k'>by him</b> · she → <b class='k'>by her</b> · they → <b class='k'>by them</b>", ex:"s:The cookies|v:were made|k:by her."}
 ]},

 {type:"practice", phase:"Concept", title:"v:p.p. (past participle)", noFull:true, items:[
  {a:"celebrate →|v:celebrated", gap:[2]},
  {a:"buy →|v:bought", gap:[2]},
  {a:"build →|v:built", gap:[2]},
  {a:"break →|v:broken", gap:[2]},
  {a:"eat →|v:eaten", gap:[2]},
  {a:"feed →|v:fed", gap:[2]},
  {a:"write →|v:written", gap:[2]},
  {a:"teach →|v:taught", gap:[2]},
  {a:"drink →|v:drunk", gap:[2]},
  {a:"find →|v:found", gap:[2]}
 ]},

 // Textbook "Look and write" 1–3.
 {type:"model", phase:"Teacher model", title:"Look and write", art:"greatwall", who:"The Great Wall",
  cue:"The Chinese built the Great Wall.", a:"s:The Great Wall|v:was built|k:by the Chinese."},
 {type:"practice", phase:"Practice", title:"Look and write", art:"medicine", who:"The medicine",
  cue:"A scientist created the medicine.", a:"s:The medicine|v:was created|k:by a scientist.", gap:[2,3,4]},
 {type:"write", phase:"Practice", title:"Look and write",
  cue:"Sam and Peggy started Joy School.", a:"s:Joy School|v:was started|k:by Sam and Peggy."},

 // Textbook "Look and say" 1–6.
 {type:"model", phase:"Speaking", title:"Look and say", art:"car", who:"Ms. Hill",
  cue:"Ms. Hill owns the car.", a:"s:The car|v:is owned|k:by Ms. Hill."},
 {type:"practice", phase:"Speaking", title:"Look and say", art:"window", who:"The boy",
  cue:"The boy broke the window.", a:"s:The window|v:was broken|k:by the boy.", gap:[2,3,4,5,6]},
 {type:"practice", phase:"Speaking", title:"Look and say", art:"cat", who:"The cat",
  cue:"The cat ate the fish.", a:"s:The fish|v:was eaten|k:by the cat.", gap:[0,1,2,3]},
 {type:"practice", phase:"Speaking", title:"Look and say", art:"dog", who:"The girl",
  cue:"The girl washed the dog.", a:"s:The dog|v:was washed|k:by the girl.", gap:[2,3,4,5,6]},
 {type:"practice", phase:"Speaking", title:"Look and say", art:"farmer-hens", who:"The farmer",
  cue:"The farmer feeds the hens.", a:"s:The hens|v:are fed|k:by the farmer.", gap:[2,3,4,5,6],
  note:"feeds (now) + the hens (two or more) → are fed"},
 {type:"write", phase:"Speaking", title:"Look and say", art:"doughnuts", who:"Jason",
  cue:"Jason bought the doughnuts.", a:"s:The doughnuts|v:were bought|k:by Jason."},

 // ACT D1–D3 as printed, plus new items.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"s:The novel|v:was written|k:by|g:Henry Moore in 1961. He is my favorite writer.",
   gap:[4], choices:["in","of","by","on"], correct:"by", choiceRole:"k"},
  {a:"g:After Jane arrived at the office,|s:she|v:was led|g:to the meeting room|k:by Mrs. Smith’s secretary.",
   gap:[8], choices:["led","lead","to lead","leading"], correct:"led", choiceRole:"v", note:"was + p.p.: lead → led"},
  {a:"s:These beautiful earrings|v:were made|k:by Sarah Bowlers.|g:They are popular with women of all ages.",
   gap:[3], choices:["can","were","have","will"], correct:"were", choiceRole:"v"},
  {a:"s:The windows|v:were cleaned|k:by Dad|g:yesterday.",
   gap:[2], choices:["is","are","was","were"], correct:"were", choiceRole:"v", note:"two or more + past → were"},
  {a:"s:This song|v:is sung|k:by many children|g:now.",
   gap:[2,3], choices:["sings","is sung","was sung","is singing"], correct:"is sung", choiceRole:"v"}
 ]},

 // ACT E as printed.
 {type:"practice", phase:"Practice", title:"Rewrite the sentence in passive voice", items:[
  {cue:"Thousands of people visit this museum every year. (Example)", a:"s:This museum|v:is visited|k:by thousands of people|g:every year.", gap:[]},
  {cue:"The woman sells beautiful necklaces.", a:"s:Beautiful necklaces|v:are sold|k:by the woman.", gap:[2,3]},
  {cue:"Peter bought the house ten years ago.", a:"s:The house|v:was bought|k:by Peter|g:ten years ago.", gap:[2,3,4]},
  {cue:"The scientist created many machines.", a:"s:Many machines|v:were created|k:by the scientist.", gap:[2,3,4,5,6]},
  {cue:"Mr. Hawk owns the gym.", a:"s:The gym|v:is owned|k:by Mr. Hawk.", gap:[0,1,2,3,4,5,6]}
 ]},

 // Quiz practice: the Unit 6 Quiz D1–D3 (multiple choice) and E (rewrite) as printed.
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"g:Sherry looks shy. But|k:in fact,|g:she is very friendly and talkative.",
   gap:[4,5], choices:["also","terribly","besides that","in fact"], correct:"in fact", choiceRole:"k"},
  {a:"s:Chinese|v:is taught|g:in many schools here.",
   gap:[1,2], choices:["teaches","is taught","has taught","will teach"], correct:"is taught", choiceRole:"v"},
  {a:"s:Both reports|v:were|g:finished yesterday.",
   gap:[2], choices:["was","is","were","are"], correct:"were", choiceRole:"v"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Rewrite the sentence in passive voice", items:[
  {cue:"Ben made the cookies. (Example)", a:"s:The cookies|v:were made|k:by Ben.", gap:[]},
  {cue:"Frank drank the juice.", a:"s:The juice|v:was drunk|k:by Frank.", gap:[2,3,4,5]},
  {cue:"Many people visit the temple.", a:"s:The temple|v:is visited|k:by many people.", gap:[2,3,4,5,6]},
  {cue:"An artist bought the old clock.", a:"s:The old clock|v:was bought|k:by an artist.", gap:[0,1,2,3,4,5,6,7]},
  {cue:"The scientists found two planets.", a:"s:Two planets|v:were found|k:by the scientists.", gap:[0,1,2,3,4,5,6]}
 ]},

 // Closure: new questions on the Quiz A pictures.
 {type:"write", phase:"Closure · Write the sentence", title:"g:Who|v:was|s:the note|v:written|k:by?", art:"note", plain:true,
  who:"Love, Amy", cue:"Asked in passive voice → answer in passive voice.", a:"s:The note|v:was written|k:by Amy."},
 {type:"write", phase:"Closure · Write the sentence", title:"g:Rewrite: The boy found the book.", art:"book", plain:true,
  who:"The boy", cue:"The book comes first.", a:"s:The book|v:was found|k:by the boy."}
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
  + '<span class="s">■ the thing</span><span class="v">■ be + p.p.</span><span class="k">■ by + who</span></div>';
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

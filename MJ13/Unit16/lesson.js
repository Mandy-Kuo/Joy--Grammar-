// MJ13 Unit 16 · Tag questions with be (am / is / are / was / were)
// Sources: textbook "Listen and say", "Look and circle", "Look and write"; ACT D1–D4, ACT E, ACT F; Unit 16 Quiz (C, D, E).
// Quiz practice keeps only the Quiz's multiple-choice items and the writing parts (no listening, no word spelling).
// Roles: v = be in the statement, k = the tag, s = be in the short answer, g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
// item.beforeGap = blanks in the dialogue line above (item.before).
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "g:You|v:are|g:a tour guide,|k:aren’t you?",
  "g:Yes, I|s:am.|g:/ No,|s:I’m not.",
  "g:She|v:isn’t|g:a musician,|k:is she?",
  "g:Yes, she|s:is.|g:/ No, she|s:isn’t.",
  "g:The clockmaker|v:was|g:fixing the clock,|k:wasn’t he?",
  "g:Yes, he|s:was.|g:/ No, he|s:wasn’t.",
  "g:They|v:were|g:on the way to the concert,|k:weren’t they?",
  "g:Yes, they|s:were.|g:/ No, they|s:weren’t."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"g:Tag questions with|v:be", legend:true, rows:[
  {label:"<b class='v'>positive</b> → <b class='k'>negative tag</b>", ex:"g:You|v:are|g:a tour guide,|k:aren’t you?"},
  {label:"<b class='v'>negative</b> → <b class='k'>positive tag</b>", ex:"g:She|v:isn’t|g:a musician,|k:is she?"},
  {label:"Same <b class='v'>be</b>: am / is / are / was / were", ex:"g:The clockmaker|v:was|g:fixing the clock,|k:wasn’t he?"},
  {label:"The tag uses a pronoun<br><i>Tom → he · the kids → they</i>", ex:"g:Tom|v:is|g:taking a bath,|k:isn’t he?"}
 ]},

 {type:"rule", phase:"Concept", title:"g:Short answers", legend:true, rows:[
  {label:"Yes → <b class='s'>be</b>", ex:"g:Yes, I|s:am.|g:/ Yes, they|s:were."},
  {label:"No → <b class='s'>be + not</b>", ex:"g:No,|s:I’m not.|g:/ No, he|s:wasn’t."},
  {label:"<i>She isn’t a musician, is she?</i><br>She IS a musician →", ex:"g:Yes, she|s:is."},
  {label:"She is NOT a musician →", ex:"g:No, she|s:isn’t."}
 ]},

 {type:"practice", phase:"Concept", title:"g:Make the|k:tag", noFull:true, items:[
  {a:"g:You|v:are|g:tired,|k:aren’t you?", gap:[3,4]},
  {a:"g:He|v:is|g:a clockmaker,|k:isn’t he?", gap:[4,5]},
  {a:"g:It|v:was|g:cold,|k:wasn’t it?", gap:[3,4]},
  {a:"g:They|v:were|g:at home,|k:weren’t they?", gap:[4,5]},
  {a:"g:She|v:isn’t|g:late,|k:is she?", gap:[3,4]},
  {a:"g:We|v:aren’t|g:hungry,|k:are we?", gap:[3,4]},
  {a:"g:Tom|v:wasn’t|g:sick,|k:was he?", gap:[3,4]},
  {a:"g:The kids|v:weren’t|g:noisy,|k:were they?", gap:[4,5]}
 ]},

 // Textbook "Look and circle" 1–2 (the book's two options, in the book's order).
 {type:"practice", phase:"Practice", title:"Look and circle", art:"clockmakers", who:"They", items:[
  {a:"g:A: They|v:weren’t|g:musicians,|k:were they?", gap:[4], choices:["were","weren’t"], correct:"were", choiceRole:"k"},
  {before:"g:A: They|v:weren’t|g:musicians,|k:were they?", a:"g:B: No, they|s:weren’t.", gap:[3], choices:["were","weren’t"], correct:"weren’t", choiceRole:"s"}
 ]},
 {type:"practice", phase:"Practice", title:"Look and circle", art:"tourguide", who:"The man", items:[
  {a:"g:A: The man|v:is|g:a tour guide,|k:isn’t he?", gap:[7], choices:["isn’t","wasn’t"], correct:"isn’t", choiceRole:"k"},
  {before:"g:A: The man|v:is|g:a tour guide,|k:isn’t he?", a:"g:B: Yes, he|s:is.", gap:[3], choices:["is","was"], correct:"is", choiceRole:"s"}
 ]},

 // Textbook "Look and write" 1–4 (blanks as printed).
 {type:"practice", phase:"Practice", title:"Look and write", art:"park", who:"We",
  before:"g:A: We|v:were|g:at the park then,|k:weren’t we?", beforeGap:[7], a:"g:B: Yes, we|s:were.", gap:[3]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"videogame", who:"They",
  before:"g:A: They|v:aren’t|g:studying in the bedroom,|k:are they?", beforeGap:[7], a:"g:B: No, they|s:aren’t.", gap:[3]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"bath", who:"Tom",
  before:"g:A: Tom|v:is|g:taking a bath,|k:isn’t he?", beforeGap:[2], a:"g:B: Yes, he|s:is.", gap:[1,3]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"school", who:"Joy School",
  before:"g:A: You|v:were|g:at Joy School yesterday,|k:weren’t you?", a:"g:B: Yes, I|s:was.", gap:[1,2,3],
  note:"Another answer: No, I wasn’t."},

 // ACT D1–D4 as printed, plus a new item.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"g:Andy: Your sister|v:is|g:a tour guide,|k:isn’t she?", after:"g:Julie: No, but she used to be.",
   gap:[7], choices:["isn’t","wasn’t","doesn’t","didn’t"], correct:"isn’t", choiceRole:"k", note:"is → isn’t"},
  {before:"g:Becky: David|v:was|g:mopping the floor at 2 p.m.,|k:wasn’t he?", a:"g:Kelly: Yes, he|s:was.",
   gap:[3], choices:["is","did","was","will"], correct:"was", choiceRole:"s", note:"was … wasn’t he? → Yes, he was."},
  {a:"g:Rosa: The kids|v:were|g:at the playground,|k:weren’t they?", after:"g:Tony: No. They were at home.",
   gap:[3], choices:["are","were","aren’t","weren’t"], correct:"were", choiceRole:"v", note:"weren’t they? → were"},
  {a:"g:Meg: What do you do?", after:"g:Bill: I’m a clockmaker.",
   gap:[1,2,3,4], choices:["How do you do?","What do you do?","How are you doing?","What have you done?"], correct:"What do you do?", choiceRole:"g"},
  {a:"g:Mia: The cookies|v:were|g:delicious,|k:weren’t they?", after:"g:Leo: Yes, they were.",
   gap:[5], choices:["were","weren’t","aren’t","didn’t"], correct:"weren’t", choiceRole:"k", note:"were → weren’t"}
 ]},

 // ACT E as printed, plus a new item.
 {type:"practice", phase:"Practice", title:"Rewrite as a tag question", items:[
  {cue:"The scenery is amazing. (Example)", a:"g:The scenery|v:is|g:amazing,|k:isn’t it?", gap:[]},
  {cue:"Mrs. Martin is not very intelligent.", a:"g:Mrs. Martin|v:is not|g:very intelligent,|k:is she?", gap:[6,7]},
  {cue:"You were a clockmaker.", a:"g:You|v:were|g:a clockmaker,|k:weren’t you?", gap:[4,5]},
  {cue:"Ken and Amy are classmates.", a:"g:Ken and Amy|v:are|g:classmates,|k:aren’t they?", gap:[5,6]}
 ]},

 // ACT F1–F3 as printed.
 {type:"practice", phase:"Practice", title:"Look and answer", art:"daydream", who:"The student",
  before:"g:The student|v:was|g:paying attention to the teacher,|k:wasn’t she?", a:"g:No, she|s:wasn’t.", gap:[1,2]},
 {type:"practice", phase:"Practice", title:"Look and answer", art:"guitar", who:"Benny",
  before:"g:Benny|v:is|g:good at playing the guitar,|k:isn’t he?", a:"g:Yes, he|s:is.", gap:[1,2]},
 {type:"practice", phase:"Practice", title:"Look and answer", art:"noisy", who:"The kids",
  before:"g:The kids|v:are|g:playing silently,|k:aren’t they?", a:"g:No, they|s:aren’t.", gap:[0,1,2]},

 // Quiz practice: the Unit 16 Quiz C1–C3 (multiple choice), D1–D4 and E1–E2 as printed.
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"g:Mom and Dad|v:are|g:cleaning the kitchen,|k:aren’t they?",
   gap:[7], choices:["isn’t","aren’t","don’t","doesn’t"], correct:"aren’t", choiceRole:"k", note:"are → aren’t"},
  {before:"g:Rick: You|v:were|g:using your phone during the meeting,|k:weren’t you?", a:"g:Ann: No, I|s:wasn’t.",
   gap:[3], choices:["am","am not","was","wasn’t"], correct:"wasn’t", choiceRole:"s", note:"you were → I was / I wasn’t"},
  {a:"g:Ivy|v:wasn’t|g:dancing in the classroom then,|k:was she?",
   gap:[1], choices:["isn’t","wasn’t","doesn’t","didn’t"], correct:"wasn’t", choiceRole:"v", note:"was she? → wasn’t"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Complete the tag question", items:[
  {a:"g:The kids|v:are|g:elementary school students,|k:aren’t they?", gap:[6,7]},
  {a:"g:Ms. Park|v:is|g:a musician,|k:isn’t she?", gap:[5,6]},
  {a:"g:The young man|v:was not|g:rowing a boat,|k:was he?", gap:[8,9]},
  {a:"g:We|v:were not|g:using computers then,|k:were we?", gap:[6,7]}
 ]},
 {type:"write", phase:"Quiz practice · Look and answer", title:"g:She|v:is not|g:a tour guide,|k:is she?", art:"quizguide", who:"She",
  a:"g:Yes, she|s:is|g:(a tour guide)."},
 {type:"write", phase:"Quiz practice · Look and answer", title:"g:The girl|v:is|g:strong enough to carry the bag,|k:isn’t she?", art:"quizbag", who:"The girl",
  a:"g:No, she|s:is not|g:(strong enough to carry the bag).", note:"Another answer: No, she isn’t."},

 // Closure: new pictures, new questions in the same pattern.
 {type:"write", phase:"Closure · Answer the question", title:"g:The girls|v:are|g:swimming in the pool,|k:aren’t they?", art:"swim", who:"The girls",
  a:"g:Yes, they|s:are."},
 {type:"write", phase:"Closure · Answer the question", title:"g:Ben|v:was|g:sleeping at 10 p.m.,|k:wasn’t he?", art:"comic", who:"Ben", time:"10 p.m.",
  a:"g:No, he|s:wasn’t.|g:He was reading a comic book."}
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
  + '<span class="v">■ be (statement)</span><span class="k">■ tag</span><span class="s">■ short answer</span></div>';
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

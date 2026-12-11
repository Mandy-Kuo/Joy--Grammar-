// MJ13 Unit 19 · How long did you spend + V-ing? / someone + spent + time + V-ing
// Sources: textbook "Listen and say", "Look and write" 1–5, ACT D1–D3, ACT E1–E4; Unit 19 Quiz (C, D).
// Quiz practice keeps only the Quiz's multiple-choice items and the writing part (no listening, no word spelling).
// Roles: v = spend / spent, s = time, k = V-ing, g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const LILY = '<div class="sched"><b>Lily’s Schedule</b>'
 + '<span><i>9–11 a.m.</i> Study English</span><span><i>1–4 p.m.</i> Write the history report</span>'
 + '<span><i>6–7 p.m.</i> Do housework</span><span><i>7–7:30 p.m.</i> Practice the piano</span></div>';
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "g:How long did you|v:spend|k:decorating|g:the blackboard?",
  "g:I|v:spent|s:20 minutes|k:decorating|g:the blackboard."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"v:spend|s:+ time|k:+ V-ing", legend:true, rows:[
  {label:"Ask: <b>How long</b> did you <b class='v'>spend</b> + <b class='k'>V-ing</b> …?", ex:"g:How long did you|v:spend|k:decorating|g:the blackboard?"},
  {label:"Answer: someone + <b class='v'>spent</b> + <b class='s'>time</b> + <b class='k'>V-ing</b>", ex:"g:I|v:spent|s:20 minutes|k:decorating|g:the blackboard."},
  {label:"After spend + time → <b class='k'>V-ing</b> (✗ to clean, ✗ clean)", ex:"g:She|v:spent|s:five minutes|k:cleaning|g:the blackboard."}
 ]},

 {type:"rule", phase:"Concept", title:"g:Answer in the same tense", rows:[
  {label:"<b>do</b> … spend? → <b class='v'>spend</b>", ex:"g:I|v:spend|s:15 minutes|k:taking|g:a shower every day."},
  {label:"<b>did</b> … spend? → <b class='v'>spent</b>", ex:"g:She|v:spent|s:five minutes|k:cleaning|g:the blackboard."},
  {label:"<b>has</b> … spent? → <b class='v'>has spent</b>", ex:"g:He|v:has spent|s:ten minutes|k:cutting|g:the watermelons."},
  {label:"<b>will</b> spend → <b class='v'>will spend</b>", ex:"g:The students|v:will spend|s:some time|k:cleaning|g:the blackboard."}
 ]},

 {type:"practice", phase:"Concept", title:"v:spend|s:+ time|k:+ V-ing", items:[
  {cue:"Tom / two hours / play video games (yesterday)", a:"g:Tom|v:spent|s:two hours|k:playing|g:video games yesterday.", gap:[1,2,3,4]},
  {cue:"My mom / an hour / cook dinner (last night)", a:"g:My mom|v:spent|s:an hour|k:cooking|g:dinner last night.", gap:[2,3,4,5]},
  {cue:"We / all morning / clean the house (last Sunday)", a:"g:We|v:spent|s:all morning|k:cleaning|g:the house last Sunday.", gap:[1,2,3,4]},
  {cue:"I / 30 minutes / walk to school (every day)", a:"g:I|v:spend|s:30 minutes|k:walking|g:to school every day.", gap:[1,2,3,4]},
  {cue:"Lisa / three hours / write the report (so far)", a:"g:Lisa|v:has spent|s:three hours|k:writing|g:the report so far.", gap:[1,2,3,4,5]},
  {cue:"How long / Ben / spend / swim (yesterday)?", a:"g:How long did Ben|v:spend|k:swimming|g:yesterday?", gap:[0,1,2,4,5]}
 ]},

 // Textbook "Look and write" 1–5 (time cue under each picture, as in the book).
 {type:"practice", phase:"Practice", title:"Look and write", art:"blackboard", who:"Amy", time:"🕒 five minutes",
  cue:"How long did Amy spend cleaning the blackboard?", a:"g:She|v:spent|s:five minutes|k:cleaning|g:the blackboard.", gap:[1,2,3,4]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"watermelon", who:"David", time:"🕒 ten minutes",
  cue:"How long has David spent cutting the watermelons?", a:"g:He|v:has spent|s:ten minutes|k:cutting|g:the watermelons.", gap:[3,4,5]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"rainbow", who:"the kids", time:"🕒 half an hour",
  cue:"How long did the kids spend painting the rainbow?", a:"g:They|v:spent|s:half an hour|k:painting|g:the rainbow.", gap:[1,2,3,4,5]},
 {type:"write", phase:"Practice", title:"Look and write", art:"sidewalk", who:"the man", time:"🕒 all afternoon",
  cue:"How long has the man spent sweeping the sidewalk?", a:"g:He|v:has spent|s:all afternoon|k:sweeping|g:the sidewalk."},
 {type:"write", phase:"Practice", title:"Look and write", art:"shower", who:"You", time:"🕒 ?",
  cue:"How long do you spend taking a shower every day?", a:"g:I|v:spend|s:15 minutes|k:taking|g:a shower every day.", note:"Answers may vary."},

 {type:"practice", phase:"Speaking", title:"Ask and answer", items:[
  {cue:"How long did you spend doing your homework yesterday?", a:"g:I|v:spent|s:one hour|k:doing|g:my homework yesterday.", gap:[1,2,3,4], note:"Answers may vary."},
  {cue:"How long do you spend brushing your teeth every day?", a:"g:I|v:spend|s:three minutes|k:brushing|g:my teeth every day.", gap:[1,2,3,4], note:"Answers may vary."},
  {cue:"How long did you spend watching TV last night?", a:"g:I|v:spent|s:half an hour|k:watching|g:TV last night.", gap:[1,2,3,4,5], note:"Answers may vary."},
  {cue:"How long will you spend studying for the test?", a:"g:I|v:will spend|s:two hours|k:studying|g:for the test.", gap:[1,2,3,4,5], note:"Answers may vary."}
 ]},

 // ACT D1–D3 as printed, plus a new item.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"g:The children|v:spent|s:two hours|k:decorating|g:the Christmas tree.",
   gap:[5], choices:["decorate","decorated","decorating","to decorate"], correct:"decorating", choiceRole:"k", note:"spend + time + V-ing"},
  {a:"g:Alan:|s:How long|g:did the artist|v:spend|k:painting|g:the picture on the wall?", after:"g:Jane: Half a day.",
   gap:[1,2], choices:["When","Where","How long","How much"], correct:"How long", choiceRole:"s", note:"How long …? → time"},
  {before:"g:Ben: How long does Randy|v:spend|g:in the gym every day?", a:"g:Jeff:|s:About an hour.|g:Exercise has become a part of his life.",
   gap:[1,2,3], choices:["For a year.","About an hour.","Twice a week.","Since he left school."], correct:"About an hour.", choiceRole:"s"},
  {a:"g:Mom|v:spent|s:an hour|k:cleaning|g:the kitchen last night.",
   gap:[4], choices:["clean","cleaned","cleaning","to clean"], correct:"cleaning", choiceRole:"k", note:"spend + time + V-ing"}
 ]},

 // ACT E as printed.
 {type:"practice", phase:"Practice", title:"Unscramble the sentence", items:[
  {words:["spent","painting the rainbow","an hour"], a:"g:I|v:spent|s:an hour|k:painting|g:the rainbow.", gap:[1,2,3,4,5,6]},
  {words:["preparing for","How long","spend"], a:"g:How long did the street vendors|v:spend|k:preparing|g:for the street fair?", gap:[0,1,6,7,8]},
  {words:["cleaning the blackboard","will spend","some time"], a:"g:The students|v:will spend|s:some time|k:cleaning|g:the blackboard.", gap:[2,3,4,5,6,7,8]},
  {words:["How long","did","spend","Tom","washing the watermelons","?"], a:"g:How long did Tom|v:spend|k:washing|g:the watermelons?", gap:[0,1,2,3,4,5,6,7]}
 ]},

 // Quiz practice: the Unit 19 Quiz C1–C3 (multiple choice) and D1–D4 (Lily's schedule) as printed.
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"g:Joseph|v:spent|s:half an hour|k:sweeping|g:the sidewalk.",
   gap:[1], choices:["spent","took","cost","paid"], correct:"spent", choiceRole:"v", note:"someone + spent + time + V-ing"},
  {a:"g:Linda|v:spent|s:the whole morning|k:making|g:pizza today.",
   gap:[5], choices:["make","made","to make","making"], correct:"making", choiceRole:"k", note:"spend + time + V-ing"},
  {a:"g:Joe:|s:How long|g:did you|v:spend|k:cutting|g:the papayas?", after:"g:Tom: Ten minutes.",
   gap:[1,2], choices:["How","How much","How long","How many"], correct:"How long", choiceRole:"s", note:"How long …? → time"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Read and answer the question", items:[
  {cue:LILY + "How long did Lily spend studying English?", a:"g:She|v:spent|s:two hours|k:studying|g:English.", gap:[2,3,4]},
  {cue:LILY + "How long did Lily spend writing the history report?", a:"g:She|v:spent|s:three hours|k:writing|g:the history report.", gap:[2,3,4,5,6,7]},
  {cue:LILY + "How long did Lily spend doing housework?", a:"g:She|v:spent|s:an hour|k:doing|g:housework.", gap:[0,1,2,3,4,5], note:"Another answer: She spent one hour doing housework."},
  {cue:LILY + "How long did Lily spend practicing the piano?", a:"g:She|v:spent|s:half an hour|k:practicing|g:the piano.", gap:[0,1,2,3,4,5,6,7], note:"Another answer: She spent 30 minutes practicing the piano."}
 ]},

 // Closure: new pictures, new questions in the same pattern.
 {type:"write", phase:"Closure · Answer the question", title:"g:How long did Ben spend washing the car?", art:"carwash", who:"Ben", time:"🕒 an hour",
  a:"g:He|v:spent|s:an hour|k:washing|g:the car."},
 {type:"write", phase:"Closure · Answer the question", title:"g:How long has Mia spent decorating the cake?", art:"cake", who:"Mia", time:"🕒 two hours",
  a:"g:She|v:has spent|s:two hours|k:decorating|g:the cake."}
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
  + '<span class="v">■ spend / spent</span><span class="s">■ time</span><span class="k">■ V-ing</span></div>';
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

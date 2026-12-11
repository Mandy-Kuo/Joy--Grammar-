// MJ13 Unit 17 · Tag questions with do / does / did: "Joe hunts once a year, doesn’t he?" / "They didn’t win the race, did they?"
// Sources: textbook "Listen and say", "Look and write", ACT D, ACT E, ACT F; Unit 17 Quiz (C, F). No "Look and say" page was sent.
// Quiz practice keeps only the Quiz's multiple-choice items and the writing part (no listening, no word translation).
// Roles: v = the verb in the statement, k = the tag (doesn’t he? / did they?), s = the short answer, g = the rest.
// A "\n" in a sentence starts a new line (dialogues); gap numbers keep counting across lines.
// before = a line shown above, after = a line shown below (no blanks); alt = another answer, shown with the answer.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "g:Joe|v:hunts|g:once a year,|k:doesn’t he?",
  "s:Yes, he does.\ns:No, he doesn’t.",
  "g:They|v:didn’t win|g:the race,|k:did they?",
  "s:Yes, they did.\ns:No, they didn’t."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"g:Statement,|k:tag?", legend:true, rows:[
  {label:"Statement <b>+</b> → tag <b>−</b>", ex:"g:Joe|v:hunts|g:once a year,|k:doesn’t he?"},
  {label:"Statement <b>−</b> → tag <b>+</b>", ex:"g:They|v:didn’t win|g:the race,|k:did they?"},
  {label:"Answer with the same helper: <b class='s'>do / does / did</b>", ex:"s:Yes, he does.|g:/|s:No, they didn’t."}
 ]},

 {type:"rule", phase:"Concept", title:"g:Which helper?", rows:[
  {label:"he / she / it + <b class='v'>V-s</b> → <b class='k'>doesn’t</b> / <b class='k'>does</b>", ex:"g:Tina|v:likes|g:cats,|k:doesn’t she?"},
  {label:"I / you / we / they + <b class='v'>V</b> → <b class='k'>don’t</b> / <b class='k'>do</b>", ex:"g:You|v:know|g:Ivy,|k:don’t you?"},
  {label:"Past: <b class='v'>won / saw / played</b> / <b class='v'>didn’t V</b> → <b class='k'>didn’t</b> / <b class='k'>did</b>", ex:"g:The boy|v:won|g:the game,|k:didn’t he?"},
  {label:"Names → <b class='k'>he / she / it / they</b>", ex:"g:Peter → he · the room → it · the students → they"}
 ]},

 {type:"practice", phase:"Concept", title:"g:Add the|k:tag", items:[
  {a:"g:Tina|v:likes|g:cats,|k:doesn’t she?", gap:[3,4]},
  {a:"g:Your brothers|v:play|g:soccer,|k:don’t they?", gap:[4,5]},
  {a:"g:Mr. Wang|v:didn’t come|g:to school,|k:did he?", gap:[6,7]},
  {a:"g:The dog|v:runs|g:fast,|k:doesn’t it?", gap:[4,5]},
  {a:"g:You|v:didn’t eat|g:my cake,|k:did you?", gap:[5,6]},
  {a:"g:Kelly|v:doesn’t eat|g:meat,|k:does she?", gap:[4,5]}
 ]},

 // Textbook "Look and write" 1–4 (book blanks only).
 {type:"practice", phase:"Practice", title:"Look and write", art:"reporter", who:"The reporter", noFull:true,
  a:"g:A: The reporter|v:saw|g:the flying man,|k:didn’t she?\ng:B:|s:Yes, she did.", gap:[7,12]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"room", who:"The room", noFull:true,
  a:"g:A: The room|v:doesn’t look|g:big,|k:does it?\ng:B:|s:No, it doesn’t.", gap:[6,11]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"trophy", who:"The boy", noFull:true,
  a:"g:A: The boy|v:won|g:the game,|k:didn’t he?\ng:B:|s:Yes, he did.", gap:[6,10,11]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"hunter", who:"Peter", noFull:true,
  a:"g:A: Peter|v:wants|g:to go hunting,|k:doesn’t he?\ng:B:|s:Yes, he does.", gap:[6,10,11]},

 // ACT D1–D4 as printed.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"g:Helen|v:loves|g:taking pictures,|k:doesn’t she?", after:"g:I’m thinking about getting her a camera for her birthday.",
   gap:[4], choices:["isn’t","doesn’t","wasn’t","didn’t"], correct:"doesn’t", choiceRole:"k", note:"loves (+) → doesn’t she?"},
  {a:"g:Luke: Rosa|v:read|g:the English magazine,|k:didn’t she?", after:"g:Kate: No. She didn’t have time.",
   gap:[6], choices:["is","was","doesn’t","didn’t"], correct:"didn’t", choiceRole:"k", note:"read = past here (She didn’t have time.) → didn’t she?"},
  {a:"g:Ian, you|v:don’t know|g:Ivy,|k:do you?", after:"g:Let me introduce her to you.",
   gap:[5,6], choices:["do you","don’t you","does he","doesn’t he"], correct:"do you", choiceRole:"k", note:"don’t know (−) → do you?"},
  {before:"g:Pam: It’s so dark in here. You|v:don’t have|g:a flashlight with you,|k:do you?",
   a:"g:Kim:|s:No, I don’t.|g:But I can use my cellphone.",
   gap:[2,3], choices:["I do","you have","I don’t","you don’t"], correct:"I don’t", choiceRole:"s", note:"do you? → No, I don’t."}
 ]},

 // ACT E as printed.
 {type:"practice", phase:"Practice", title:"Rewrite as a tag question", items:[
  {cue:"Your sister likes chocolate. (Example)", a:"g:Your sister|v:likes|g:chocolate,|k:doesn’t she?", gap:[]},
  {cue:"The mother hugs her child gently.", a:"g:The mother|v:hugs|g:her child gently,|k:doesn’t she?", gap:[6,7]},
  {cue:"They tidied up the space.", a:"g:They|v:tidied up|g:the space,|k:didn’t they?", gap:[5,6]}
 ]},

 // ACT F 1–3 as printed (book blanks only; F3 = the whole answer line).
 {type:"practice", phase:"Practice", title:"Look and answer", art:"testpaper", who:"Kevin", noFull:true,
  a:"g:Kevin|v:passed|g:the test,|k:didn’t he?\ns:No, he didn’t.", gap:[7,8]},
 {type:"practice", phase:"Practice", title:"Look and answer", art:"lock", who:"The lock", noFull:true,
  a:"g:The lock|v:looks|g:old,|k:doesn’t it?\ns:Yes, it does.", gap:[7,8]},
 {type:"practice", phase:"Practice", title:"Look and answer", art:"police", who:"The police officers", noFull:true,
  a:"g:The police officers|v:caught|g:the robber,|k:didn’t they?\ns:Yes, they did.", gap:[8,9,10]},

 // Quiz practice: the Unit 17 Quiz C1–C3 (multiple choice), D1–D3, E1–E3 and F1–F2 (unscramble) as printed.
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"g:The child|v:doesn’t like|g:chocolate,|k:does she?",
   gap:[5], choices:["did","is","does","was"], correct:"does", choiceRole:"k", note:"doesn’t like (−) → does she?"},
  {a:"g:Fiona|v:put|g:the box under the table,|k:didn’t she?",
   gap:[7], choices:["doesn’t","didn’t","isn’t","wasn’t"], correct:"didn’t", choiceRole:"k", note:"put (not puts) = past → didn’t she?"},
  {before:"g:Samuel is good at art.", a:"g:He|v:designed|g:this pair of shoes,|k:didn’t he?",
   gap:[1], choices:["designed","designs","didn’t design","doesn’t design"], correct:"designed", choiceRole:"v", note:"didn’t he? → past (+): designed"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Complete the tag question", items:[
  {a:"g:The old man|v:looks|g:energetic,|k:doesn’t he?", gap:[5,6]},
  {a:"g:The students|v:cleaned|g:the garden together,|k:didn’t they?", gap:[6,7]},
  {a:"g:Your mom|v:doesn’t work|g:here,|k:does she?", gap:[5,6]}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Answer the question", noFull:true, items:[
  {before:"g:Ivy: You|v:didn’t lie|g:to me,|k:did you?", a:"g:Ian:|s:No, I didn’t.", gap:[2,3]},
  {before:"g:Tom: Your parents|v:live|g:with you,|k:don’t they?", a:"g:Kim:|s:Yes, they do.", gap:[2,3]},
  {before:"g:May: The man|v:doesn’t know|g:you well,|k:does he?", a:"g:Leo:|s:Yes, he does.", gap:[2,3]}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Unscramble the sentence", items:[
  {words:["she","pass the hammer","did","to you",","], a:"g:Mary|v:didn’t pass|g:the hammer to you,|k:did she?", gap:[2,3,4,5,6,7,8]},
  {words:["likes","he","doesn’t","hunting","Joe",",","?"], a:"g:Joe|v:likes|g:hunting,|k:doesn’t he?", gap:[0,1,2,3,4]}
 ]},

 // Closure: new pictures, new questions in the same pattern.
 {type:"write", phase:"Closure · Look and answer", title:"g:Lily|v:plays|g:the violin every day,|k:doesn’t she?", art:"violin", who:"Lily",
  a:"s:Yes, she does.", alt:"g:Yes, she plays the violin every day."},
 {type:"write", phase:"Closure · Look and answer", title:"g:The children|v:made|g:a cake,|k:didn’t they?", art:"cake", who:"The children",
  a:"s:Yes, they did.", alt:"g:Yes, they made a chocolate cake."}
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

function sentenceParts(source, gaps = [], position = 0) {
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
 }).join(" ").replace(/ (<span class="k">,<\/span>)/g, "$1");
}

function wordCount(line) {
 return line.split("|").reduce((n, part) => n + (/^[svkg]:/.test(part) ? part.slice(2) : part).split(" ").length, 0);
}

function sentence(source, gaps) {
 let start = 0;
 return source.split("\n").map(line => {
  const html = '<div class="sentence">' + sentenceParts(line, gaps, start) + '</div>';
  start += wordCount(line);
  return html;
 }).join("");
}

function legend() {
 return '<div class="legend" aria-label="Colour key">'
  + '<span class="v">■ verb</span><span class="k">■ tag question</span><span class="s">■ short answer</span></div>';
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
 $("task").innerHTML = full ? line : bank + (item.before ? sentence(item.before) : "") + (item.noSentence ? "" : sentence(item.a, item.gap));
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
  if (item.alt) answer.insertAdjacentHTML("beforeend", '<div class="cue-text">Another answer:</div>' + sentence(item.alt));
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

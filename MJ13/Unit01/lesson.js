// MJ13 Unit 1 · Present Perfect
// Sources: textbook "Listen and say" + "Look and write" (p. 19), ACT pp. 4–5 (D, E, F), Unit 1 Quiz (A, C, D).
// The Quiz's own grammar questions are practised in the "Quiz practice" slides; extra items follow the same patterns.
// Roles: s = subject, v = have/has + past participle, k = time / signal words, g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "s:The salesman|v:hasn’t sold|g:any cars|k:yet.",
  "s:The artist|v:has been|g:to Canada|k:twice.",
  "s:The fishermen|v:have worked|g:on the ship|k:since|g:last year.",
  "s:The housewives|v:have been|g:busy|k:for|g:hours."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"v:have / has|+ past participle", legend:true, rows:[
  {label:"one person / thing → <b class='v'>has</b>", ex:"s:The artist|v:has been|g:ill."},
  {label:"two or more · I · you · we · they → <b class='v'>have</b>", ex:"s:The fishermen|v:have caught|g:a lot of fish."},
  {label:"<b class='k'>for</b> + how long", ex:"k:for|g:ten minutes · two days · hours"},
  {label:"<b class='k'>since</b> + when it started", ex:"k:since|g:Monday · last year · 4 a.m."}
 ]},

 {type:"rule", phase:"Concept", title:"k:yet · already · ever · never", rows:[
  {label:"<b class='k'>yet</b> → at the end (No / questions)", ex:"s:The salesman|v:hasn’t sold|g:any cars|k:yet."},
  {label:"", ex:"v:Has|s:the rain|v:stopped|k:yet?"},
  {label:"<b class='k'>already</b> → between have/has and the verb", ex:"s:They|v:have|k:already|v:got|g:in the taxi."},
  {label:"<b class='k'>ever</b> (questions) · <b class='k'>never</b>", ex:"v:Have|s:you|k:ever|v:been|g:to Japan?"},
  {label:"", ex:"s:The old man|v:has|k:never|v:had|g:a visitor."},
  {label:"<b class='k'>once · twice</b> → at the end", ex:"s:The artist|v:has been|g:to Canada|k:twice."}
 ]},

 {type:"practice", phase:"Concept", title:"Past participles", noFull:true, items:[
  {a:"arrive →|v:arrived", gap:[2]},
  {a:"catch →|v:caught", gap:[2]},
  {a:"be →|v:been", gap:[2]},
  {a:"search →|v:searched", gap:[2]},
  {a:"study →|v:studied", gap:[2]},
  {a:"stop →|v:stopped", gap:[2]},
  {a:"sell →|v:sold", gap:[2]},
  {a:"take →|v:taken", gap:[2]},
  {a:"go →|v:gone", gap:[2]},
  {a:"have →|v:had", gap:[2]}
 ]},

 // Textbook "Look and write" 1 is the book's own example.
 {type:"model", phase:"Teacher model", title:"At the airport", art:"airport", who:"Ben · the businessman",
  cue:"the businessman / arrive at the airport", a:"s:The businessman|v:has arrived|g:at the airport."},

 // Textbook "Look and write" 2–5.
 {type:"practice", phase:"Practice", title:"From Monday to now", art:"ill", who:"Eva · the artist", time:"Mon. → Wed. (now)",
  cue:"the artist / ill / Monday", a:"s:The artist|v:has been|g:ill|k:since|g:Monday.", gap:[2,3,4,5]},
 {type:"practice", phase:"Practice", title:"A good catch", art:"fish", who:"Tom and Leo · the fishermen",
  cue:"the fishermen / catch a lot of fish", a:"s:The fishermen|v:have caught|g:a lot of fish.", gap:[2,3]},
 {type:"practice", phase:"Practice", title:"Ten minutes", art:"dizzy", who:"Max · the salesman", time:"10:20 → 10:30 (now)",
  cue:"the salesman / dizzy / ten minutes", a:"s:The salesman|v:has been|g:dizzy|k:for|g:ten minutes.", gap:[2,3,4,5]},
 {type:"write", phase:"Practice", title:"Two days", art:"mouse", who:"Amy and Sam · the shopkeepers", time:"2/3 → 2/4 (now)",
  cue:"the shopkeepers / search for the mouse / two days", a:"s:The shopkeepers|v:have searched|g:for the mouse|k:for|g:two days."},

 // Speaking, from ACT D4 and D5.
 {type:"practice", phase:"Speaking", title:"Ask and answer", items:[
  {cue:"Stan: I have been a computer salesman since last September.",
   a:"k:How long|v:have|s:you|v:been|g:a computer salesman?", gap:[0,1,2,3,4]},
  {cue:"Sally: Have you turned on the heater? I’m feeling cold.",
   a:"Sam:|k:Not yet.|I’ll do it now.", gap:[1,2]}
 ]},

 // ACT D1 and D2 as printed; the other three follow Quiz C1–C3 with new sentences.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"s:Tony|v:has been|g:a fisherman|k:for|g:seven years.",
   gap:[5], choices:["in","for","from","since"], correct:"for", choiceRole:"k"},
  {a:"s:We|v:have visited|g:four churches|k:since|s:we|v:arrived|g:in England.",
   gap:[7], choices:["arrive","arrived","have arrived","were arriving"], correct:"arrived", choiceRole:"v"},
  {a:"s:The baker|v:has made|g:bread|k:since|g:5 a.m.",
   gap:[5], choices:["for","since","from","to"], correct:"since", choiceRole:"k"},
  {a:"s:The housewives|v:have been|g:busy|k:for|g:hours.",
   gap:[2,3], choices:["been","has","has been","have been"], correct:"have been", choiceRole:"v"},
  {a:"s:We|v:have eaten|g:lunch.", after:"Let’s go to the park now.",
   gap:[1,2], choices:["eat","eating","has eaten","have eaten"], correct:"have eaten", choiceRole:"v"}
 ]},

 {type:"rule", phase:"Concept", title:"v:been to|or|v:gone to?", rows:[
  {label:"<b class='v'>has been to</b> = went there and came back", ex:"s:The artist|v:has been|g:to Canada|k:twice."},
  {label:"<b class='v'>has gone to</b> = is there now", ex:"s:Betty|v:has gone|g:to the grocery store."}
 ]},

 // ACT E3.
 {type:"practice", phase:"Practice", title:"k:Where|v:has|s:Betty|v:gone?", art:"betty-shop", plain:true, who:"Betty", sign:"Grocery Store",
  a:"s:She|v:has gone|g:to the grocery store.", gap:[1,2,5,6]},

 {type:"practice", phase:"Practice", title:"been or gone?", items:[
  {a:"s:Betty|g:isn’t at home.|s:She|v:has gone|g:to the grocery store.",
   gap:[6], choices:["been","gone"], correct:"gone", choiceRole:"v"},
  {a:"s:The artist|g:is at home now.|s:She|v:has been|g:to Canada|k:twice.",
   gap:[8], choices:["been","gone"], correct:"been", choiceRole:"v"},
  {a:"v:Have|s:you|k:ever|v:been|g:to Japan?",
   gap:[3], choices:["been","gone"], correct:"been", choiceRole:"v"}
 ]},

 // ACT F1 and F2.
 {type:"practice", phase:"Practice", title:"Put the words in order", items:[
  {words:["ever","Have","you","Japan","been to","?"],
   a:"v:Have|s:you|k:ever|v:been|g:to Japan?", gap:[0,1,2,3,4,5]},
  {words:["The old man","had","a visitor","has","never"],
   a:"s:The old man|v:has|k:never|v:had|g:a visitor.", gap:[0,1,2,3,4,5,6,7]}
 ]},

 // ACT E1 and E2.
 {type:"practice", phase:"Practice", title:"k:How long|v:has|s:Mike|v:been|g:a businessman?", art:"mike", plain:true, who:"Mike",
  time:"June → October (now)", a:"s:He|v:has been|g:a businessman|k:for|g:five months.", gap:[1,2,4,5]},
 {type:"practice", phase:"Practice", title:"v:Has|s:Jane|v:taken out|g:the garbage|k:yet?", art:"jane-restored", plain:true, who:"Jane",
  a:"No,|s:she|v:hasn’t taken out|g:the garbage|k:yet.", gap:[1,2,3,4,5,6,7]},

 // Quiz practice: the Unit 1 Quiz grammar questions as printed (A1–A2, C1–C3, D1–D3).
 {type:"model", phase:"Quiz practice", title:"Listen and say", lines:[
  "s:They|v:have lived|g:in the house|k:since|g:July.",
  "s:The businessmen|v:have|k:already|v:got|g:in the taxi."
 ]},
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"s:The fishermen|v:have caught|g:many fish|k:since|g:4 a.m.",
   gap:[6], choices:["for","since","from","to"], correct:"since", choiceRole:"k"},
  {a:"s:The singer|v:has been|g:dizzy|k:for|g:thirty minutes.",
   gap:[2,3], choices:["been","has","has been","have been"], correct:"has been", choiceRole:"v"},
  {a:"s:I|v:have finished|g:my homework.", after:"Let’s go play ball now.",
   gap:[1,2], choices:["finish","finishing","has finished","have finished"], correct:"have finished", choiceRole:"v"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"k:How long|v:has|s:the girl|v:studied|g:English?", art:"studying-english", plain:true,
  who:"The girl", time:"Age 7 → Age 17 (now)", a:"s:She|v:has studied|g:English|k:for|g:ten years.", gap:[1,2,4]},
 {type:"practice", phase:"Quiz practice", title:"k:How long|v:has|s:Rita|v:been|g:sick?", art:"rita", plain:true,
  who:"Rita", time:"2/15 → now", a:"s:She|v:has been|g:sick|k:since|g:February 15.", gap:[1,2,4]},
 {type:"write", phase:"Quiz practice", title:"v:Has|s:the rain|v:stopped?", art:"rain", plain:true,
  who:"The rain", a:"g:No,|s:it|v:hasn’t stopped|k:yet.", note:"Short answer: No, it hasn’t."},

 // Closure: two new questions on the Quiz D pictures, answered a different way.
 {type:"write", phase:"Closure · Write the sentence", title:"k:How long|v:has|s:the girl|v:studied|g:English?", art:"studying-english", plain:true,
  who:"Mia", time:"Age 7 → Age 17 (now)", cue:"Answer with since.", a:"s:She|v:has studied|g:English|k:since|s:she|g:was seven."},
 {type:"write", phase:"Closure · Write the sentence", title:"k:How long|v:has|s:Rita|v:been|g:sick?", art:"rita", plain:true,
  who:"Rita · sick", time:"February 15 → March 15 (now)", cue:"Answer with for.", a:"s:She|v:has been|g:sick|k:for|g:a month."}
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
  + '<span class="s">■ who</span><span class="v">■ have / has + past participle</span><span class="k">■ time words</span></div>';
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
 $("task").innerHTML = full ? line : bank + sentence(item.a, item.gap);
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
    + '<img alt="' + slide.who + '" src="art/' + slide.art + '.webp?v=2"><b>' + slide.who + '</b>'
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

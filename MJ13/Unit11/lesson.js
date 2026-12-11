// MJ13 Unit 11 · hear / listen to / see / watch / feel + who / what + V / V-ing
// Sources: textbook "Listen and say", "Look and write"; ACT D1–D4, ACT E; Unit 11 Quiz (D, E; A pictures for closure).
// Quiz practice keeps only the Quiz's multiple-choice items and the writing part (no listening, no word spelling).
// Roles: v = hear / see / feel (sense verb), s = who / what, k = V / V-ing, g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "g:We|v:heard|s:the kid|k:laugh|g:happily.",
  "g:We|v:heard|s:the kid|k:laughing|g:happily.",
  "g:I|v:listened to|s:the woman|k:complain|g:about the food.",
  "g:I|v:listened to|s:the woman|k:complaining|g:about the food.",
  "g:Andy’s parents|v:saw|s:him|k:blow|g:out the candle.",
  "g:Andy’s parents|v:saw|s:him|k:blowing|g:out the candle."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"v:hear / see / feel|g:+ who +|k:V / V-ing", legend:true, rows:[
  {label:"<b class='v'>hear · listen to</b>", ex:"g:We|v:heard|s:the kid|k:laugh / laughing|g:happily."},
  {label:"<b class='v'>see · watch</b>", ex:"g:She|v:watched|s:the birds|k:fly / flying|g:away."},
  {label:"<b class='v'>feel</b>", ex:"g:I|v:felt|s:something|k:touch / touching|g:my arm."},
  {label:"who → <b class='s'>me / you / him / her / us / them</b>", ex:"g:Mom|v:saw|s:them|k:come / coming|g:home."}
 ]},

 {type:"rule", phase:"Concept", title:"g:Combine the sentences", rows:[
  {label:"Two sentences", ex:"g:Two men were fighting outside. Stacy heard them."},
  {label:"Who heard / saw / felt? → put it first", ex:"g:Stacy|v:heard|s:two men|k:fighting|g:outside."},
  {label:"played → <b class='k'>play / playing</b> (not <i>played</i>)", ex:"g:Tim|v:watched|s:his brother|k:play / playing|g:soccer."}
 ]},

 {type:"practice", phase:"Concept", title:"g:Past verb →|k:V / V-ing", noFull:true, items:[
  {a:"laughed →|k:laugh/laughing", gap:[2]},
  {a:"complained →|k:complain/complaining", gap:[2]},
  {a:"blew →|k:blow/blowing", gap:[2]},
  {a:"fought →|k:fight/fighting", gap:[2]},
  {a:"burned →|k:burn/burning", gap:[2]},
  {a:"shook →|k:shake/shaking", gap:[2]},
  {a:"walked →|k:walk/walking", gap:[2]},
  {a:"touched →|k:touch/touching", gap:[2]},
  {a:"played →|k:play/playing", gap:[2]},
  {a:"fell →|k:fall/falling", gap:[2]}
 ]},

 // Textbook "Look and write" 1–5.
 {type:"model", phase:"Teacher model", title:"Look and write", art:"king", who:"King Charlie · Prince Willy",
  cue:"hear / Prince Willy / laughing", a:"g:The king|v:heard|s:Prince Willy|k:laughing."},
 {type:"practice", phase:"Practice", title:"Look and write", art:"fight", who:"Ian · Helen · Sophia",
  cue:"hear / Helen and Sophia / fight", a:"g:Ian|v:heard|s:Helen and Sophia|k:fight/fighting|g:last night.", gap:[1,5]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"wind", who:"The wind",
  cue:"feel / the wind / blow through our hair", a:"g:We can|v:feel|s:the wind|k:blow/blowing|g:through our hair.", gap:[2,3,4,5]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"burning", who:"The man",
  cue:"see / the house / burning", a:"g:The man|v:sees/saw|s:the house|k:burn/burning.", gap:[2,3,4,5]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"shaking", who:"Billy",
  cue:"Does Billy feel the ground shaking?", a:"g:Yes, he|v:feels|s:the ground|k:shaking.", gap:[1,2,3,4,5]},

 // ACT D1–D4 as printed, plus a new item.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"g:I can|v:feel|s:the house|k:shaking.|g:It must be an earthquake.",
   gap:[5], choices:["shaking","shook","shaken","has shaken"], correct:"shaking", choiceRole:"k", note:"feel + what + V / V-ing"},
  {a:"g:If you|v:see|s:Ms. Turner|k:put|g:her finger on her lips, you must be quiet.",
   gap:[5], choices:["put","puts","to put","will put"], correct:"put", choiceRole:"k", note:"see + who + V / V-ing"},
  {a:"g:I’ve never|v:heard|s:Tom|k:say|g:anything bad about anyone. He is a nice guy.",
   gap:[2], choices:["let","asked","heard","told"], correct:"heard", choiceRole:"v", note:"hear + who + V / V-ing"},
  {a:"g:Mary: Would you like to take a walk with me?", after:"g:Peter: No. That sounds like a bad idea because it’s hot outside.",
   gap:[1,2,3,4,5,6,7,8,9], choices:["The room is getting too hot.","Will the party be held by Joe?","Please don’t point your finger at me.","Would you like to take a walk with me?"], correct:"Would you like to take a walk with me?", choiceRole:"g"},
  {a:"g:We|v:watched|s:the birds|k:flying|g:in the sky.",
   gap:[4], choices:["flying","flew","to fly","have flown"], correct:"flying", choiceRole:"k", note:"watch + who / what + V / V-ing"}
 ]},

 // ACT E as printed.
 {type:"practice", phase:"Practice", title:"Combine the sentences", items:[
  {cue:"Two men were fighting outside. Stacy heard them. (Example)", a:"g:Stacy|v:heard|s:two men|k:fighting|g:outside.", gap:[]},
  {cue:"The girl’s father blew up the balloon. The girl saw it.", a:"g:The girl|v:saw|s:her father|k:blow/blowing|g:up the balloon.", gap:[2,5,6]},
  {cue:"A bug was walking on Victor’s fingers. Victor felt it.", a:"g:Victor|v:felt|s:a bug|k:walking|g:on his fingers.", gap:[1,2,3,4,5,6,7]},
  {cue:"The woman complained about the food. The waiter listened to her.", a:"g:The waiter|v:listened to|s:the woman|k:complain/complaining|g:about the food.", gap:[0,1,2,3,4,5,6,7,8,9]}
 ]},

 // Quiz practice: the Unit 11 Quiz D1–D2 (multiple choice) and E (combine) as printed.
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"g:The man|v:felt|s:the rain|k:falling|g:on his face.",
   gap:[5], choices:["has fallen","falling","to fall","falls"], correct:"falling", choiceRole:"k", note:"feel + what + V / V-ing"},
  {a:"g:We|v:heard|s:the kids|k:laugh|g:loudly in the room a few minutes ago.",
   gap:[4], choices:["laugh","will laugh","have laughed","are laughing"], correct:"laugh", choiceRole:"k", note:"hear + who + V / V-ing"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Combine the sentences", items:[
  {cue:"The students were shouting in the hallway. The principal heard it. (Example)", a:"g:The principal|v:heard|s:the students|k:shouting|g:in the hallway.", gap:[]},
  {cue:"Amy blew out the candle. We saw it.", a:"g:We|v:saw|s:Amy|k:blow/blowing|g:out the candle.", gap:[0,1,2,3,4,5,6]},
  {cue:"Someone touched the boy’s shoulder. The boy felt it.", a:"g:The boy|v:felt|s:someone|k:touch/touching|g:his shoulder.", gap:[0,1,2,3,4,5,6]},
  {cue:"The children played in the park. We watched it.", a:"g:We|v:watched|s:the children|k:play/playing|g:in the park.", gap:[0,1,2,3,4,5,6,7]},
  {cue:"Mom shared her interesting story. I listened to Mom.", a:"g:I|v:listened to|s:Mom|k:share/sharing|g:her interesting story.", gap:[0,1,2,3,4,5,6,7]}
 ]},

 // Closure: Quiz A pictures, new questions in the same pattern.
 {type:"write", phase:"Closure · Answer the question", title:"g:What is the woman watching?", art:"sunrise", who:"The woman",
  cue:"(the sun / come up)", a:"g:The woman is|v:watching|s:the sun|k:come up."},
 {type:"write", phase:"Closure · Answer the question", title:"g:What did Mr. Fisher feel?", art:"houseshake", who:"Mr. Fisher",
  cue:"(the house / shake)", a:"g:Mr. Fisher|v:felt|s:the house|k:shaking.", note:"Another answer: Mr. Fisher felt the house shake."}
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
  + '<span class="v">■ hear / see / feel</span><span class="s">■ who / what</span><span class="k">■ V / V-ing</span></div>';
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

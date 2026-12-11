// MJ13 Unit 14 · To + V (purpose) moved to the front: "To see the sea, he went to the tower."
// Sources: textbook "Listen and say", "Look and write", "Look and say"; ACT D1–D3, ACT E, ACT F; Unit 14 Quiz (D, E).
// Quiz practice keeps only the Quiz's multiple-choice items and the writing part (no listening, no word spelling).
// (MJ13 Unit 3 taught "to + verb" for purpose at the end; this unit moves it to the front with a comma.)
// Roles: v = To + V … (purpose), k = the comma, s = who, g = the rest. A part "k:," is printed right after the word before it.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "s:He|g:went to the tower|v:to see the sea.",
  "v:To see the sea|k:,|s:he|g:went to the tower.",
  "s:We|g:jogged along the river bank|v:to lose weight.",
  "v:To lose weight|k:,|s:we|g:jogged along the river bank."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"v:To + V …|k:,|g:+ the rest", legend:true, rows:[
  {label:"<b class='v'>to + V</b> at the end (Unit 3) = why?", ex:"s:He|g:went to the tower|v:to see the sea."},
  {label:"Move it to the front → <b class='v'>To</b> + <b class='k'>comma ( , )</b>", ex:"v:To see the sea|k:,|s:he|g:went to the tower."},
  {label:"Another example", ex:"v:To lose weight|k:,|s:we|g:jogged along the river bank."}
 ]},

 {type:"rule", phase:"Concept", title:"g:Rewrite in 3 steps", rows:[
  {label:"1. Find <b class='v'>to + V …</b>", ex:"s:Julia|g:used a ladder|v:to get the book on the shelf."},
  {label:"2. Put it first → capital <b class='v'>T</b>", ex:"v:To get the book on the shelf"},
  {label:"3. Add <b class='k'>,</b> + the rest (He → <b class='s'>he</b>, names keep capitals)", ex:"v:To get the book on the shelf|k:,|s:Julia|g:used a ladder."}
 ]},

 {type:"practice", phase:"Concept", title:"g:Move|v:to + V|g:to the front", items:[
  {cue:"I went to the store to buy milk.", a:"v:To buy milk|k:,|s:I|g:went to the store.", gap:[0,1,2]},
  {cue:"She studies hard to pass the test.", a:"v:To pass the test|k:,|s:she|g:studies hard.", gap:[0,1,2,3]},
  {cue:"We got up early to catch the train.", a:"v:To catch the train|k:,|s:we|g:got up early.", gap:[0,1,2,3]},
  {cue:"Tom saves money to buy a bike.", a:"v:To buy a bike|k:,|s:Tom|g:saves money.", gap:[0,1,2,3]},
  {cue:"They went to the park to play basketball.", a:"v:To play basketball|k:,|s:they|g:went to the park.", gap:[0,1,2]},
  {cue:"My dad exercises every day to stay healthy.", a:"v:To stay healthy|k:,|s:my dad|g:exercises every day.", gap:[0,1,2]}
 ]},

 // Textbook "Look and write" 1–4.
 {type:"practice", phase:"Practice", title:"Look and write", art:"scenery", who:"They",
  cue:"They climbed up the mountain to see the scenery.", a:"v:To see the scenery|k:,|s:they|g:climbed up the mountain.", gap:[0,1,2,3]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"bus", who:"Rose",
  cue:"Rose got up early to catch the bus.", a:"v:To catch the bus|k:,|s:Rose|g:got up early.", gap:[0,1,2,3]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"tower", who:"They",
  cue:"They went to the tower to see the city view.", a:"v:To see the city view|k:,|s:they|g:went to the tower.", gap:[0,1,2,3,4]},
 {type:"practice", phase:"Practice", title:"Look and write", art:"pineapples", who:"The farmers",
  cue:"The farmers sell pineapples to make money.", a:"v:To make money|k:,|s:the farmers|g:sell pineapples.", gap:[0,1,2,4,5,6,7]},

 // Textbook "Look and say" 1–2.
 {type:"practice", phase:"Speaking", title:"Look and say", art:"sunrise", who:"Andy",
  cue:"go to the top of the mountain / watch the sunrise", a:"v:To watch the sunrise|k:,|s:Andy|g:went to the top of the mountain.", gap:[5,6,7,8,9,10,11,12]},
 {type:"practice", phase:"Speaking", title:"Look and say", art:"library", who:"Emma",
  cue:"study hard / enter a good senior high school", a:"v:To enter a good senior high school|k:,|s:Emma|g:studies hard.", gap:[0,1,2,3,4,5,6,8,9,10]},

 // ACT D1–D3 as printed, plus a new item.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"v:To get to the metro station|k:,|s:you|g:have to go along the street for three blocks.",
   gap:[0,1], choices:["Get","Got","To get","Gotten"], correct:"To get", choiceRole:"v", note:"To + V …, + the rest"},
  {a:"s:Mr. Hill|g:ordered a dozen pineapples online and got a box of 12 pineapples a few days later.",
   gap:[3,4], choices:["dozen","a dozen","dozens","two dozen"], correct:"a dozen", choiceRole:"g", note:"a dozen = 12"},
  {a:"v:To lose weight|k:,|s:Chris|g:eats little and exercises a lot.", after:"g:He used to be 100 kilograms, and now he is 88 kilograms.",
   gap:[0,1,2], choices:["To get tall","To gain weight","To lose weight","To become rich"], correct:"To lose weight", choiceRole:"v"},
  {a:"v:To buy a new bike|k:,|s:Ben|g:saves his money every week.",
   gap:[0,1], choices:["Buy","To buy","Bought","Buys"], correct:"To buy", choiceRole:"v", note:"To + V …, + the rest"}
 ]},

 // ACT E as printed.
 {type:"practice", phase:"Practice", title:"Rewrite the sentence", items:[
  {cue:"Julia used a ladder to get the book on the shelf. (Example)", a:"v:To get the book on the shelf|k:,|s:Julia|g:used a ladder.", gap:[]},
  {cue:"Mandy went to the senior high school to visit the principal.", a:"v:To visit the principal|k:,|s:Mandy|g:went to the senior high school.", gap:[0,1]},
  {cue:"Jane hiked up the mountain to see the amazing scenery.", a:"v:To see the amazing scenery|k:,|s:Jane|g:hiked up the mountain.", gap:[0,1,2,3]},
  {cue:"Leo has to walk two blocks to get to the tower.", a:"v:To get to the tower|k:,|s:Leo|g:has to walk two blocks.", gap:[0,1,2,3,4]},
  {cue:"The farmer needs more land to plant pineapples.", a:"v:To plant pineapples|k:,|s:the farmer|g:needs more land.", gap:[0,1,2,4,5,6,7,8]}
 ]},

 // ACT F as printed.
 {type:"practice", phase:"Practice", title:"Unscramble the sentence", items:[
  {words:["swim","To","the sea","in"], a:"v:To swim in the sea|k:,|s:we|g:go to the beach every summer.", gap:[0,1,2,3,4]},
  {words:["Ben","have","works hard","a good life","To",",","."], a:"v:To have a good life|k:,|s:Ben|g:works hard.", gap:[0,1,2,3,4,6,7,8]}
 ]},

 // Quiz practice: the Unit 14 Quiz D1–D3 (multiple choice) and E1–E4 (rewrite) as printed.
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"v:To catch the bus to school|k:,|s:Kelly|g:wakes up early every morning.",
   gap:[0,1], choices:["Catch","To catch","Catching","Have caught"], correct:"To catch", choiceRole:"v", note:"To + V …, + the rest"},
  {a:"s:Grandpa|g:has a dozen chickens, but there are only 11 on the farm now. Where is the other chicken?",
   gap:[2,3], choices:["dozen","dozens","a dozen","dozens of"], correct:"a dozen", choiceRole:"g", note:"a dozen = 12"},
  {a:"v:To pass the test|k:,|s:we|g:have to study harder.",
   gap:[0,1,2,3], choices:["To pass the test","To arrive on time","To gain some weight","To tidy up the desk"], correct:"To pass the test", choiceRole:"v"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Rewrite the sentence", items:[
  {cue:"Frank used his cellphone to surf the Net.", a:"v:To surf the Net|k:,|s:Frank|g:used his cellphone.", gap:[0,1]},
  {cue:"Cindy goes jogging every day to keep healthy.", a:"v:To keep healthy|k:,|s:Cindy|g:goes jogging every day.", gap:[0,1,2]},
  {cue:"The kids went to the valley to see butterflies.", a:"v:To see butterflies|k:,|s:the kids|g:went to the valley.", gap:[1,2,4,5,6,7,8,9]},
  {cue:"We will go to the market to buy a pineapple.", a:"v:To buy a pineapple|k:,|s:we|g:will go to the market.", gap:[1,2,3,5,6,7,8,9,10]}
 ]},

 // Closure: new pictures, new questions in the same pattern.
 {type:"write", phase:"Closure · Answer the question", title:"g:Why does Mr. Lin take the metro?", art:"metro", who:"Mr. Lin",
  cue:"(avoid the traffic)", a:"v:To avoid the traffic|k:,|s:Mr. Lin|g:takes the metro."},
 {type:"write", phase:"Closure · Answer the question", title:"g:Why did Amy go to the bookstore?", art:"bookstore", who:"Amy",
  cue:"(buy a dictionary)", a:"v:To buy a dictionary|k:,|s:Amy|g:went to the bookstore."}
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
 }).join(" ").replace(/ (<span class="k">,<\/span>)/g, "$1");
}

function sentence(source, gaps) {
 return '<div class="sentence">' + sentenceParts(source, gaps) + '</div>';
}

function legend() {
 return '<div class="legend" aria-label="Colour key">'
  + '<span class="v">■ To + V … (why?)</span><span class="k">■ comma ( , )</span><span class="s">■ who</span></div>';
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

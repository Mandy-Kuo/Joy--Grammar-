// MJ13 Unit 3 · to + verb (why we do something) · would rather
// Sources: textbook "Listen and say", "Look and say", "Look and write"; ACT p. 14–15 (D1–D4, E1–E4); Unit 3 Quiz (A, C3, D, E).
// The Quiz's own grammar questions are practised in the "Quiz practice" slides; extra items follow the same patterns.
// Roles: s = who, v = the action (go / went / will go …), k = to + verb (the reason), g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "s:I|v:go|g:to the valley|k:to row|g:a boat.",
  "s:We|v:got up|g:early|k:to watch|g:the sunrise."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"k:to + verb|= why", legend:true, rows:[
  {label:"action + <b class='k'>to + verb</b> tells the reason", ex:"s:Ken|v:saves|g:money|k:to buy|g:a bike."},
  {label:"<b class='k'>to</b> + base verb &nbsp;(✗ to jogged · ✗ to jogging)", ex:"s:I|v:went|g:to the park|k:to jog|g:yesterday."},
  {label:"Only the first verb shows the time", ex:"s:I|v:will go|g:to the park|k:to jog|g:tomorrow."}
 ]},

 {type:"rule", phase:"Concept", title:"g:Why …?|→|k:to + verb", rows:[
  {label:"Question", ex:"g:Why|v:did|s:the boy|v:go|g:to the clothes store?"},
  {label:"Answer: same time + <b class='k'>to + verb</b>", ex:"s:He|v:went|g:to the clothes store|k:to buy|g:a sweater."},
  {label:"Short answer", ex:"k:To buy|g:a sweater."}
 ]},

 // Textbook "Look and write" 1–3.
 {type:"model", phase:"Teacher model", title:"Look and write", art:"lake", who:"We",
  cue:"go to the lake / row a boat", a:"s:We|v:go|g:to the lake|k:to row|g:a boat."},
 {type:"practice", phase:"Practice", title:"At the beach", art:"sunset", who:"The girls · yesterday",
  cue:"go to the beach / watch the sunset", a:"s:The girls|v:went|g:to the beach|k:to watch|g:the sunset.", gap:[6,7,8,9]},
 {type:"write", phase:"Practice", title:"Jay’s plan", art:"jay", who:"Jay",
  cue:"work hard / make money &nbsp;·&nbsp; Jay will …", a:"s:Jay|v:will work|g:hard|k:to make|g:money."},

 // Textbook "Look and say" 1 and 2.
 {type:"practice", phase:"Speaking", title:"g:Why|v:does|s:May|v:travel|g:to the valley every summer?", art:"may", plain:true, who:"see butterflies",
  a:"s:She|v:travels|g:to the valley|k:to see|g:butterflies every summer.", gap:[5,6,7]},
 {type:"practice", phase:"Speaking", title:"g:Why|v:did|s:John and Ivy|v:go|g:to the restaurant yesterday?", art:"christmas", plain:true, who:"celebrate Christmas",
  a:"s:They|v:went|g:to the restaurant|k:to celebrate|g:Christmas yesterday.", gap:[1,5,6,7]},

 // ACT E1–E4.
 {type:"practice", phase:"Practice", title:"g:Why|v:did|s:the man and the woman|v:go|g:to Korea?", art:"korea", plain:true, who:"Korea",
  a:"s:They|v:went|g:to Korea|k:to ski.", gap:[4,5]},
 {type:"practice", phase:"Practice", title:"g:Why|v:will|s:Roy|v:stay|g:home tonight?", art:"roy", plain:true, who:"Roy",
  a:"s:He|v:will stay|g:home|k:to look|g:after his son tonight.", gap:[2,3,5,6]},
 {type:"practice", phase:"Practice", title:"g:Why|v:does|s:the woman|v:jog|g:every day?", art:"jog", plain:true, who:"“I want to lose weight.”",
  a:"s:She|v:jogs|g:every day|k:to lose|g:weight.", gap:[4,5,6]},
 {type:"write", phase:"Practice", title:"g:Why|v:did|s:the Brown family|v:go|g:to the top of the mountain?", art:"brown", plain:true, who:"“The sun is going down.”",
  a:"s:The Brown family|v:went|g:to the top of the mountain|k:to watch|g:the sunset."},

 // ACT D1 and D2 as printed; the other two follow Quiz D1 and D2 with new sentences.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"s:Vincent|v:studies|g:hard|k:to get|g:good grades.",
   gap:[3,4], choices:["get","gets","to get","getting"], correct:"to get", choiceRole:"k"},
  {a:"s:Amelia|v:got up|g:at 6 a.m.|k:to watch|g:the sunrise today.",
   gap:[6,7], choices:["watch","watched","to watch","has watched"], correct:"to watch", choiceRole:"k"},
  {a:"s:Kevin|v:went|g:to the park|k:to fly|g:a kite.",
   gap:[5,6], choices:["flew","flying","to fly","has flown"], correct:"to fly", choiceRole:"k"},
  {a:"s:Mom|v:got up|g:early|k:to make|g:breakfast.",
   gap:[4,5], choices:["make","making","made","to make"], correct:"to make", choiceRole:"k"}
 ]},

 {type:"rule", phase:"Concept", title:"v:would rather|+ base verb", rows:[
  {label:"<b class='v'>’d rather</b> = would rather = prefer", ex:"v:I’d rather|k:stay|g:home."},
  {label:"Question", ex:"v:Would|s:you|v:rather|k:have|g:coffee or tea?"},
  {label:"<b class='v'>I’d rather not.</b> = No, I don’t want to.", ex:"g:Let’s go out. —|v:I’d rather not.|g:It’s raining."}
 ]},

 // ACT D3 and D4 as printed; the other two follow Quiz C3 and D3 with new sentences.
 {type:"practice", phase:"Practice", title:"would rather", items:[
  {a:"g:We’re out of soda.|v:Would|s:you|v:rather|k:have|g:coffee or tea?",
   gap:[7], choices:["have","had","to have","having"], correct:"have", choiceRole:"k"},
  {cue:"Julie: Carrots are good for health. You should eat them.", a:"g:Paul:|v:I’d rather not.|g:I don’t like the smell.",
   gap:[1,2,3], choices:["I think so.","I’d rather not.","Greetings.","You can say that again."], correct:"I’d rather not.", choiceRole:"v"},
  {cue:"Ann: Let’s go swimming in the river.", a:"g:Ben:|v:I’d rather not.|g:The water is too cold.",
   gap:[1,2,3], choices:["Of course.","I’d rather not.","I’m sure about that.","Good idea."], correct:"I’d rather not.", choiceRole:"v"},
  {a:"v:I’d rather|k:watch|g:a movie at home.",
   gap:[2], choices:["watch","watching","to watch","watched"], correct:"watch", choiceRole:"k"}
 ]},

 // Same pattern as Quiz E, new sentences.
 {type:"practice", phase:"Practice", title:"Put the words in order", items:[
  {words:["to buy","She","to the bakery","went","bread","."],
   a:"s:She|v:went|g:to the bakery|k:to buy|g:bread.", gap:[0,1,2,3,4,5,6,7]},
  {words:["his homework","stay up late","Ben","to finish","needs to","."],
   a:"s:Ben|v:needs to stay up|g:late|k:to finish|g:his homework.", gap:[0,1,2,3,4,5,6,7,8,9]},
  {words:["to","will go","fish","to the lake","They","."],
   a:"s:They|v:will go|g:to the lake|k:to fish.", gap:[0,1,2,3,4,5,6,7]}
 ]},

 // Quiz practice: the Unit 3 Quiz grammar questions as printed (A1–A2, C3, D1–D3, E1–E3).
 {type:"model", phase:"Quiz practice", title:"Listen and say", lines:[
  "s:The man|v:goes|g:to the lake|k:to watch|g:the sunrise.",
  "s:My brother|g:often|v:travels|g:to different countries."
 ]},
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"s:Betty|v:went|g:to the top of the building|k:to see|g:the fireworks.",
   gap:[8,9], choices:["saw","seeing","to see","has seen"], correct:"to see", choiceRole:"k"},
  {a:"s:We|v:got up|g:early|k:to catch|g:the first bus.",
   gap:[4,5], choices:["catch","catching","caught","to catch"], correct:"to catch", choiceRole:"k"},
  {cue:"Tim: I’m bored. Let’s go jogging at the park.", a:"g:Iris:|v:I’d rather not.|g:It’s too hot outside.",
   gap:[1,2,3], choices:["Of course.","I’d rather not.","I’m sure about that.","I don’t want to be alone."], correct:"I’d rather not.", choiceRole:"v"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"would rather", items:[
  {cue:"Amy: I’m going to attend a party at Jacky’s house. Do you want to come with me?",
   a:"g:Bob:|v:I’d rather|k:stay|g:home. His parties are always boring.", gap:[2]}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Put the words in order", items:[
  {words:["to find","They","to the USA","flew","the cure","."],
   a:"s:They|v:flew|g:to the USA|k:to find|g:the cure.", gap:[0,1,2,3,4,5,6,7,8]},
  {words:["her report","stay home","Lily","needs to","to finish","."],
   a:"s:Lily|v:needs to stay|g:home|k:to finish|g:her report.", gap:[0,1,2,3,4,5,6,7,8]},
  {words:["to","will go","row a boat","to the river","We","."],
   a:"s:We|v:will go|g:to the river|k:to row|g:a boat.", gap:[0,1,2,3,4,5,6,7,8,9]}
 ]},

 // Closure: new questions on the Quiz A pictures.
 {type:"write", phase:"Closure · Write the sentence", title:"g:Why|v:did|s:the boy|v:go|g:to the lake early this morning?", art:"sunrise", plain:true,
  who:"The boy", cue:"Answer with to + verb.", a:"s:He|v:went|g:to the lake|k:to watch|g:the sunrise."},
 {type:"write", phase:"Closure · Write the sentence", title:"g:Why|v:does|s:Ken|v:travel|g:to different countries?", art:"world", plain:true,
  who:"Ken", cue:"Use: see the world", a:"s:He|v:travels|g:to different countries|k:to see|g:the world."}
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
  + '<span class="s">■ who</span><span class="v">■ what they do</span><span class="k">■ to + verb = why</span></div>';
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

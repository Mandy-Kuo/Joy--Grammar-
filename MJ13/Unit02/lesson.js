// MJ13 Unit 2 · like / love / hate / enjoy + to + verb / verb-ing
// Sources: textbook "Listen and say", "Look and say", "Look and write"; ACT pp. 3–6 (D1, D2, E); Unit 2 Quiz (A, C, D).
// The Quiz's own grammar questions are practised in the "Quiz practice" slides; extra items follow the same patterns.
// Roles: s = who, v = like / love / hate / enjoy (and do / does), k = to + verb or verb-ing, g = the rest.
// type: model (answer shown), rule (concept box), practice (blanks + Show Answer), write (answer line + Show Answer)
const slides = [
 {type:"model", phase:"Patterns", title:"Listen and say", lines:[
  "s:I|v:hate|k:to ski.|g:=|s:I|v:hate|k:skiing.",
  "s:I|v:like|k:to travel.|g:=|s:I|v:like|k:traveling.",
  "s:I|v:love|k:to garden.|g:=|s:I|v:love|k:gardening.",
  "s:I|v:enjoy|k:watching|g:soap operas."
 ], legend:true},

 {type:"rule", phase:"Concept", title:"Two ways, same meaning", legend:true, rows:[
  {label:"<b class='v'>like · love · hate</b> + <b class='k'>to + verb</b>", ex:"s:Gina|v:hates|k:to travel|g:alone."},
  {label:"<b class='v'>like · love · hate</b> + <b class='k'>verb-ing</b>", ex:"s:Gina|v:hates|k:traveling|g:alone."},
  {label:"<b class='v'>enjoy</b> + <b class='k'>verb-ing</b> only &nbsp;(✗ enjoy to ski)", ex:"s:Tom|v:enjoys|k:skiing."}
 ]},

 {type:"rule", phase:"Concept", title:"s:he / she|→|v:likes · loves · hates · enjoys", rows:[
  {label:"one person → add <b class='v'>-s</b>", ex:"s:The artist|v:loves|k:to play|g:chess."},
  {label:"Ask with <b class='v'>do / does</b>", ex:"g:What|v:does|s:Tom|v:enjoy|k:doing?"},
  {label:"", ex:"s:He|v:enjoys|k:fishing."},
  {label:"Answer the way you are asked: <b class='k'>to + verb</b> → <b class='k'>to + verb</b>", ex:"v:Does|s:Kelly|v:like|k:to collect|g:stamps?"},
  {label:"", ex:"g:No,|s:she|v:hates|k:to collect|g:stamps."}
 ]},

 {type:"practice", phase:"Concept", title:"k:verb-ing", noFull:true, items:[
  {a:"ski →|k:skiing", gap:[2]},
  {a:"watch →|k:watching", gap:[2]},
  {a:"collect →|k:collecting", gap:[2]},
  {a:"garden →|k:gardening", gap:[2]},
  {a:"travel →|k:traveling", gap:[2]},
  {a:"dance →|k:dancing", gap:[2]},
  {a:"write →|k:writing", gap:[2]},
  {a:"swim →|k:swimming", gap:[2]},
  {a:"jog →|k:jogging", gap:[2]},
  {a:"go out →|k:going out", gap:[3,4]}
 ]},

 // Textbook "Look and say" 1: the book's own example.
 {type:"model", phase:"Teacher model", title:"Look and say", art:"sam", who:"Sam",
  cue:"Sam / ❤️ ski", lines:["s:Sam|v:likes|k:to ski.", "s:Sam|v:likes|k:skiing."]},

 {type:"practice", phase:"Practice", title:"Look and say · Sam", art:"sam", who:"Sam", items:[
  {cue:"Sam / 💔 garden &nbsp;(to + verb)", a:"s:Sam|v:hates|k:to garden.", gap:[1,2,3]},
  {cue:"Sam / 💔 garden &nbsp;(verb-ing)", a:"s:Sam|v:hates|k:gardening.", gap:[1,2]}
 ]},

 {type:"practice", phase:"Practice", title:"Look and say · Kelly", art:"kelly", who:"Kelly", items:[
  {cue:"Kelly / ❤️ listen to pop music", a:"s:Kelly|v:loves|k:listening|g:to pop music.", gap:[1,2],
   note:"Also OK: Kelly likes / loves to listen to pop music."},
  {cue:"Kelly / 💔 collect stamps", a:"s:Kelly|v:hates|k:to collect|g:stamps.", gap:[1,2,3],
   note:"Also OK: Kelly hates collecting stamps."}
 ]},

 // Textbook "Look and write" 1 and 2.
 {type:"practice", phase:"Practice", title:"Look and write · Alice", art:"alice", who:"Alice", items:[
  {a:"s:Alice|v:loves|k:to ski|g:in winter, and|s:she|v:enjoys|k:gardening|g:in spring.", gap:[3,9]},
  {a:"s:She|v:doesn’t like|k:to watch|g:soap operas.|It’s a waste of time.", gap:[4,5,6]}
 ]},
 {type:"practice", phase:"Practice", title:"Look and write · Bobby", art:"bobby", who:"Bobby", items:[
  {a:"s:Bobby|v:enjoys|k:collecting|g:stamps and|k:playing|g:badminton.", gap:[1],
   note:"Also OK: likes / loves."},
  {a:"g:But|s:he|v:hates|k:playing|g:baseball.|He doesn’t like to exercise outside.", gap:[2]}
 ]},

 // ACT E1–E4.
 {type:"practice", phase:"Practice", title:"Look and complete", items:[
  {cue:"Kate / hate / collect trash", a:"s:Kate|v:hates|k:to collect|g:trash.", gap:[1,2]},
  {cue:"the boy / enjoy / listen to pop music", a:"s:The boy|v:enjoys|k:listening|g:to pop music.", gap:[2,3,4]},
  {cue:"Mr. Lee / like / sing", a:"s:Mr. Lee|v:likes|k:to sing.", gap:[2,3,4], note:"Also OK: Mr. Lee likes singing."},
  {cue:"the housewife / love / garden", a:"s:The housewife|v:loves|k:gardening.", gap:[0,1,2,3],
   note:"Also OK: The housewife loves to garden."}
 ]},

 // ACT D1 and D2 as printed; the other three follow Quiz C1 and C2 with new sentences.
 {type:"practice", phase:"Practice", title:"Choose the correct answer", items:[
  {a:"s:Jerry|v:enjoys|k:collecting|g:postcards.",
   gap:[2], choices:["collect","collects","to collect","collecting"], correct:"collecting", choiceRole:"k"},
  {a:"s:Julia|v:loves|k:to ski,|g:so she often goes on a ski trip to Japan in winter.",
   gap:[1], choices:["plans","loves","hates","enjoys"], correct:"loves", choiceRole:"v"},
  {a:"s:Leo|v:hates|k:walking|g:in the rain. It makes him wet.",
   gap:[2], choices:["walked","walking","walks","walk"], correct:"walking", choiceRole:"k"},
  {a:"s:My sister|v:loves|k:to dance,|g:so she goes to dance class every week.",
   gap:[2], choices:["makes","enjoys","hates","loves"], correct:"loves", choiceRole:"v",
   note:"Not “enjoys”: enjoy + verb-ing only."},
  {a:"s:Ben|v:enjoys|k:watching|g:soap operas.",
   gap:[2], choices:["watch","to watch","watching","watches"], correct:"watching", choiceRole:"k"}
 ]},

 // Speaking, after Quiz A (new questions).
 {type:"practice", phase:"Speaking", title:"Ask and answer", items:[
  {cue:"What’s your mom’s hobby? (enjoy / cook)", a:"s:She|v:enjoys|k:cooking.", gap:[1,2]},
  {cue:"Do you like playing basketball?", a:"g:Yes,|s:I|v:love|k:playing|g:basketball.", gap:[2,3]},
  {cue:"What do you love to do?", a:"s:I|v:love|k:to read|g:comic books.", gap:[1,2,3],
   note:"After this, students can answer with their own hobbies."}
 ]},

 {type:"practice", phase:"Practice", title:"k:to + verb|⇄|k:verb-ing", items:[
  {cue:"Sheena hates to eat stinky tofu.", a:"s:Sheena|v:hates|k:eating|g:stinky tofu.", gap:[2]},
  {cue:"They like gardening.", a:"s:They|v:like|k:to garden.", gap:[2,3]},
  {cue:"My dad loves to fish.", a:"s:My dad|v:loves|k:fishing.", gap:[3]},
  {cue:"Jenny likes dancing.", a:"s:Jenny|v:likes|k:to dance.", gap:[2,3]}
 ]},

 // Quiz practice: the Unit 2 Quiz grammar questions as printed (A1–A2, C1–C2, D1–D3).
 {type:"practice", phase:"Quiz practice", title:"Choose the correct response", items:[
  {cue:"What’s your dad’s hobby?", a:"g:He enjoys fishing.", gap:[0,1,2], noSentence:true,
   choices:["He hates to fish.","He enjoys fishing.","He’ll go fishing tomorrow."], correct:"He enjoys fishing.", choiceRole:"g"},
  {cue:"Do you like watching soap operas?", a:"g:Yes. I watch them when I have dinner.", gap:[0,1,2,3,4,5,6,7], noSentence:true,
   choices:["Yes. I use soap to wash my hands.","Yes. I watch them when I have dinner.","Yes. I’ve been to Sydney Opera House once."], correct:"Yes. I watch them when I have dinner.", choiceRole:"g"}
 ]},
 {type:"practice", phase:"Quiz practice", title:"Choose the correct answer", items:[
  {a:"s:Gina|v:hates|k:traveling|g:alone. It’s boring to her.",
   gap:[2], choices:["traveled","traveling","travels","travel"], correct:"traveling", choiceRole:"k"},
  {a:"s:The artist|v:loves|k:to play|g:chess, so he often does it in his free time.",
   gap:[2], choices:["makes","enjoys","hates","loves"], correct:"loves", choiceRole:"v",
   note:"Not “enjoys”: enjoy + verb-ing only."}
 ]},
 {type:"practice", phase:"Quiz practice", title:"v:Does|s:the man|v:hate|k:to go out|g:on rainy days?", art:"rainy", plain:true,
  who:"A rainy day", a:"g:Yes,|s:he|v:hates|k:to go out|g:on rainy days.", gap:[1,2,3,4,5]},
 {type:"practice", phase:"Quiz practice", title:"g:What|v:does|s:Tom|v:enjoy|k:doing?", art:"ski", plain:true,
  who:"Tom", a:"s:He|v:enjoys|k:skiing.", gap:[1,2]},
 {type:"practice", phase:"Quiz practice", title:"g:What|v:do|s:they|v:love|k:to do?", art:"garden", plain:true,
  who:"They", a:"s:They|v:love|k:to garden.", gap:[1,2,3]},

 // Closure: new questions on the Quiz D pictures, answered a different way.
 {type:"write", phase:"Closure · Write the sentence", title:"v:Does|s:the man|v:like|k:to go out|g:on rainy days?", art:"rainy", plain:true,
  who:"A rainy day", cue:"Asked with to + verb → answer with to + verb.", a:"g:No,|s:he|v:hates|k:to go out|g:on rainy days.", note:"Another answer: No, he doesn’t like to go out on rainy days."},
 {type:"write", phase:"Closure · Write the sentence", title:"g:What|v:does|s:Tom|v:love|k:to do?", art:"ski", plain:true,
  who:"Tom", cue:"Asked with to + verb → answer with to + verb.", a:"s:He|v:loves|k:to ski."},
 {type:"write", phase:"Closure · Write the sentence", title:"g:What|v:do|s:they|v:enjoy|k:doing?", art:"garden", plain:true,
  who:"They", cue:"Asked with verb-ing → answer with verb-ing.", a:"s:They|v:enjoy|k:gardening."}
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
  + '<span class="s">■ who</span><span class="v">■ like · love · hate · enjoy</span><span class="k">■ to + verb / verb-ing</span></div>';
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

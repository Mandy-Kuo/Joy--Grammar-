// Each segment keeps its grammatical role when a word becomes a blank.
const slides=[
 {title:"At the airport",art:"airport",who:"Ben · the businessman",a:"s:The businessman|v:has arrived|g:at the airport."},
 {title:"A good catch",art:"fish",who:"Tom and Leo · the fishermen",a:"s:The fishermen|v:have caught|g:a lot of fish."},
 {title:"From Monday to now",art:"ill",who:"Eva · the artist",time:"Mon. → Tue. → Wed. (now)",a:"s:The artist|v:has been|g:ill|k:since|g:Monday.",also:"s:The artist|v:has been|g:ill|k:for|g:two days."},
 {title:"k:How long|v:has|s:he|v:been|g:dizzy?",art:"dizzy",who:"Max · the salesman",time:"10:20 → 10:30 (now)",a:"s:The salesman|v:has been|g:dizzy|k:for|g:ten minutes.",gap:[2,3,5]},
 {title:"k:How long|v:have|s:they|v:searched|g:for the mouse?",art:"mouse",who:"Amy and Sam · the shopkeepers",time:"2/3 → 2/4 (now) · two days",cue:"search for the mouse",a:"s:The shopkeepers|v:have searched|g:for the mouse|k:for|g:two days.",gap:[2,3,7]},
 {title:"k:How long|v:has|s:Rita|v:been|g:sick?",art:"rita",who:"Rita · sick",time:"February 15 → now",a:"s:She|v:has been|g:sick|k:since|g:February 15.",gap:[1,2,4]},
 {title:"v:Has|s:the rain|v:stopped?",art:"rain",who:"It’s still raining.",a:"No,|s:it|v:hasn’t stopped|k:yet.",gap:[2,3,4]},
 // Unit 1 Quiz D1. The original picture labels the ages; Mia is the classroom picture label.
 {title:"k:How long|v:has|s:the girl|v:studied|g:English?",art:"studying-english",who:"Mia",time:"Age 7 → Age 17 (now)",a:"s:She|v:has studied|g:English|k:for|g:ten years.",gap:[1,2,4]},
 // ACT p. 5, E3. Repeat the lettering on the shop sign at projection size.
 {title:"k:Where|v:has|s:Betty|v:gone?",art:"betty-shop",who:"Betty",sign:"Grocery Store",a:"s:She|v:has gone|g:to the grocery store.",gap:[1,2,5,6]},
 {title:"Ask Stan a question",who:"Stan · computer salesman",cue:"Stan:|s:I|v:have been|g:a computer salesman|k:since|g:last September.",a:"k:How long|v:have|s:you|v:been|g:a computer salesman?",gap:[0,1]},
 {title:"Ask about the heater",who:"Sally and Sam",cue:"Sam: No,|s:I|v:haven’t turned on|g:the heater|k:yet.|I’ll do it now.",a:"v:Have|s:you|v:turned on|g:the heater?",gap:[0,2,3]},
 {
  title: "Choose the correct answer",
  items: [
   // ACT D1 and Quiz C1 distinguish a duration from a starting point.
   {
    a: "s:Tony|v:has been|g:a fisherman|k:for|g:seven years.",
    gap: [5], choices: ["in", "for", "from", "since"], correct: "for", choiceRole: "k"
   },
   {
    a: "s:The fishermen|v:have caught|g:many fish|k:since|g:4 a.m.",
    gap: [6], choices: ["for", "since", "from", "to"], correct: "since", choiceRole: "k"
   },
   // Unit 1 Quiz C2 and C3, including C3's original spoken context.
   {
    a: "s:The singer|v:has been|g:dizzy|k:for|g:thirty minutes.",
    gap: [2, 3], choices: ["been", "has", "has been", "have been"], correct: "has been", choiceRole: "v"
   },
   {
    a: "s:I|v:have finished|g:my homework.", after: "Let’s go play ball now.",
    gap: [1, 2], choices: ["finish", "finishing", "has finished", "have finished"], correct: "have finished", choiceRole: "v"
   },
   // ACT D2: an event in the past after "since".
   {
    a: "s:We|v:have visited|g:four churches|k:since|s:we|v:arrived|g:in England.",
    gap: [7], choices: ["arrive", "arrived", "have arrived", "were arriving"], correct: "arrived", choiceRole: "v"
   }
  ]
 },
 {
  title: "Put the words in order",
  items: [
   // ACT F1 and F2. Keep "been to" as one supplied chunk but leave one blank per missing word.
   {
    words: ["ever", "Have", "you", "Japan", "been to", "?"],
    a: "v:Have|s:you|k:ever|v:been|g:to Japan?", gap: [0, 2, 3, 4]
   },
   {
    words: ["The old man", "had", "a visitor", "has", "never"],
    a: "s:The old man|v:has|k:never|v:had|g:a visitor.", gap: [3, 4, 5]
   }
  ]
 },
 {title:"k:How long|v:has|s:Mike|v:been|g:a businessman?",art:"mike",who:"Mike",time:"June → July → August → September → October (now)",a:"s:He|v:has been|g:a businessman|k:for|g:five months."},
 {title:"v:Has|s:Jane|v:taken out|g:the garbage|k:yet?",art:"jane-restored",who:"Jane",a:"No,|s:she|v:hasn’t taken out|g:the garbage|k:yet."}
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
  button.innerHTML = '<span class="letter">' + letters[index] + '</span><span class="' + item.choiceRole + '">' + choice + '</span>';
  if (shown && choice === item.correct) button.classList.add("correct");
  options.append(button);
 });
 $("task").append(options);
}

function renderPractice(item) {
 const bank = item.words
  ? '<div class="choices">' + item.words.map(word => '<span class="chip">' + word + '</span>').join("") + '</div>'
  : "";
 const line = '<div class="long" aria-label="Full sentence answer line"></div>';
 $("task").innerHTML = full ? line : bank + sentence(item.a, item.gap);
 if (item.after) $("task").insertAdjacentHTML("beforeend", sentence(item.after));
 if (item.choices && !full) showChoices(item);

 const actions = $("actions");
 actions.append(makeButton("mode", full ? "Back to blanks" : "Say the whole sentence", () => {
  full = !full;
  shown = false;
  render();
  $("mode").focus({preventScroll:true});
 }));
}

function render() {
 const slide = slides[page];
 const item = slide.items ? slide.items[itemIndex] : slide;
 const demo = page < 3;
 const closure = page >= slides.length - 2;
 $("title").innerHTML = sentenceParts(slide.title);
 $("phase").textContent = demo ? "Presentation" : closure ? "Closure · Write the sentence" : "Practice";
 $("count").textContent = (page + 1) + " / " + slides.length;
 $("bar").style.width = (100 * (page + 1) / slides.length) + "%";

 $("card").classList.toggle("text-only", !slide.art);
 $("card").classList.toggle("plain-visual", page >= 7);
 $("visual").innerHTML = slide.art
  ? (slide.sign ? '<span class="shop-sign">' + slide.sign + '</span>' : '')
    + '<img alt="' + slide.who + '" src="art/' + slide.art + '.webp?v=2"><b>' + slide.who + '</b>'
    + (slide.time ? '<small>' + slide.time + '</small>' : '')
  : "";
 showQuestionPicker(slide.items);
 $("cue").innerHTML = item.cue ? sentence(item.cue) : "";
 $("actions").replaceChildren();
 if (demo) {
  $("task").innerHTML = sentence(item.a) + (item.also ? sentence(item.also) : "");
 } else if (closure) {
  $("task").innerHTML = '<div class="long" aria-label="Full sentence answer line"></div>';
 } else {
  renderPractice(item);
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
 }
 if (!demo) {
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

// Joy English brand bar for every lesson page.
// Adds a slim bar (logo · level · unit · back link) above the lesson without touching the lesson itself.
(function () {
 var base = document.currentScript.src.replace(/joy-lesson\.js.*$/, "");
 var m = location.pathname.match(/\/(MJ\d+)\/Unit0*(\d+)/i);
 var level = m ? m[1].toUpperCase() : "";
 var unit = m ? m[2] : "";

 var css = document.createElement("link");
 css.rel = "stylesheet";
 css.href = base + "joy-lesson.css?v=1";
 css.onload = function () { if (document.getElementById("joy-bar")) fitScreen(); };
 document.head.appendChild(css);

 if (!document.querySelector('link[rel="icon"]')) {
  var icon = document.createElement("link");
  icon.rel = "icon";
  icon.href = base + "favicon-32.png";
  document.head.appendChild(icon);
 }

 function add() {
  if (document.getElementById("joy-bar")) return;
  var bar = document.createElement("div");
  bar.id = "joy-bar";
  bar.innerHTML =
   '<a class="joy-logo" href="' + base + '../" title="Grammar Teaching Hub"><img src="' + base + 'joy-logo.png" alt="佳音英語 Joy English"></a>' +
   '<span class="joy-where">' + (level ? '<b>' + level + '</b>' + (unit ? '<i>·</i>Unit ' + unit : '') : 'Grammar') + '</span>' +
   '<a class="joy-back" href="../">← ' + (level ? '<span class="joy-lv">' + level + ' </span>' : '') + 'Units</a>';
  document.body.insertBefore(bar, document.body.firstChild);
  document.documentElement.classList.add("joy-branded");
  fitScreen();
  window.addEventListener("resize", fitScreen);
 }

 // Full-screen lessons (body cannot scroll) keep everything on one screen:
 // shrink their main container by the bar's height so the Next button stays visible.
 function fitScreen() {
  var body = document.body;
  if (getComputedStyle(body).overflow !== "hidden" && getComputedStyle(body).overflowY !== "hidden") return;
  var app = document.querySelector(".app") || body.children[1];
  if (!app) return;
  app.style.removeProperty("height");
  var barH = document.getElementById("joy-bar").offsetHeight;
  var gap = window.innerHeight - app.getBoundingClientRect().height;
  app.style.setProperty("height", "calc(100dvh - " + Math.max(0, Math.round(gap)) + "px - " + barH + "px)", "important");
 }
 if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();

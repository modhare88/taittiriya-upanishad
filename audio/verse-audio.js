/* Adds a speed pill next to every .verse-audio player. Remembers the choice. */
(function () {
  var KEY = "verseAudioRate", speeds = [0.75, 1, 1.25];
  var saved = parseFloat(localStorage.getItem(KEY));
  if (speeds.indexOf(saved) < 0) saved = 1;
  var players = [];
  document.querySelectorAll("audio.verse-audio").forEach(function (a) {
    var wrap = document.createElement("div");
    wrap.className = "verse-audio-wrap";
    a.parentNode.insertBefore(wrap, a); wrap.appendChild(a);
    var group = document.createElement("div");
    group.className = "verse-speed"; group.setAttribute("role", "group"); group.setAttribute("aria-label", "Playback speed");
    speeds.forEach(function (s) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = s + "×"; b.dataset.rate = s;
      b.addEventListener("click", function () { localStorage.setItem(KEY, s); players.forEach(function (p) { p.set(s); }); });
      group.appendChild(b);
    });
    function set(r) {
      a.playbackRate = r;
      group.querySelectorAll("button").forEach(function (b) {
        var on = parseFloat(b.dataset.rate) === r; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
      });
    }
    players.push({ set: set });
    a.addEventListener("loadedmetadata", function () { a.playbackRate = saved; });
    a.addEventListener("play", function () { a.playbackRate = parseFloat(localStorage.getItem(KEY)) || 1; });
    wrap.appendChild(group); set(saved);
  });
  /* Upanishads only: say that the recitation carries no Vedic accents. */
  var first = document.querySelector(".verse-audio-wrap");
  if (first && /-upanishad\//.test(location.pathname)) {
    var note = document.createElement("div");
    note.className = "verse-audio-note";
    note.innerHTML = '<div class="lang-en">This recitation does not include Vedic accents (svaras); it is not traditional Vedic p\u0101\u1e6dha.</div>' +
      '<div class="lang-mr" lang="mr">या पठणात वैदिक स्वर (उदात्त–अनुदात्त) नाहीत; हा पारंपरिक वैदिक पाठ नाही.</div>';
    first.parentNode.insertBefore(note, first.nextSibling);
  }
})();

// ✏️ Personaliza aquí: leyendas de fotos, canciones y mensajes
var captions = [
  "Nuestro primer día",
  "Aquella tarde",
  "Mi sonrisa favorita",
  "Cena juntos",
  "Un día cualquiera contigo",
  "Nosotros",
  "Mi lugar favorito, a tu lado",
  "Y lo que viene…",
];
var songs = [
  {
    t: "Ropa de Bazar",
    a: "",
    n: "Nuestra canción, para cantarla juntos",
    src: "audio/ropa-de-bazar.mp3",
  },
  {
    t: "No Te Cambiaría",
    a: "",
    n: "Porque no te cambiaría por nada ni por nadie",
    src: "audio/no-te-cambiaria.mp3",
  },
  {
    t: "Tal Como Eres",
    a: "",
    n: "Te quiero así, tal como eres",
    src: "audio/tal-como-eres.mp3",
  },
];
var secrets = [
  "Cuando sonríes, mi día entero se ilumina.",
  "Contigo hasta lo simple se vuelve especial.",
  "Eres mi lugar favorito en el mundo.",
  "Gracias por ser tú, tal cual eres.",
  "Si volviera a nacer, te volvería a elegir.",
];

var g = document.getElementById("gallery");
captions.forEach(function (c, i) {
  var d = document.createElement("div");
  d.className = "photo";
  d.innerHTML =
    '<label for="p' +
    i +
    '"><span>＋ Foto</span></label><input type="file" accept="image/*" id="p' +
    i +
    '"><small>' +
    c +
    "</small>";
  g.appendChild(d);
  d.querySelector("input").addEventListener("change", function (e) {
    var f = e.target.files[0];
    if (!f) return;
    var img = document.createElement("img");
    img.src = URL.createObjectURL(f);
    var l = d.querySelector("label");
    l.innerHTML = "";
    l.appendChild(img);
  });
});

var months = [
  ["Enero", "Un año nuevo contigo"],
  ["Febrero", "El mes del amor"],
  ["Marzo", "Tus risas"],
  ["Abril", "Pequeños detalles"],
  ["Mayo", "Siempre a tu lado"],
  ["Junio", "Aventuras juntos"],
  ["Julio", "Días de sol"],
  ["Agosto", "Tu mirada"],
  ["Septiembre", "Seguimos creciendo"],
  ["Octubre", "Noches contigo"],
  ["Noviembre", "Gracias por estar"],
  ["Diciembre", "Y esto sigue…"],
];
var al = document.getElementById("album");
months.forEach(function (m, i) {
  var d = document.createElement("div");
  d.className = "photo";
  d.innerHTML =
    '<label for="m' +
    i +
    '"><span>＋ Foto</span></label><input type="file" accept="image/*" id="m' +
    i +
    '"><small><b>' +
    m[0] +
    "</b><br>" +
    m[1] +
    "</small>";
  al.appendChild(d);
  d.querySelector("input").addEventListener("change", function (e) {
    var f = e.target.files[0];
    if (!f) return;
    var img = document.createElement("img");
    img.src = URL.createObjectURL(f);
    var l = d.querySelector("label");
    l.innerHTML = "";
    l.appendChild(img);
    updateGoal();
  });
});
var TRIP_MSG =
    "¡Lo logramos, mi amor! Prometo cumplir lo que te dije: prepárate, Angeli, que nos vamos de viaje a un lugar muy bonito ✈️🌎💖",
  tripShown = false;
function updateGoal() {
  var n = al.querySelectorAll("img").length;
  document.getElementById("barfill").style.width = (n / 12) * 100 + "%";
  document.getElementById("goalcount").textContent =
    n === 12
      ? "12 de 12 fotos 🎉"
      : n + " de 12 fotos · faltan " + (12 - n) + " para nuestro viaje";
  document.getElementById("trip").textContent = n === 12 ? TRIP_MSG : "";
  if (n === 12 && !tripShown) {
    tripShown = true;
    for (var i = 0; i < 40; i++) setTimeout(dropHeart, i * 150);
  }
  if (n < 12) tripShown = false;
}
updateGoal();

var s = document.getElementById("songs"),
  current = null,
  allAudios = [];
songs.forEach(function (x, i) {
  var d = document.createElement("div");
  d.className = "song";
  d.innerHTML =
    '<span class="n">🎵</span><div><b>' +
    x.t +
    "</b><em>" +
    (x.a ? x.a + " · " : "") +
    x.n +
    '</em></div><span class="go">▶</span>';
  var au = new Audio(),
    go = d.querySelector(".go");
  if (x.src) au.src = x.src;
  function stop() {
    au.pause();
    d.classList.remove("playing");
    go.textContent = "▶";
  }
  au.onended = stop;
  allAudios.push(au);
  au.addEventListener("play", function () {
    ensureRain();
  });
  d.addEventListener("click", function () {
    if (!au.src) return;
    if (!au.paused) {
      stop();
      return;
    }
    if (current && current !== stop) current();
    current = stop;
    au.play();
    d.classList.add("playing");
    go.textContent = "⏸";
  });
  s.appendChild(d);
});

var field = document.getElementById("field"),
  found = 0,
  msg = document.getElementById("msg"),
  count = document.getElementById("count");
var pos = [
  [8, 15],
  [70, 10],
  [40, 45],
  [12, 70],
  [75, 62],
];
secrets.forEach(function (t, i) {
  var b = document.createElement("button");
  b.className = "heart";
  b.textContent = ["💖", "💗", "💝", "💘", "💓"][i];
  b.style.left = pos[i][0] + "%";
  b.style.top = pos[i][1] + "%";
  b.style.animationDelay = i * 0.4 + "s";
  b.onclick = function () {
    msg.textContent = "«" + t + "»";
    if (!b.classList.contains("done")) {
      b.classList.add("done");
      found++;
    }
    count.textContent = found + " de 5 encontrados";
    if (found === 5) {
      count.textContent = "¡Los encontraste todos! Sigue bajando… 💌";
    }
  };
  field.appendChild(b);
});

document.querySelectorAll(".menu button").forEach(function (b) {
  b.addEventListener("click", function () {
    var t = document.getElementById(b.getAttribute("data-go"));
    if (t) t.scrollIntoView({ behavior: "smooth" });
  });
});
var envBtn = document.getElementById("env"),
  hint = document.getElementById("hint");
var rainTimer = null,
  rainEnd = 0,
  RAIN_MS = 120000;
function dropHeart() {
  var h = document.createElement("div");
  h.className = "fall";
  h.textContent = ["❤️", "💖", "💕", "💗", "💌"][Math.floor(Math.random() * 5)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 1.2 + Math.random() * 1.6 + "rem";
  var dur = 4 + Math.random() * 4;
  h.style.animationDuration = dur + "s";
  document.body.appendChild(h);
  setTimeout(
    function () {
      h.remove();
    },
    dur * 1000 + 300,
  );
}
envBtn.addEventListener("click", function () {
  hint.style.animation = "none";
  hint.textContent = "Para ti, Angeli 💖";
  rainEnd = Date.now() + RAIN_MS;
  ensureRain();
});
function songActive() {
  return allAudios.some(function (a) {
    return !a.paused && !a.ended;
  });
}
function ensureRain() {
  if (rainTimer) return;
  rainTimer = setInterval(function () {
    if (Date.now() > rainEnd && !songActive()) {
      clearInterval(rainTimer);
      rainTimer = null;
      return;
    }
    dropHeart();
    dropHeart();
  }, 350);
}
var no = document.getElementById("no"),
  yes = document.getElementById("yes"),
  tries = 0;
var phrases = [
  "No",
  "¿Segura?",
  "Piénsalo bien…",
  "Mmm, no",
  "Ya casi dices que sí",
  "¡Presiona el otro!",
];
function dodge(e) {
  if (e) e.preventDefault();
  tries++;
  var box = no.parentElement.getBoundingClientRect();
  var x = Math.random() * (box.width - no.offsetWidth - 10),
    y = Math.random() * (box.height - no.offsetHeight);
  no.style.left = x + "px";
  no.style.top = y + "px";
  no.textContent = phrases[Math.min(tries, phrases.length - 1)];
  yes.style.transform = "scale(" + Math.min(1 + tries * 0.12, 1.8) + ")";
}
no.addEventListener("mouseenter", dodge);
no.addEventListener("touchstart", dodge, { passive: false });
no.addEventListener("click", dodge);

yes.onclick = function () {
  document.getElementById("ask").style.display = "none";
  document.getElementById("final").style.display = "block";
  for (var i = 0; i < 60; i++) {
    var h = document.createElement("div");
    h.className = "fall";
    h.textContent = ["❤️", "💖", "💕", "🌹", "✨"][i % 5];
    h.style.left = Math.random() * 100 + "vw";
    h.style.animationDuration = 3 + Math.random() * 3 + "s";
    h.style.animationDelay = Math.random() * 1.5 + "s";
    document.body.appendChild(h);
  }
};

var PZ_IMG = "puzzle.jpg";
var pzN = 5,
  pzOrder = [],
  pzSel = null,
  pzDone = false,
  pzBoard = document.getElementById("board"),
  pzMsg = document.getElementById("pzmsg");
function pzRender() {
  pzBoard.style.gridTemplateColumns = "repeat(" + pzN + ",1fr)";
  pzBoard.innerHTML = "";
  pzOrder.forEach(function (id, p) {
    var d = document.createElement("div");
    d.className = "piece" + (pzSel === p ? " sel" : "");
    var c = id % pzN,
      r = Math.floor(id / pzN);
    d.style.backgroundImage = "url(" + PZ_IMG + ")";
    d.style.backgroundSize = pzN * 100 + "% " + pzN * 100 + "%";
    d.style.backgroundPosition =
      (c / (pzN - 1)) * 100 + "% " + (r / (pzN - 1)) * 100 + "%";
    d.onpointerdown = function (e) {
      pzDown(e, p, d);
    };
    pzBoard.appendChild(d);
  });
}
function pzSolved() {
  return pzOrder.every(function (v, i) {
    return v === i;
  });
}
function pzDown(e, p, el) {
  if (pzDone || (e.button && e.button > 0)) return;
  e.preventDefault();
  var sx = e.clientX,
    sy = e.clientY,
    moved = false,
    ghost = null,
    r = el.getBoundingClientRect();
  function mv(ev) {
    if (!moved && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) > 6) {
      moved = true;
      ghost = el.cloneNode(false);
      ghost.style.position = "fixed";
      ghost.style.pointerEvents = "none";
      ghost.style.zIndex = "50";
      ghost.style.width = r.width + "px";
      ghost.style.height = r.height + "px";
      ghost.style.boxShadow = "0 8px 20px rgba(0,0,0,.35)";
      ghost.style.transform = "scale(1.08)";
      document.body.appendChild(ghost);
      el.style.opacity = ".3";
    }
    if (ghost) {
      ghost.style.left = ev.clientX - r.width / 2 + "px";
      ghost.style.top = ev.clientY - r.height / 2 + "px";
    }
  }
  function up(ev) {
    window.removeEventListener("pointermove", mv);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
    if (ghost) ghost.remove();
    if (!moved) {
      pzTap(p);
      return;
    }
    var t = document.elementFromPoint(ev.clientX, ev.clientY);
    t = t && t.closest ? t.closest(".piece") : null;
    var idx = t ? Array.prototype.indexOf.call(pzBoard.children, t) : -1;
    if (idx >= 0 && idx !== p) {
      pzSel = p;
      pzTap(idx);
    } else {
      pzSel = null;
      pzRender();
    }
  }
  window.addEventListener("pointermove", mv);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
}
function pzStart(n) {
  if (n) pzN = n;
  pzDone = false;
  pzSel = null;
  pzBoard.classList.remove("won");
  pzOrder = [];
  for (var i = 0; i < pzN * pzN; i++) pzOrder.push(i);
  do {
    for (var j = pzOrder.length - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var t = pzOrder[j];
      pzOrder[j] = pzOrder[k];
      pzOrder[k] = t;
    }
  } while (pzSolved());
  pzMsg.textContent = "¿Podrás descubrir la foto?";
  pzRender();
}
function pzTap(p) {
  if (pzDone) return;
  if (pzSel === null) {
    pzSel = p;
    pzRender();
    return;
  }
  if (pzSel !== p) {
    var t = pzOrder[pzSel];
    pzOrder[pzSel] = pzOrder[p];
    pzOrder[p] = t;
  }
  pzSel = null;
  pzRender();
  if (pzSolved()) {
    pzDone = true;
    pzBoard.classList.add("won");
    pzRender();
    pzMsg.textContent =
      "¡Lo lograste, Angeli! Eres un sueño, y yo soy el más afortunado de caminar a tu lado. 💖";
    for (var i = 0; i < 30; i++) {
      var h = document.createElement("div");
      h.className = "fall";
      h.textContent = ["❤️", "💖", "💕", "✨"][i % 4];
      h.style.left = Math.random() * 100 + "vw";
      h.style.animationDuration = 3 + Math.random() * 3 + "s";
      h.style.animationDelay = Math.random() * 1 + "s";
      document.body.appendChild(h);
    }
  }
}
document.getElementById("pzshuffle").onclick = function () {
  pzStart();
};
document.getElementById("pzpeek").onclick = function () {
  if (pzDone) return;
  var s = pzOrder.slice();
  pzOrder = pzOrder.map(function (_, i) {
    return i;
  });
  pzBoard.classList.add("won");
  pzRender();
  setTimeout(function () {
    pzOrder = s;
    pzBoard.classList.remove("won");
    pzRender();
  }, 1500);
};
pzStart(5);

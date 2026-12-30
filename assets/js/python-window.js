// All Python windows on a page share one interpreter (one web worker). It starts
// loading when the first window is opened, to save data. Every run gets fresh variables, see python-worker.js.
(function () {
  "use strict";

  // Input ranges of the 3D pages.
  var VECTOR_LIMIT = 6;
  var SCALAR_LIMIT = 3;
  var LOADING = "Načítava sa Python a NumPy (pri prvom otvorení asi 9 MB)…";
  var READY = "Python je pripravený. Desatinné čísla sa v ňom píšu s bodkou.";
  var FAILED = "Python sa nepodarilo načítať. Treba skontrolovať pripojenie na internet a znova kliknúť na Spustiť.";

  var windows = [];
  var worker = null;
  var loaded = false;
  var active = null; // the window whose program is running

  function startWorker() {
    var current = new Worker(windows[0].root.dataset.worker, { type: "module" });
    worker = current;
    loaded = false;
    current.onmessage = function (event) { if (worker === current) onMessage(event.data); };
    current.onerror = function () { if (worker === current) loadFailed(); };
  }

  function dropWorker() {
    if (worker) worker.terminate();
    worker = null;
    loaded = false;
  }

  function setActive(win) {
    active = win;
    windows.forEach(function (w) {
      w.runBtn.textContent = w === win ? "■ Zastaviť" : "▶ Spustiť";
      w.runBtn.disabled = Boolean(win) && w !== win;
      w.runBtn.title = w.runBtn.disabled ? "Beží program v inom okne" : "";
    });
  }

  function finish(text) {
    active.statusEl.textContent = text;
    setActive(null);
  }

  // Updates the windows that show nothing more important than the loading state.
  function setIdleStatus(text) {
    windows.forEach(function (w) {
      if (w.statusEl.textContent === LOADING || w.statusEl.textContent === FAILED) w.statusEl.textContent = text;
    });
  }

  function loadFailed() {
    dropWorker();
    setIdleStatus(FAILED);
    if (active) finish(FAILED);
  }

  function onMessage(msg) {
    if (msg.type === "load-error") {
      loadFailed();
    } else if (msg.type === "ready") {
      loaded = true;
      if (active) active.statusEl.textContent = "Program beží…";
      setIdleStatus(READY);
    } else if (msg.type === "output") {
      active.output.textContent += msg.text;
    } else if (msg.type === "error") {
      active.output.textContent += msg.text;
      active.output.classList.add("is-error");
      finish("Program skončil chybou.");
    } else if (msg.type === "done") {
      if (active.openLink) showLink(active, msg.values);
      else finish("Hotovo.");
    }
  }

  function format(values) {
    var text = values.map(function (c) {
      return String(Math.round(c * 100) / 100).replace("-", "−").replace(".", ",");
    }).join("; ");
    return values.length > 1 ? "(" + text + ")" : text;
  }

  function showLink(win, values) {
    var missing = win.names.filter(function (name, i) {
      return !values[i] || values[i].length !== (name === win.scalar ? 1 : 3);
    });
    if (missing.length) {
      finish("Hotovo. Na zobrazenie v 3D musí byť " + missing.map(function (name) {
        return "v premennej " + name + (name === win.scalar ? " číslo" : " trojica čísel");
      }).join(" a ") + ".");
      return;
    }
    var tooBig = win.names.some(function (name, i) {
      var limit = name === win.scalar ? SCALAR_LIMIT : VECTOR_LIMIT;
      return values[i].some(function (c) { return Math.abs(c) > limit; });
    });
    if (tooBig) {
      finish("Hotovo. 3D vizualizácia zobrazuje iba zložky od −6 do 6" +
        (win.scalar ? " a " + win.scalar + " od −3 do 3" : "") + ", zadané hodnoty sa do nej nezmestia.");
      return;
    }
    var url = new URL(win.root.dataset.visual, location.href);
    win.names.forEach(function (name, i) { url.searchParams.set(name, values[i].join(",")); });
    win.openLink.href = url.href;
    win.openLink.textContent = "↗ Otvoriť v 3D: " + win.names.map(function (name, i) {
      return name + " = " + format(values[i]);
    }).join(", ");
    win.openLink.hidden = false;
    finish("Hotovo.");
  }

  function run(win) {
    if (active) return;
    if (win.openLink) win.openLink.hidden = true;
    win.output.hidden = false;
    win.output.textContent = "";
    win.output.classList.remove("is-error");
    if (!worker) startWorker();
    win.statusEl.textContent = loaded ? "Program beží…" : LOADING;
    setActive(win);
    worker.postMessage({ code: win.code.value, names: win.names });
  }

  // A running program can only be stopped together with its interpreter.
  function stop() {
    dropWorker();
    finish("Program bol zastavený.");
    startWorker();
  }

  function setUp(root) {
    var scalar = root.dataset.scalar;
    var win = {
      root: root,
      scalar: scalar,
      names: (root.dataset.vectors ? root.dataset.vectors.split(",") : []).concat(scalar || []), // Python variables sent to the 3D page
      code: root.querySelector(".python-code"),
      runBtn: root.querySelector(".python-run"),
      openLink: root.querySelector(".python-open"), // null in a window without a 3D page
      statusEl: root.querySelector(".python-status"),
      output: root.querySelector(".python-output")
    };
    win.statusEl.textContent = LOADING;
    root.addEventListener("toggle", function () {
      if (!root.open || worker) return;
      setIdleStatus(LOADING);
      startWorker();
    });
    win.runBtn.addEventListener("click", function () { if (active === win) stop(); else run(win); });
    root.querySelector(".python-reset").addEventListener("click", function () {
      win.code.value = win.code.defaultValue;
      win.code.dispatchEvent(new Event("input")); // also redraws the colors
    });
    // The link must always match the code on screen.
    win.code.addEventListener("input", function () {
      if (!win.openLink || win.openLink.hidden) return;
      win.openLink.hidden = true;
      win.statusEl.textContent = "Kód sa zmenil, treba ho znova spustiť.";
    });
    win.code.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        run(win);
      }
    });
    return win;
  }

  windows = Array.from(document.querySelectorAll(".python-window"), setUp);
})();

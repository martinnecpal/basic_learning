// All Python windows on a page share one interpreter (one web worker). It starts
// loading when the first window is opened, to save data. Every run gets fresh variables, see python-worker.js.
(function () {
  "use strict";

  var KINDS = {
    matrix: { size: 9, missing: " matica 3×3" },
    vector: { size: 3, missing: " trojica čísel" },
    scalar: { size: 1, missing: " číslo" }
  };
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
    var scale = values.length > 1 ? 100 : 1000;
    var texts = values.map(function (c) {
      return String(Math.round(c * scale) / scale).replace("-", "−").replace(".", ",");
    });
    if (values.length === 1) return texts[0];
    var rows = [];
    for (var i = 0; i < texts.length; i += 3) rows.push(texts.slice(i, i + 3).join("; "));
    return "(" + rows.join(" | ") + ")";
  }

  function showLink(win, values) {
    var missing = win.names.filter(function (name, i) {
      return !values[i] || values[i].length !== KINDS[win.kinds[i]].size;
    });
    if (missing.length) {
      finish("Hotovo. Na zobrazenie " + win.where + " musí byť " + missing.map(function (name) {
        return "v premennej " + name + KINDS[win.kinds[win.names.indexOf(name)]].missing;
      }).join(" a ") + ".");
      return;
    }
    var skew = win.symmetric && win.names.filter(function (name, i) {
      var m = values[i];
      return win.kinds[i] === "matrix" && (m[1] !== m[3] || m[2] !== m[6] || m[5] !== m[7]);
    });
    if (skew && skew.length) {
      finish("Hotovo. Na zobrazenie " + win.where + " musí byť matica " + skew.join(" a ") + " symetrická, protiľahlé zložky musia byť rovnaké.");
      return;
    }
    var tooBig = win.names.map(function (name, i) {
      var range = win.ranges[i];
      return values[i].some(function (c) { return c < range[0] || c > range[1]; })
        ? name + " iba s hodnotami od " + format([range[0]]) + " do " + format([range[1]]) : "";
    }).filter(Boolean);
    if (tooBig.length) {
      finish("Hotovo. Vizualizácia zobrazuje premennú " + tooBig.join(" a premennú ") + ".");
      return;
    }
    var url = new URL(win.root.dataset.visual, location.href);
    win.names.forEach(function (name, i) { url.searchParams.set(name, values[i].join(",")); });
    win.openLink.href = url.href;
    win.openLink.textContent = "↗ Otvoriť " + (win.is3d ? "v 3D: " : "vizualizáciu: ") + win.names.map(function (name, i) {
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
    var names = [];
    var kinds = [];
    var ranges = [];
    var limits = { matrix: Number(root.dataset.matrixLimit), vector: Number(root.dataset.vectorLimit), scalar: Number(root.dataset.scalarLimit) };
    [["matrix", root.dataset.matrices], ["vector", root.dataset.vectors], ["scalar", root.dataset.scalar]].forEach(function (group) {
      (group[1] ? group[1].split(",") : []).forEach(function (item) {
        var parts = item.split(":"); // name, or name:min:max
        var limit = limits[group[0]];
        names.push(parts[0]);
        kinds.push(group[0]);
        ranges.push(parts.length === 3 ? [Number(parts[1]), Number(parts[2])] : [-limit, limit]);
      });
    });
    var is3d = /-3d\.html$/.test(root.dataset.visual);
    var win = {
      root: root,
      symmetric: "symmetric" in root.dataset,
      names: names, // Python variables sent to the interactive page
      kinds: kinds,
      ranges: ranges,
      is3d: is3d,
      where: is3d ? "v 3D" : "vo vizualizácii",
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

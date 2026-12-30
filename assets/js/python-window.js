(function () {
  "use strict";

  var LIMIT = 6; // range of the component inputs in vector-3d.html

  document.querySelectorAll(".python-window").forEach(function (root) {
    var code = root.querySelector(".python-code");
    var runBtn = root.querySelector(".python-run");
    var resetBtn = root.querySelector(".python-reset");
    var openLink = root.querySelector(".python-open");
    var statusEl = root.querySelector(".python-status");
    var output = root.querySelector(".python-output");
    var worker = null;
    var loaded = false;
    var running = false;

    function setRunning(on) {
      running = on;
      runBtn.textContent = on ? "■ Zastaviť" : "▶ Spustiť";
    }

    function finish(text) {
      setRunning(false);
      statusEl.textContent = text;
    }

    function dropWorker() {
      if (worker) worker.terminate();
      worker = null;
      loaded = false;
    }

    function loadFailed() {
      dropWorker();
      finish("Python sa nepodarilo načítať. Treba skontrolovať pripojenie na internet a skúsiť to znova.");
    }

    function showVector(v) {
      if (!v) {
        finish("Hotovo. Na zobrazenie v 3D musí byť v premennej v trojica čísel.");
        return;
      }
      if (v.some(function (c) { return Math.abs(c) > LIMIT; })) {
        finish("Hotovo. 3D vizualizácia zobrazuje iba zložky od −6 do 6, tento vektor sa do nej nezmestí.");
        return;
      }
      var text = v.map(function (c) {
        return String(Math.round(c * 100) / 100).replace("-", "−").replace(".", ",");
      }).join("; ");
      openLink.href = root.dataset.visual + "?v=" + v.join(",") + "&unit=1";
      openLink.textContent = "↗ Otvoriť v 3D: v = (" + text + ")";
      openLink.hidden = false;
      finish("Hotovo.");
    }

    function onMessage(event) {
      var msg = event.data;
      if (msg.type === "ready") {
        loaded = true;
        if (running) statusEl.textContent = "Program beží…";
      } else if (msg.type === "load-error") {
        loadFailed();
      } else if (msg.type === "output") {
        output.textContent += msg.text;
      } else if (msg.type === "error") {
        output.textContent += msg.text;
        output.classList.add("is-error");
        finish("Program skončil chybou.");
      } else if (msg.type === "done") {
        showVector(msg.vector);
      }
    }

    function run() {
      openLink.hidden = true;
      output.hidden = false;
      output.textContent = "";
      output.classList.remove("is-error");
      setRunning(true);
      statusEl.textContent = loaded ? "Program beží…" : "Načítava sa Python…";
      if (!worker) {
        worker = new Worker(root.dataset.worker, { type: "module" });
        worker.onmessage = onMessage;
        worker.onerror = loadFailed;
      }
      worker.postMessage(code.value);
    }

    function stop() {
      dropWorker();
      finish("Program bol zastavený.");
    }

    // The link must always match the code on screen.
    function codeChanged() {
      if (openLink.hidden) return;
      openLink.hidden = true;
      statusEl.textContent = "Kód sa zmenil, treba ho znova spustiť.";
    }

    runBtn.addEventListener("click", function () { if (running) stop(); else run(); });
    resetBtn.addEventListener("click", function () {
      code.value = code.defaultValue;
      code.dispatchEvent(new Event("input")); // also redraws the colors
    });
    code.addEventListener("input", codeChanged);
    code.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (!running) run();
      }
    });
  });
})();

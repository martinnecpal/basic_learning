// Exercises: "Vlož Python" copies the assignment, or the finished
// program if "Hotové riešenie" is checked, into the practice window;
// "Testuj" compares the entered results with the correct ones.
(function () {
  "use strict";

  var practice = document.getElementById("python-practice");

  // Accepts 0,29 · 0.29 · −3/7. Returns NaN for anything else.
  function parseNumber(text) {
    var parts = text.trim().replace(/[−–]/g, "-").replace(/,/g, ".").split("/");
    if (parts.length > 2 || parts.some(function (p) { return p.trim() === ""; })) return NaN;
    return parts.length === 2 ? Number(parts[0]) / Number(parts[1]) : Number(parts[0]);
  }

  // Allows for rounding to two decimal places, or to three digits in larger numbers.
  function isClose(value, answer) {
    return Math.abs(value - answer) <= Math.max(0.01, 0.005 * Math.abs(answer)) + 1e-9;
  }

  function checkRow(row) {
    var fields = Array.from(row.querySelectorAll("input"));
    var values = fields.map(function (f) { return parseNumber(f.value); });
    var answers = fields.map(function (f) { return parseNumber(f.dataset.answer); });
    var mark = row.querySelector(".exercise-mark");
    var state = "wrong";
    var text = "✗ Nesprávne";

    if (fields.every(function (f) { return f.value.trim() === ""; })) {
      state = "empty";
      text = "Nevyplnené";
    } else if (!values.every(Number.isFinite)) {
      text = "✗ Treba zadať " + (fields.length > 1 ? "tri čísla" : "číslo");
    } else if (values.every(function (v, i) { return isClose(v, answers[i]); })) {
      state = "right";
      text = "✓ Správne";
    } else if (values.every(function (v, i) { return isClose(-v, answers[i]); })) {
      text = fields.length > 1 ? "✗ Smer je opačný" : "✗ Znamienko je opačné";
    }
    mark.textContent = text;
    row.dataset.state = state;
    return state === "right";
  }

  function insertCode(exercise, button) {
    var code = practice;
    var root = code.closest(".python-window");
    var full = exercise.querySelector(".exercise-full").checked;
    var source = exercise.querySelector(full ? ".exercise-solution" : ".exercise-code").textContent;
    var untouched = code.value.trim() === "" || code.value === code.dataset.inserted;
    if (!untouched && !window.confirm("Kód v okne sa nahradí novým. Pokračovať?")) return;

    code.value = source;
    code.dataset.inserted = source;
    code.dispatchEvent(new Event("input", { bubbles: true }));
    root.querySelector(".python-output").hidden = true;

    var back = root.querySelector(".exercise-back");
    if (!back) {
      back = document.createElement("button");
      back.type = "button";
      back.className = "exercise-back";
      root.querySelector(".python-actions").append(back);
    }
    back.textContent = "↓ Späť na úlohu " + button.dataset.task;
    back.onclick = function () {
      exercise.scrollIntoView({ block: "center" });
      button.focus({ preventScroll: true });
    };

    root.open = true; // also starts loading Python
    root.scrollIntoView();
    // On touch screens the focus would open the keyboard over the code.
    if (window.matchMedia("(pointer: fine)").matches) code.focus({ preventScroll: true });
  }

  document.querySelectorAll(".exercise").forEach(function (exercise) {
    var test = exercise.querySelector(".exercise-test");
    var insertBtn = exercise.querySelector(".exercise-insert");
    var rows = Array.from(test.querySelectorAll(".exercise-row"));
    var result = test.querySelector(".exercise-result");

    function check() {
      var right = rows.map(checkRow).filter(Boolean).length;
      result.textContent = right === rows.length
        ? "Výborne, všetko je správne."
        : "Správne: " + right + " z " + rows.length + ".";
    }

    insertBtn.addEventListener("click", function () { insertCode(exercise, insertBtn); });
    test.querySelector(".exercise-check").addEventListener("click", check);
    rows.forEach(function (row) {
      row.addEventListener("input", function () {
        delete row.dataset.state;
        row.querySelector(".exercise-mark").textContent = "";
        result.textContent = "";
      });
      row.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
    });
  });
})();

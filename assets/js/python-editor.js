// Turns a plain textarea into a small Python editor: syntax colors, line numbers
// and indentation. The textarea stays on top with transparent text, so selection,
// undo and touch input remain native; without this script it is still usable.
(function () {
  "use strict";

  var INDENT = "    ";
  var CONTROL = "if elif else for while break continue return try except finally raise with as import from pass yield assert await async del";
  var WORD = "def class lambda and or not in is global nonlocal True False None";
  var TYPE = "int float str bool list tuple dict set complex bytes range enumerate zip map filter object";

  function wordSet(text) { return new Set(text.split(" ")); }
  var control = wordSet(CONTROL);
  var word = wordSet(WORD);
  var type = wordSet(TYPE);

  // 1 comment, 2 string (also unfinished), 3 number, 4 name
  var TOKEN = new RegExp([
    "(#.*)",
    "((?:\\b[rRbBfFuU]{1,2})?(?:\"\"\"[\\s\\S]*?(?:\"\"\"|$)|'''[\\s\\S]*?(?:'''|$)|\"(?:\\\\.|[^\"\\\\\\n])*\"?|'(?:\\\\.|[^'\\\\\\n])*'?))",
    "((?:\\b\\d[\\d_]*\\.?[\\d_]*|\\.\\d[\\d_]*)(?:[eE][+-]?\\d+)?j?)",
    "([\\p{L}_][\\p{L}\\p{N}_]*)"
  ].join("|"), "gu");

  function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function nameClass(name, after) {
    if (control.has(name)) return "control";
    if (word.has(name)) return "word";
    if (type.has(name)) return "type";
    return /^\s*\(/.test(after) ? "function" : "variable";
  }

  function highlight(source) {
    var html = "";
    var last = 0;
    source.replace(TOKEN, function (match, comment, string, number, name, offset) {
      var kind = comment ? "comment" : string ? "string" : number ? "number"
        : nameClass(name, source.slice(offset + match.length, offset + match.length + 20));
      html += escapeHtml(source.slice(last, offset)) + '<span class="py-' + kind + '">' + escapeHtml(match) + "</span>";
      last = offset + match.length;
      return match;
    });
    return html + escapeHtml(source.slice(last));
  }

  // execCommand keeps the browser's undo history and fires the input event.
  function insert(code, start, end, text) {
    code.setSelectionRange(start, end);
    document.execCommand(text ? "insertText" : "delete", false, text);
  }

  function indentLines(code, outdent) {
    var value = code.value;
    var start = code.selectionStart;
    var end = code.selectionEnd;
    if (!outdent && start === end) {
      insert(code, start, end, INDENT);
      return;
    }
    var from = value.lastIndexOf("\n", start - 1) + 1;
    var lastChar = end > start && value[end - 1] === "\n" ? end - 1 : end;
    var to = value.indexOf("\n", lastChar);
    if (to < 0) to = value.length;
    var before = value.slice(from, to);
    var after = outdent ? before.replace(/^ {1,4}/gm, "") : before.replace(/^(?=.)/gm, INDENT);
    if (after === before) return;
    insert(code, from, to, after);
    if (start === end) {
      var caret = Math.max(from, start - (before.length - after.length));
      code.setSelectionRange(caret, caret);
    } else {
      code.setSelectionRange(from, from + after.length);
    }
  }

  function newLine(code) {
    var before = code.value.slice(0, code.selectionStart);
    var line = before.slice(before.lastIndexOf("\n") + 1);
    var indent = line.match(/^ */)[0] + (/:\s*(#.*)?$/.test(line) ? INDENT : "");
    insert(code, code.selectionStart, code.selectionEnd, "\n" + indent);
  }

  document.querySelectorAll(".python-code").forEach(function (code) {
    var editor = document.createElement("div");
    var lines = document.createElement("div");
    var layers = document.createElement("div");
    var colors = document.createElement("pre");
    var leaveOnTab = false; // Esc, then Tab moves the focus out of the editor

    editor.className = "python-editor";
    lines.className = "python-lines";
    layers.className = "python-layers";
    colors.className = "python-colors";
    lines.setAttribute("aria-hidden", "true");
    colors.setAttribute("aria-hidden", "true");
    code.replaceWith(editor);
    layers.append(colors, code);
    editor.append(lines, layers);

    function render() {
      colors.innerHTML = highlight(code.value) + "\n";
      lines.textContent = code.value.split("\n").map(function (_, i) { return i + 1; }).join("\n");
    }

    code.addEventListener("input", render);
    code.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && !leaveOnTab && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        indentLines(code, e.shiftKey);
      } else if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.isComposing) {
        e.preventDefault();
        newLine(code);
      }
      if (e.key !== "Shift") leaveOnTab = e.key === "Escape";
    });
    render();
  });
})();

// Runs Python (Pyodide) off the main thread, so an endless loop cannot freeze the page.
import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs";

const MAX_OUTPUT = 20000;
const ready = loadPyodide().then(async (pyodide) => {
  await pyodide.loadPackage("numpy", { messageCallback: () => {} });
  pyodide.runPython("import numpy"); // so that the first run does not wait for it
  return pyodide;
});
ready.then(
  () => postMessage({ type: "ready" }),
  () => postMessage({ type: "load-error" })
);

// Keep only the part of the traceback that concerns the user's code.
function shortError(message) {
  const start = message.indexOf('File "<exec>"');
  return (start < 0 ? message : message.slice(start)).replace(/File "<exec>", line (\d+)(, in <module>)?/g, "Riadok $1").trim();
}

// The variable as a flat list of finite numbers (one for a scalar, a matrix row by row), or null.
function readNumbers(pyodide, globals, name) {
  try {
    const list = pyodide.runPython(`[float(c) for c in __import__("numpy").ravel(${name})]`, { globals });
    const values = list.toJs();
    list.destroy();
    return values.every(Number.isFinite) ? values : null;
  } catch (e) {
    return null;
  }
}

onmessage = async (event) => {
  const { code, names } = event.data;
  let pyodide;
  try {
    pyodide = await ready;
  } catch (e) {
    return; // already reported as load-error
  }
  let left = MAX_OUTPUT;
  const print = (line) => {
    if (left <= 0) return;
    left -= line.length + 1;
    postMessage({ type: "output", text: left > 0 ? line + "\n" : "… výstup je príliš dlhý, zvyšok sa nezobrazí\n" });
  };
  pyodide.setStdout({ batched: print });
  pyodide.setStderr({ batched: print });
  pyodide.setStdin({ error: true });

  const globals = pyodide.toPy({ __name__: "__main__" });
  try {
    await pyodide.loadPackagesFromImports(code, { messageCallback: () => {} });
    await pyodide.runPythonAsync(code, { globals });
    postMessage({ type: "done", values: names.map((name) => readNumbers(pyodide, globals, name)) });
  } catch (e) {
    postMessage({ type: "error", text: shortError(e.message) });
  } finally {
    globals.destroy();
  }
};

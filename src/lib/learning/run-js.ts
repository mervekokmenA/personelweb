/**
 * Kullanıcı kodunu yalıtılmış çalıştırır: gizli, sandbox'lı iframe (kaynak kökeni yok → çerez/oturum verisine erişemez)
 * içinde bir Web Worker; sonsuz döngüye karşı zaman aşımı. Sonuç postMessage ile gelir.
 */
export interface TestResult {
  name: string;
  ok: boolean;
  msg?: string;
}
export interface RunOutput {
  results: TestResult[];
  logs: string[];
  error?: string;
  timeout?: boolean;
}

const PRELUDE = `
const __results = [], __logs = [], __tests = [];
const __f = (v) => { try { const s = JSON.stringify(v); return s === undefined ? String(v) : s; } catch { return String(v); } };
console.log = console.info = console.warn = console.error = (...a) => __logs.push(a.map((x) => typeof x === "string" ? x : __f(x)).join(" "));
const assert = {
  ok(v, m) { if (!v) throw new Error(m || "Beklenen: doğru, gelen: " + __f(v)); },
  equal(a, b, m) { if (a !== b) throw new Error(m || "Beklenen: " + __f(b) + ", gelen: " + __f(a)); },
  deepEqual(a, b, m) { if (__f(a) !== __f(b)) throw new Error(m || "Beklenen: " + __f(b) + ", gelen: " + __f(a)); },
  throws(fn, m) { try { fn(); } catch (e) { return; } throw new Error(m || "Bir hata fırlatılması bekleniyordu"); },
};
function test(name, fn) { __tests.push({ name, fn }); }
`;

function workerSource(userJs: string, testJs: string): string {
  return (
    PRELUDE +
    "(async () => {\n try {\n" +
    userJs +
    "\n;\n" +
    testJs +
    "\n } catch (e) { __results.push({ name: 'Kod çalıştırılamadı', ok: false, msg: (e && e.message) || String(e) }); }\n" +
    " for (const t of __tests) { try { await t.fn(); __results.push({ name: t.name, ok: true }); } catch (e) { __results.push({ name: t.name, ok: false, msg: (e && e.message) || String(e) }); } }\n" +
    " postMessage({ results: __results, logs: __logs });\n})();"
  );
}

export function runInSandbox(userJs: string, testJs: string, timeoutMs = 3000): Promise<RunOutput> {
  return new Promise((resolve) => {
    const tag = "run-" + Math.random().toString(36).slice(2);
    const iframe = document.createElement("iframe");
    iframe.setAttribute("sandbox", "allow-scripts");
    iframe.style.display = "none";
    let finished = false;
    const finish = (out: RunOutput) => {
      if (finished) return;
      finished = true;
      window.removeEventListener("message", onMsg);
      iframe.remove();
      resolve(out);
    };
    function onMsg(e: MessageEvent) {
      if (e.source !== iframe.contentWindow || !e.data || e.data.tag !== tag) return;
      const d = e.data;
      finish({ results: d.results ?? [], logs: d.logs ?? [], error: d.error, timeout: d.timeout });
    }
    window.addEventListener("message", onMsg);
    const payload = JSON.stringify({ src: workerSource(userJs, testJs), tag, ms: timeoutMs }).replace(/</g, "\\u003c");
    iframe.srcdoc =
      "<!doctype html><script>" +
      "const P = " + payload + ";" +
      "const blob = new Blob([P.src], { type: 'text/javascript' });" +
      "let w; try { w = new Worker(URL.createObjectURL(blob)); } catch (e) { parent.postMessage({ tag: P.tag, error: 'Çalıştırıcı başlatılamadı: ' + e.message }, '*'); }" +
      "if (w) {" +
      " let done = false;" +
      " const t = setTimeout(() => { if (done) return; done = true; w.terminate(); parent.postMessage({ tag: P.tag, timeout: true }, '*'); }, P.ms);" +
      " w.onmessage = (e) => { if (done) return; done = true; clearTimeout(t); w.terminate(); parent.postMessage(Object.assign({ tag: P.tag }, e.data), '*'); };" +
      " w.onerror = (e) => { if (done) return; done = true; clearTimeout(t); w.terminate(); parent.postMessage({ tag: P.tag, error: e.message || 'Kod hatası' }, '*'); };" +
      "}" +
      "<\/script>";
    document.body.appendChild(iframe);
    setTimeout(() => finish({ results: [], logs: [], error: "Çalıştırıcı yanıt vermedi." }), timeoutMs + 4000);
  });
}

/** TypeScript → JavaScript (yalnızca tür silme); sucrase gerektiğinde yüklenir. */
export async function tsToJs(code: string): Promise<string> {
  const { transform } = await import("sucrase");
  return transform(code, { transforms: ["typescript"], disableESTransforms: true }).code;
}

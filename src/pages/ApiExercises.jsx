import { useEffect, useState } from "react";

// Week 14 Monday Study Guide: Practice Exercises 1–4
// Each one has my answer, the code, and a live demo.

const API = "https://jsonplaceholder.typicode.com";

/* ---------- Exercise 1: why the useEffect callback can't be async ---------- */

function AsyncEffectDemo() {
  const [result, setResult] = useState(null);

  // What a normal effect callback returns: a cleanup function
  function normalCallback() {
    return () => console.log("cleanup");
  }

  // What an async effect callback returns: always a Promise
  async function asyncCallback() {
    return () => console.log("cleanup");
  }

  function run(callback, name) {
    const returned = callback();
    setResult({
      name,
      type: returned instanceof Promise ? "a Promise" : typeof returned === "function" ? "a function" : String(returned),
      ok: typeof returned === "function",
    });
  }

  return (
    <div>
      <button type="button" className="button secondary small" onClick={() => run(normalCallback, "normal callback")}>
        Call a normal callback
      </button>
      <button type="button" className="button secondary small" onClick={() => run(asyncCallback, "async callback")}>
        Call an async callback
      </button>
      {result && (
        <div className="demo-box" role="status">
          <span>The {result.name} returned <strong>{result.type}</strong>.</span>
          <span className={result.ok ? "" : "error-text"}>
            {result.ok
              ? "✓ React can call this as the cleanup."
              : "✗ React can't call a Promise, so the cleanup would never run."}
          </span>
        </div>
      )}
    </div>
  );
}

/* ---------- Exercise 2: fetch post #1 when the component mounts ---------- */

function PostDetail({ postId }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setPost(null);
    async function load() {
      try {
        const res = await fetch(`${API}/posts/${postId}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setPost(await res.json());
      } catch (e) {
        if (e.name !== "AbortError") setError(e.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [postId]);

  if (loading) return <p className="demo-box">Loading post #{postId}…</p>;
  if (error) return <p className="demo-box error-text">Error: {error}</p>;
  return (
    <div className="demo-box">
      <span className="eyebrow">Post #{post.id} from JSONPlaceholder</span>
      <strong>{post.title}</strong>
    </div>
  );
}

function PostDemo() {
  const [postId, setPostId] = useState(1);
  const [mountKey, setMountKey] = useState(0); // a new key = unmount + mount again
  return (
    <div>
      <button type="button" className="button secondary small" onClick={() => { setPostId(1); setMountKey((k) => k + 1); }}>
        Mount it again
      </button>
      <button type="button" className="button secondary small" onClick={() => setPostId(99999)}>
        Try a missing post (404)
      </button>
      <PostDetail key={mountKey} postId={postId} />
    </div>
  );
}

/* ---------- Exercise 3: JSON.parse(text) vs response.json() ---------- */

function JsonDemo() {
  const [result, setResult] = useState(null);
  const [text, setText] = useState('{"name": "Dipika", "year": 2}');

  async function withResJson() {
    const res = await fetch(`${API}/posts/1`);
    const promise = res.json();                  // returns a Promise…
    const data = await promise;                  // …so we await it
    setResult({ way: "await res.json()", step: promise instanceof Promise ? "res.json() gave a Promise" : "", title: data.title });
  }

  async function withJsonParse() {
    const res = await fetch(`${API}/posts/1`);
    const body = await res.text();               // the raw body as a string
    const data = JSON.parse(body);               // synchronous: string → object
    setResult({ way: "JSON.parse(await res.text())", step: `res.text() gave a ${typeof body} (${body.length} characters)`, title: data.title });
  }

  let parsed;
  try {
    parsed = { ok: true, value: JSON.stringify(JSON.parse(text)) };
  } catch (e) {
    parsed = { ok: false, value: e.message };
  }

  return (
    <div>
      <button type="button" className="button secondary small" onClick={withResJson}>Use res.json()</button>
      <button type="button" className="button secondary small" onClick={withJsonParse}>Use res.text() + JSON.parse</button>
      {result && (
        <dl className="result-table" role="status">
          <dt>Way</dt><dd>{result.way}</dd>
          <dt>Step</dt><dd>{result.step}</dd>
          <dt>Title</dt><dd>{result.title}</dd>
        </dl>
      )}
      <div className="json-try">
        <label htmlFor="json-text" className="try">Try JSON.parse on your own text:</label>
        <textarea id="json-text" rows="2" value={text} onChange={(e) => setText(e.target.value)} />
        <p className={parsed.ok ? "try" : "error-text"}>{parsed.ok ? `✓ Parsed: ${parsed.value}` : `✗ ${parsed.value}`}</p>
      </div>
    </div>
  );
}

/* ---------- Exercise 4: check the status code and content-type ---------- */

function ResponseChecker() {
  const [result, setResult] = useState(null);

  async function check(path) {
    setResult({ path, checking: true });
    try {
      const res = await fetch(API + path);
      const type = res.headers.get("content-type");
      // Only parse when the status is OK AND the body is JSON
      const parsedOk = res.ok && type && type.includes("application/json");
      setResult({ path, status: res.status, ok: res.ok, type, parsedOk });
    } catch {
      setResult({ path, failed: true });
    }
  }

  return (
    <div>
      <button type="button" className="button secondary small" onClick={() => check("/posts/1")}>Check /posts/1</button>
      <button type="button" className="button secondary small" onClick={() => check("/posts/99999")}>Check /posts/99999</button>
      {result && (
        <dl className="result-table" role="status">
          <dt>Request</dt><dd>{result.path}</dd>
          {result.checking && (<><dt>Status</dt><dd>checking…</dd></>)}
          {result.failed && (<><dt>Result</dt><dd>Network error: the request never reached the server.</dd></>)}
          {result.status !== undefined && (
            <>
              <dt>res.status</dt><dd>{result.status}</dd>
              <dt>res.ok</dt><dd>{String(result.ok)}</dd>
              <dt>content-type</dt><dd>{result.type}</dd>
              <dt>Safe to parse?</dt><dd>{result.parsedOk ? "Yes: OK status and JSON" : "No: don't call res.json()"}</dd>
            </>
          )}
        </dl>
      )}
    </div>
  );
}

/* ---------- The four exercises ---------- */

export default function ApiExercises() {
  return (
    <>
      <section className="exercise" id="api-ex1">
        <h2>Exercise 1: Why the useEffect callback can't be async</h2>
        <p>
          An <code>async</code> function always returns a Promise. React expects an effect to return either
          nothing or a cleanup function. If it gets a Promise, it can't call it, so the cleanup never runs.
          The fix: write an async function <em>inside</em> the effect and call it.
        </p>
        <pre><code>{`useEffect(() => {
  async function load() { /* await fetch(...) */ }
  load();
  return () => controller.abort(); // cleanup still works
}, []);`}</code></pre>
        <p className="try">Try it: see what each kind of callback returns.</p>
        <AsyncEffectDemo />
      </section>

      <section className="exercise" id="api-ex2">
        <h2>Exercise 2: Fetch post #1 on mount</h2>
        <p>
          The component fetches when it first appears, with loading, error and data state, and an
          AbortController in the cleanup.
        </p>
        <pre><code>{`useEffect(() => {
  const controller = new AbortController();
  async function load() {
    const res = await fetch(".../posts/1", { signal: controller.signal });
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    setPost(await res.json());
  }
  load();
  return () => controller.abort();
}, []);`}</code></pre>
        <p className="try">Live:</p>
        <PostDemo />
      </section>

      <section className="exercise" id="api-ex3">
        <h2>Exercise 3: JSON.parse(text) vs response.json()</h2>
        <p>
          <code>response.json()</code> reads the response body and turns it into JavaScript data. It returns
          a Promise, so we <code>await</code> it. <code>JSON.parse(text)</code> works straight away on a string
          you already have. With fetch, <code>await res.json()</code> is the simple choice.
        </p>
        <pre><code>{`const data = await res.json();           // reads the body + parses
const data = JSON.parse(await res.text()); // same result, two steps`}</code></pre>
        <p className="try">Try both ways on the same response:</p>
        <JsonDemo />
      </section>

      <section className="exercise" id="api-ex4">
        <h2>Exercise 4: Checking the status code and content type</h2>
        <pre><code>{`console.log(res.status);                      // 200, 404…
console.log(res.headers.get("content-type")); // "application/json…"
if (!res.ok) throw new Error(\`HTTP \${res.status}\`);`}</code></pre>
        <p className="try">Try it: one request that works and one that returns 404.</p>
        <ResponseChecker />
      </section>
    </>
  );
}

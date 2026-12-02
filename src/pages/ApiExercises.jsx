import { useEffect, useState } from "react";

// Week 14 Monday Study Guide: Practice Exercises 1–4

// Exercise 2: fetch post #1 when the component mounts
function PostDetail() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", { signal: controller.signal });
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
  }, []);

  if (loading) return <p className="demo-box">Loading post #1…</p>;
  if (error) return <p className="demo-box error-text">Error: {error}</p>;
  return (
    <div className="demo-box">
      <span className="eyebrow">Post #1 from JSONPlaceholder</span>
      <strong>{post.title}</strong>
    </div>
  );
}

// Exercise 4: check the status code and content-type yourself
function ResponseChecker() {
  const [result, setResult] = useState(null);

  async function check(url) {
    setResult({ url, checking: true });
    try {
      const res = await fetch(url);
      setResult({ url, status: res.status, ok: res.ok, type: res.headers.get("content-type") });
    } catch (e) {
      setResult({ url, failed: "Network error: the request didn't reach the server." });
    }
  }

  return (
    <div>
      <div className="try-links">
        <button type="button" className="button secondary small" onClick={() => check("https://jsonplaceholder.typicode.com/posts/1")}>
          Check /posts/1
        </button>
        <button type="button" className="button secondary small" onClick={() => check("https://jsonplaceholder.typicode.com/posts/99999")}>
          Check /posts/99999
        </button>
      </div>
      {result && (
        <div className="demo-box" role="status">
          <code>{result.url.replace("https://jsonplaceholder.typicode.com", "")}</code>
          {result.checking && <span> checking…</span>}
          {result.failed && <span className="error-text"> {result.failed}</span>}
          {result.status !== undefined && (
            <ul className="check-list">
              <li>res.status: <strong>{result.status}</strong></li>
              <li>res.ok: <strong>{String(result.ok)}</strong></li>
              <li>content-type: <strong>{result.type}</strong></li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default function ApiExercises() {
  return (
    <>
      <section className="exercise">
        <h2>Exercise 1: Why the useEffect callback can't be async</h2>
        <p>
          An <code>async</code> function always returns a Promise. React expects an effect to return either
          nothing or a cleanup function. If it gets a Promise, it ignores it, so the cleanup never runs.
          The fix: write an async function <em>inside</em> the effect and call it.
        </p>
        <pre><code>{`useEffect(() => {
  async function load() { /* await fetch(...) */ }
  load();
  return () => controller.abort(); // cleanup still works
}, []);`}</code></pre>
      </section>

      <section className="exercise">
        <h2>Exercise 2: Fetch post #1 on mount</h2>
        <p>
          This box is a live component. It uses loading, error and data state, and an AbortController
          for cleanup.
        </p>
        <PostDetail />
      </section>

      <section className="exercise">
        <h2>Exercise 3: JSON.parse(text) vs response.json()</h2>
        <p>
          <code>response.json()</code> is a Fetch method. It reads the response body and turns it into
          JavaScript data, and it returns a Promise, so we <code>await</code> it.
        </p>
        <p>
          <code>JSON.parse(text)</code> is synchronous. It only works on a string you already have.
          With fetch, <code>await res.json()</code> is the simple choice.
        </p>
      </section>

      <section className="exercise">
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

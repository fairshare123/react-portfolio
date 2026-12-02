import { useEffect, useState } from "react";

// Answers we already have, so going Back to a page doesn't ask GitHub again.
// (GitHub only allows 60 requests per hour without logging in.)
const cache = new Map();

export function clearFetchCache() {
  cache.clear();
}

// fetch() does NOT throw on 404 or 500, so check res.ok ourselves
// and turn each problem into a clear message.
export async function apiFetch(url, signal) {
  let res;
  try {
    res = await fetch(url, { signal, headers: { Accept: "application/vnd.github+json" } });
  } catch (err) {
    if (err.name === "AbortError") throw err;
    throw makeError("Can't reach the server. Check your internet connection.", 0);
  }

  if (res.status === 403 || res.status === 429) {
    const reset = res.headers?.get?.("x-ratelimit-reset");
    const when = reset
      ? ` Try again after ${new Date(Number(reset) * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`
      : " Try again in a few minutes.";
    throw makeError(`GitHub's rate limit was reached (60 requests per hour).${when}`, res.status);
  }
  if (res.status === 404) throw makeError("Not found (404).", 404);
  if (!res.ok) throw makeError(`The server returned an error (HTTP ${res.status}).`, res.status);

  return res.json();
}

function makeError(message, status) {
  const err = new Error(message);
  err.status = status;
  return err;
}

// Custom hook: the three-state pattern (data, loading, error) in one place.
// Pass null as the url to fetch nothing.
export function useFetch(url) {
  const [state, setState] = useState(() => ({
    data: url && cache.has(url) ? cache.get(url) : null,
    loading: Boolean(url) && !cache.has(url),
    error: null,
  }));

  useEffect(() => {
    if (!url) {
      setState({ data: null, loading: false, error: null });
      return;
    }
    if (cache.has(url)) {
      setState({ data: cache.get(url), loading: false, error: null });
      return;
    }

    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });

    apiFetch(url, controller.signal)
      .then((data) => {
        cache.set(url, data);
        setState({ data, loading: false, error: null });
      })
      .catch((err) => {
        if (err.name !== "AbortError") setState({ data: null, loading: false, error: err });
      });

    // Cleanup: cancel the request if the page changes before it finishes
    return () => controller.abort();
  }, [url]);

  return state;
}

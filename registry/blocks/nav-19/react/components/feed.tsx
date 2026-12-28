"use client";

import * as React from "react";

const posts = Array.from({ length: 18 }, (_, index) => ({
  id: index + 1,
  title: `Update ${index + 1}`,
  body: "Another note from the project. Scroll to the end of what's loaded and the next few arrive.",
}));

export function Feed() {
  const [count, setCount] = React.useState(5);
  const [loading, setLoading] = React.useState(false);
  const sentinel = React.useRef<HTMLDivElement>(null);
  const done = count >= posts.length;

  React.useEffect(() => {
    const node = sentinel.current;
    if (!node || done) return;
    let cancelled = false;
    const observer = new IntersectionObserver((entries) => {
      if (cancelled || !entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      setLoading(true);
      window.setTimeout(() => {
        if (cancelled) return;
        setCount((value) => Math.min(posts.length, value + 4));
        setLoading(false);
      }, 400);
    });
    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [done, count]);

  return (
    <main className="d-flex min-vh-100 flex-column gap-4 p-7">
      <div>
        <h1 className="h3 mb-2">Activity</h1>
        <p className="fg-3 mb-0">Scroll this page. More updates load when the end comes into view.</p>
      </div>
      <ul className="list-unstyled d-grid gap-3 mb-0" style={{ maxWidth: "36rem" }}>
        {posts.slice(0, count).map((post) => (
          <li key={post.id} className="rounded-6 border p-4">
            <h2 className="h6 mb-1">{post.title}</h2>
            <p className="fg-3 mb-0">{post.body}</p>
          </li>
        ))}
      </ul>
      <div ref={sentinel} aria-hidden="true" />
      <p className="fg-3 mb-0" aria-live="polite">
        {done ? `Showing all ${posts.length} updates.` : loading ? "Loading more…" : `Showing ${count} of ${posts.length}.`}
      </p>
    </main>
  );
}

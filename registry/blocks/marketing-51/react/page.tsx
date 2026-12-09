export default function Page() {
  return (
    <header className="d-flex flex-column justify-content-between px-7 py-11" style={{ minHeight: "70vh" }}>
      <p className="fg-3 small mb-0">Journal</p>
      <div className="d-flex flex-column gap-4" style={{ maxWidth: "46rem" }}>
        <h1 className="mb-0" style={{ fontSize: "clamp(3rem, 8vw, 5.5rem)", fontWeight: 500, letterSpacing: "-0.055em", lineHeight: 0.92 }}>
          How a review should end
        </h1>
        <p className="mb-0" style={{ maxWidth: "34rem", fontSize: "1.25rem", lineHeight: 1.45 }}>
          A thread that never closes is a meeting with no agenda. This is the point where someone decides.
        </p>
      </div>
      <p className="mb-0 border-top pt-3">
        Elena Voss
        <span className="fg-3"> · Editorial · May 2, 2026 · 6 min</span>
      </p>
    </header>
  );
}

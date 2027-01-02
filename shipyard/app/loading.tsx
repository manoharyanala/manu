export default function Loading() {
  return (
    <main className="state-page" aria-live="polite" aria-busy="true">
      <div className="state-card">
        <span className="eyebrow">SHIPYARD</span>
        <h1>Getting things ready<span>.</span></h1>
        <p>We’re preparing the collection for you.</p>
        <div className="loading-track" aria-hidden="true"><span /></div>
      </div>
    </main>
  );
}

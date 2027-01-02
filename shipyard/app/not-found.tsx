import Link from "next/link";

export default function NotFound() {
  return (
    <main className="state-page">
      <div className="state-card">
        <span className="eyebrow">404 · NOT FOUND</span>
        <h1>This page has sailed away<span>.</span></h1>
        <p>The page you’re looking for may have moved or no longer exists.</p>
        <Link className="primary-button" href="/">Back to the collection</Link>
      </div>
    </main>
  );
}

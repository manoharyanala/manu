"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ reset }: ErrorProps) {
  return (
    <main className="state-page" role="alert">
      <div className="state-card">
        <span className="eyebrow">A SMALL DETOUR</span>
        <h1>That didn’t go to plan<span>.</span></h1>
        <p>Something went wrong while loading this page. Please try again.</p>
        <button className="primary-button state-retry" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}

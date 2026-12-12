"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main>
      <h1>Transmission failed</h1>
      <p>The mission briefing could not be loaded.</p>
      <button type="button" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}

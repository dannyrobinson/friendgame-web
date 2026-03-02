"use client";

import Link from "next/link";

const MOCK_RESULTS = [
  "correct",
  "correct",
  "correct-with-hint",
  "incorrect",
  "correct",
  "correct",
  "incorrect",
  "correct-with-hint",
  "correct",
  "correct",
] as const;

type ResultType = (typeof MOCK_RESULTS)[number];

function resultToSymbol(result: ResultType) {
  switch (result) {
    case "correct":
      return "🟩";
    case "correct-with-hint":
      return "🟨";
    case "incorrect":
    default:
      return "⬛";
  }
}

export default function ResultsPage() {
  const totalCorrect = MOCK_RESULTS.filter((r) => r === "correct").length;
  const totalWithHint = MOCK_RESULTS.filter((r) => r === "correct-with-hint").length;
  const total = MOCK_RESULTS.length;

  const symbols = MOCK_RESULTS.map(resultToSymbol);
  const firstRow = symbols.slice(0, 5).join("");
  const secondRow = symbols.slice(5, 10).join("");

  const shareBlock = `FriendGame • ${totalCorrect + totalWithHint}/${total}
${firstRow}
${secondRow}

Can you beat my Friend Memory Score?`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareBlock);
      alert("Copied summary to clipboard. Paste it into LinkedIn or anywhere else.");
    } catch {
      alert("Could not copy automatically. Long-press to select and copy.");
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between px-6 py-10">
      <section className="w-full max-w-md space-y-4 text-center">
        <h1 className="text-2xl font-semibold">Today&apos;s results</h1>
        <p className="text-sm text-zinc-300">
          You recognized {totalCorrect + totalWithHint} out of {total} friends.
        </p>

        <div className="mt-4 inline-flex flex-col items-center justify-center rounded-2xl bg-zinc-900 px-6 py-5 space-y-1 font-mono text-2xl">
          <span>{firstRow}</span>
          <span>{secondRow}</span>
        </div>

        <p className="text-xs text-zinc-400">
          🟩 first-try correct · 🟨 correct with hint · ⬛ missed
        </p>
      </section>

      <section className="w-full max-w-md space-y-4">
        <button
          onClick={handleCopy}
          className="w-full rounded-full bg-sky-600 px-4 py-3 text-center text-sm font-medium text-white shadow hover:bg-sky-500 active:bg-sky-700"
        >
          Copy share block
        </button>
        <div className="rounded-2xl bg-zinc-900 px-4 py-3 text-left">
          <p className="mb-2 text-xs font-medium text-zinc-300">
            What gets shared
          </p>
          <pre className="whitespace-pre-wrap break-words text-[11px] text-zinc-200">
            {shareBlock}
          </pre>
          <p className="mt-2 text-[10px] text-zinc-500">
            No friend names or photos are ever included—only this abstract grid.
          </p>
        </div>
        <Link
          href="/today"
          className="block w-full rounded-full border border-zinc-700 px-4 py-3 text-center text-sm font-medium text-zinc-100 hover:bg-zinc-900"
        >
          Back to today
        </Link>
      </section>
    </main>
  );
}


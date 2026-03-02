import Link from "next/link";

export default function TodayPage() {
  // For now, streaks and countdown are placeholders; they will be driven by real data later.
  return (
    <main className="flex min-h-screen flex-col items-center justify-between px-6 py-10">
      <section className="w-full max-w-md space-y-4 text-center">
        <p className="text-xs uppercase tracking-wide text-zinc-400">
          Today&apos;s challenge
        </p>
        <h1 className="text-2xl font-semibold">Guess 10 friends</h1>
        <p className="text-sm text-zinc-300">
          You&apos;ll see 10 profile photos from your network. Tap who you think it is from 5 names.
        </p>
        <div className="mt-4 rounded-2xl bg-zinc-900 px-5 py-4 flex items-center justify-between text-sm">
          <div>
            <p className="font-medium">Daily streak</p>
            <p className="text-zinc-300">0 days</p>
          </div>
          <div className="text-right">
            <p className="font-medium">Next deck</p>
            <p className="text-zinc-300">in 24h</p>
          </div>
        </div>
      </section>
      <section className="w-full max-w-md space-y-4">
        <Link
          href="/play"
          className="block w-full rounded-full bg-sky-600 px-4 py-3 text-center text-sm font-medium text-white shadow hover:bg-sky-500 active:bg-sky-700"
        >
          Play today&apos;s 10
        </Link>
        <div className="flex justify-between text-[11px] text-zinc-400">
          <Link href="/history">History &amp; stats</Link>
          <Link href="/settings">Settings</Link>
        </div>
      </section>
    </main>
  );
}


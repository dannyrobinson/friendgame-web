export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between px-6 py-10">
      <section className="w-full max-w-md space-y-6 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">
          FriendGame
        </h1>
        <p className="text-sm text-zinc-300">
          A simple daily game to help you remember who&apos;s who in your social network.
        </p>
        <div className="rounded-2xl bg-zinc-900 px-5 py-6 text-left space-y-3">
          <p className="text-base font-medium">How it works</p>
          <ul className="list-disc list-inside text-sm text-zinc-300 space-y-1">
            <li>Every day, you get 10 profile photos from your network.</li>
            <li>Tap the right name from 5 options.</li>
            <li>People you miss show up more often; people you know well, less.</li>
            <li>At the end, share a Wordle-style block of how you did.</li>
          </ul>
        </div>
      </section>
      <section className="w-full max-w-md space-y-4">
        <a
          href="/login"
          className="block w-full rounded-full bg-sky-600 px-4 py-3 text-center text-sm font-medium text-white shadow hover:bg-sky-500 active:bg-sky-700"
        >
          Get started – continue with social
        </a>
        <p className="text-[11px] text-center text-zinc-400">
          No email sign-up. You can only play by connecting your LinkedIn, Facebook, or another social account.
        </p>
      </section>
    </main>
  );
}

"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  const devBypass = process.env.NEXT_PUBLIC_DEV_MODE === "true";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-8 bg-zinc-950 text-zinc-50">
      <div className="w-full max-w-sm rounded-2xl bg-zinc-900 px-6 py-8 shadow-lg">
        <h1 className="text-center text-2xl font-semibold mb-4">
          FriendGame
        </h1>
        <p className="mb-6 text-sm text-zinc-300 text-center">
          How well do you really know your network? Guess 10 friends every day.
        </p>
        <div className="flex flex-col gap-3">
          <button
            className="w-full rounded-full bg-sky-600 px-4 py-3 text-sm font-medium text-white shadow hover:bg-sky-500 active:bg-sky-700"
            onClick={() => signIn("linkedin", { callbackUrl: "/today" })}
          >
            Continue with LinkedIn
          </button>
          <button
            className="w-full rounded-full bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow hover:bg-blue-500 active:bg-blue-700"
            onClick={() => signIn("facebook", { callbackUrl: "/today" })}
          >
            Continue with Facebook
          </button>
          {devBypass && (
            <button
              className="w-full rounded-full border border-dashed border-zinc-600 px-4 py-3 text-sm font-medium text-zinc-100 hover:bg-zinc-900"
              onClick={() => {
                window.location.href = "/today";
              }}
            >
              Dev mode: skip login (fake data)
            </button>
          )}
        </div>
        <p className="mt-6 text-[11px] leading-snug text-zinc-400 text-center">
          We never offer email sign-up. Your account is always tied to your social profile.
        </p>
      </div>
    </main>
  );
}


"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type CardOption = {
  id: string;
  name: string;
};

type FriendCard = {
  id: string;
  name: string;
  photoUrl: string | null;
  options: CardOption[];
};

type CardResult = "correct" | "correct-with-hint" | "incorrect" | "unanswered";

export default function PlayPage() {
  const [cards, setCards] = useState<FriendCard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hintUsedForCard, setHintUsedForCard] = useState<Record<string, boolean>>(
    {}
  );
  const [results, setResults] = useState<Record<string, CardResult>>({});
  const [finished, setFinished] = useState(false);
  const [showBack, setShowBack] = useState(false);

  useEffect(() => {
    // TODO: Replace with real API call to /api/deck/today
    const mockNames = [
      "Alex Johnson",
      "Jordan Lee",
      "Taylor Smith",
      "Casey Brown",
      "Morgan Davis",
      "Riley Green",
      "Jamie Wilson",
      "Drew Clark",
      "Parker Lewis",
      "Quinn Miller",
      "Sydney Hall",
      "Avery Young",
    ];

    const mockPhotos = [
      "https://randomuser.me/api/portraits/women/68.jpg",
      "https://randomuser.me/api/portraits/men/32.jpg",
      "https://randomuser.me/api/portraits/women/12.jpg",
      "https://randomuser.me/api/portraits/men/81.jpg",
      "https://randomuser.me/api/portraits/women/45.jpg",
      "https://randomuser.me/api/portraits/men/19.jpg",
      "https://randomuser.me/api/portraits/women/22.jpg",
      "https://randomuser.me/api/portraits/men/5.jpg",
      "https://randomuser.me/api/portraits/women/4.jpg",
      "https://randomuser.me/api/portraits/men/44.jpg",
    ];

    const nextCards: FriendCard[] = Array.from({ length: 10 }).map((_, idx) => {
      const correctName = mockNames[idx % mockNames.length];
      const decoys = mockNames
        .filter((n) => n !== correctName)
        .sort(() => Math.random() - 0.5)
        .slice(0, 4)
        .map((n) => ({ id: n, name: n }));

      const options = [...decoys, { id: correctName, name: correctName }].sort(
        () => Math.random() - 0.5
      );

      return {
        id: `card-${idx}`,
        name: correctName,
        photoUrl: mockPhotos[idx % mockPhotos.length] ?? null,
        options,
      };
    });

    // Using a microtask keeps React's lint rule happy for this simple mock
    queueMicrotask(() => {
      setCards(nextCards);
    });
  }, []);

  const currentCard = useMemo(
    () => (cards.length ? cards[currentIndex] : null),
    [cards, currentIndex]
  );

  const handleGuess = (option: CardOption) => {
    if (!currentCard) return;

    const alreadyAnswered = results[currentCard.id];
    if (alreadyAnswered && alreadyAnswered !== "unanswered") {
      return;
    }

    const isCorrect = option.name === currentCard.name;
    const usedHint = hintUsedForCard[currentCard.id];

    setResults((prev) => ({
      ...prev,
      [currentCard.id]: isCorrect
        ? usedHint
          ? "correct-with-hint"
          : "correct"
        : "incorrect",
    }));

    const nextIndex = currentIndex + 1;
    if (nextIndex >= cards.length) {
      setFinished(true);
    } else {
      setCurrentIndex(nextIndex);
      setShowBack(false);
    }
  };

  const handleUseHint = () => {
    if (!currentCard) return;
    setHintUsedForCard((prev) => ({ ...prev, [currentCard.id]: true }));
  };

  if (!cards.length) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 py-10">
        <p className="text-sm text-zinc-300">Loading today&apos;s deck…</p>
      </main>
    );
  }

  if (finished) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-6 py-10">
        <div className="w-full max-w-md rounded-2xl bg-zinc-900 px-5 py-6 space-y-4 text-center">
          <h1 className="text-2xl font-semibold">Nice work</h1>
          <p className="text-sm text-zinc-300">
            You&apos;ve finished today&apos;s 10. See how you did and share it like Wordle.
          </p>
          <Link
            href="/results"
            className="mt-2 block w-full rounded-full bg-sky-600 px-4 py-3 text-center text-sm font-medium text-white shadow hover:bg-sky-500 active:bg-sky-700"
          >
            View today&apos;s results
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
      <section className="w-full max-w-sm space-y-4 text-center">
        <p className="text-xs uppercase tracking-wide text-zinc-400">
          Card {currentIndex + 1} / {cards.length}
        </p>
        <h1 className="text-2xl font-semibold">Who is this?</h1>

        <div className="mt-4 w-full">
          <div className="fg-card-scene relative mx-auto aspect-[3/4] w-full max-w-sm">
            <div
              className={`fg-card rounded-3xl bg-zinc-900 shadow-lg ${
                showBack ? "fg-card-flipped" : ""
              }`}
            >
              <button
                type="button"
                className="fg-card-face flex h-full w-full flex-col items-center justify-center rounded-3xl px-4 py-6 hover:scale-[1.01] active:scale-[0.99] transition-transform duration-200 ease-out"
                onClick={() => {
                  if (!showBack) {
                    setShowBack(true);
                  }
                }}
              >
                {currentCard?.photoUrl ? (
                  <img
                    src={currentCard.photoUrl}
                    alt="Friend profile"
                    className="mb-4 h-40 w-40 rounded-full object-cover"
                  />
                ) : (
                  <div className="mb-4 flex h-40 w-40 items-center justify-center rounded-full bg-zinc-800 text-xs text-zinc-500">
                    Profile photo
                  </div>
                )}
                <p className="mt-2 text-xs text-zinc-300">
                  Tap the card to flip and reveal 5 names.
                </p>
              </button>

              <div className="fg-card-face fg-card-back flex h-full w-full flex-col justify-between rounded-3xl px-4 py-6">
                <div className="space-y-1 text-left text-xs text-zinc-400">
                  <p>Pick who you think this is.</p>
                  <p>One tap only; hints reduce your credit.</p>
                </div>
                <div className="mt-4 space-y-2">
                  {currentCard?.options.map((option) => (
                    <button
                      key={option.id}
                      className="w-full rounded-full bg-zinc-800 px-4 py-3 text-left text-sm font-medium text-zinc-50 hover:bg-zinc-700 active:bg-zinc-600"
                      onClick={() => handleGuess(option)}
                    >
                      {option.name}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleUseHint}
                  className="mt-4 w-full rounded-full border border-dashed border-zinc-600 px-4 py-2 text-xs text-zinc-300 hover:bg-zinc-800"
                >
                  {hintUsedForCard[currentCard?.id ?? ""]
                    ? "Hint used"
                    : "Show a hint (reduced credit)"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


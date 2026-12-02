import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cruise Clues Support & Privacy | Gamers Digital",
  description: "Get help with Cruise Clues: Caribbean Adventure and read the game's privacy policy.",
};

export default function CruiseCluesSupport() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 sm:py-20">
      <Link href="/" className="font-bold text-green-800 underline">Gamers Digital</Link>
      <h1 className="mt-8 text-4xl font-bold">Cruise Clues: Caribbean Adventure</h1>
      <section id="privacy" className="mt-10 space-y-4 leading-7">
        <h2 className="text-2xl font-semibold">Privacy policy</h2>
        <p className="text-sm text-gray-600">Effective December 2, 2026</p>
        <p>Cruise Clues is an offline game. You can play without creating an account. The game does not collect or transmit personal data, show ads, use analytics, or track players. Gamers Digital does not sell or share player data from the game.</p>
        <p>Your profile, progress, and settings stay on your device. You can delete your saved progress by removing the local save files. Contact us below if you need help finding them.</p>
      </section>
      <section id="support" className="mt-10 space-y-4 leading-7">
        <h2 className="text-2xl font-semibold">Game support</h2>
        <p>Stuck on a clue or having trouble running the game? Email <a className="text-green-800 underline" href="mailto:hello@gamersdigital.com">hello@gamersdigital.com</a>. For a technical issue, tell us which device you’re playing on, the scene you reached, and what happened.</p>
        <p>If you email us, we receive your email address and the details you choose to send so we can respond. You can use the same address for privacy questions or to request deletion of your support correspondence.</p>
      </section>
    </main>
  );
}

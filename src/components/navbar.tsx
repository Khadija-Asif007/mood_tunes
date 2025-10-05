"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-gray-950 border-b border-gray-800">
      <h1 className="text-xl font-bold text-pink-400">MoodTunes</h1>
      <div className="flex gap-6">
        <Link href="/" className="hover:text-pink-400">Home</Link>
        <Link href="/moods" className="hover:text-pink-400">Moods</Link>
        <Link href="/about" className="hover:text-pink-400">About</Link>
      </div>
    </nav>
  );
}

"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center min-h-screen">
      <Image
        src="/hero.jpg"
        alt="Music background"
        fill
        className="object-cover opacity-30 -z-10"
      />

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold mb-4"
      >
        🎶 Welcome to <span className="text-pink-400">MoodTunes</span>
      </motion.h1>
      <p className="text-gray-300 mb-8 max-w-xl">
        Your personalized sound journey — choose your mood and discover the perfect tunes.
      </p>

      <a
        href="/moods"
        className="px-6 py-3 bg-pink-500 hover:bg-pink-600 rounded-xl text-white font-medium"
      >
        Start Listening 🎧
      </a>
    </section>
  );
}

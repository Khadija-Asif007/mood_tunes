"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-8">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-4xl font-bold text-pink-400 mb-4"
      >
        About MoodTunes
      </motion.h1>
      <p className="text-gray-300 max-w-2xl mb-8">
        MoodTunes uses emotion-based algorithms to match your mood with music.  
        Whether you’re feeling happy, sad, or calm — we’ve got the perfect playlist waiting for you.  
        Discover music that truly resonates with your emotions.
      </p>
      <a
        href="/moods"
        className="px-6 py-3 bg-pink-500 hover:bg-pink-600 rounded-xl text-white"
      >
        Explore Moods →
      </a>
    </div>
  );
}

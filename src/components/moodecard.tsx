"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function MoodCard({
  title,
  img,
  color,
}: {
  title: string;
  img: string;
  color: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="rounded-xl overflow-hidden shadow-lg cursor-pointer group"
    >
      <div className="relative h-56 w-full">
        <Image src={img} alt={title} fill className="object-cover group-hover:opacity-80" />
      </div>
      <div className={`p-4 text-white font-semibold text-xl text-center ${color}`}>
        {title}
      </div>
    </motion.div>
  );
}

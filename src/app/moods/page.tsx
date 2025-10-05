"use client";
import MoodCard from "../../components/moodecard";

export default function Moods() {
  const moods = [
    { title: "Happy", img: "/happy.jpg", color: "bg-yellow-400" },
    { title: "Calm", img: "/calm.jpg", color: "bg-blue-400" },
    { title: "Sad", img: "/sad.jpg", color: "bg-indigo-400" },
    { title: "Energetic", img: "/energetic.jpg", color: "bg-red-500" },
  ];

  return (
    <div className="py-16 px-6 text-center">
      <h1 className="text-4xl font-bold mb-10 text-pink-400">Select Your Mood 🎵</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {moods.map((mood, i) => (
          <MoodCard key={i} title={mood.title} img={mood.img} color={mood.color} />
        ))}
      </div>
    </div>
  );
}


"use client";
import { useState } from "react";

const quotes = [
  "The only way to do great work is to love what you do. - Steve Jobs",
  "Success is not the key to happiness. Happiness is the key to success. - Albert Schweitzer",
  "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
  "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
  "Believe you can and you're halfway there. - Theodore Roosevelt",
];

const backgrounds = [
  "bg-gradient-to-r from-purple-400 to-pink-400",
  "bg-gradient-to-r from-green-400 to-blue-400",
  "bg-gradient-to-r from-yellow-400 to-orange-400",
  "bg-gradient-to-r from-red-400 to-purple-400",
  "bg-gradient-to-r from-teal-400 to-cyan-400",
];

export default function QuotePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);


return (
  <main className={`flex flex-col items-center justify-center min-h-screen ${backgrounds[bgIndex]}`}>
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <h1 className="text-2xl font-bold mb-4">
        Inspirational Quote
      </h1>
      <p className="text-gray-700 mb-6">
        "{quotes[currentIndex]}"
        </p>
        <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        onClick = {() => {
          setCurrentIndex((currentIndex + 1) % quotes.length);
          setBgIndex((bgIndex + 1) % backgrounds.length);
          setIsLiked(false);
        }}>
          New Quote
        </button>
        <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 ml-2"
          onClick={() => setIsLiked(!isLiked)}>
          {isLiked ? "❤️" : "🤍"}
        </button>
    </div>
  </main>
)
}
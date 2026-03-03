import React from 'react'
import { Link } from 'react-router-dom';
    

const Reviews = () => {
    const REVIEWS = [
    { name: 'Sarah K.', country: 'USA', flag: '🇺🇸', text: "The Diwali experience was truly magical. The family made me feel so welcome." },
    { name: 'Pierre L.', country: 'France', flag: '🇫🇷', text: "Safety was my priority, and Samana delivered. Clean room and a great host family." },
    { name: 'Akira H.', country: 'Japan', flag: '🇯🇵', text: "Learning to make Rangoli was an unforgettable highlight. Better than any hotel." },
];
  return (
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-black mb-12 text-center dark:text-white">Traveler Testimonials</h2>
        <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((r, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 italic">
                    <div className="flex items-center space-x-2 mb-4">
                        <span className="text-2xl">{r.flag}</span>
                        <span className="font-bold dark:text-white">{r.name}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">"{r.text}"</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Reviews

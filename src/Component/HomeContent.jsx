import React from 'react'
import { Link } from 'react-router-dom';
import { Globe, Heart, Lock } from 'lucide-react';


const HomeContent = () => {
  return (
     <div className="space-y-20 pb-20">
        <section className="relative h-[80vh] flex items-center justify-center text-center px-4 overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img  className="w-full h-full object-cover brightness-50" />
            </div>
            <div className="relative z-10 max-w-4xl">
                <h1 className="text-5xl md:text-7xl font-black text-white mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">Experience India Through Local Eyes</h1>
                <p className="text-xl text-orange-100 mb-10">Authentic cultural immersions with welcoming families in rural Maharashtra.</p>
                <div className="flex flex-wrap justify-center gap-4">
                    <Link to="/experiences" className="bg-orange-600 text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition shadow-lg">Explore Now</Link>
                    <Link to="/booking" className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold hover:scale-105 transition shadow-lg">Book Stay</Link>
                </div>
            </div>
        </section>
        
        <section className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700">
                <Heart className="text-orange-600 mb-4 h-10 w-10" />
                <h3 className="text-xl font-bold mb-2 dark:text-white">Genuine Connection</h3>
                <p className="text-gray-600 dark:text-gray-400">Live as part of the family, sharing meals and stories rather than just renting a room.</p>
            </div>
            <div className="p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700">
                <Lock className="text-orange-600 mb-4 h-10 w-10" />
                <h3 className="text-xl font-bold mb-2 dark:text-white">Safety First</h3>
                <p className="text-gray-600 dark:text-gray-400">Verified hosts and secure private environments designed specifically for solo travelers.</p>
            </div>
            <div className="p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700">
                <Globe className="text-orange-600 mb-4 h-10 w-10" />
                <h3 className="text-xl font-bold mb-2 dark:text-white">Deep Culture</h3>
                <p className="text-gray-600 dark:text-gray-400">Directly participate in festive rituals, traditional cooking, and local village life.</p>
            </div>
        </section>
    </div>
  )
}

export default HomeContent

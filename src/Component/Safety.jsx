import React from 'react'
import { Lock, CheckCircle } from 'lucide-react';

const Safety = () => {
  return (
       <div className="container mx-auto px-4 py-16 max-w-5xl">
        <h2 className="text-4xl font-black mb-12 dark:text-white">Safety & Comfort Standards</h2>
        <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-orange-50 dark:bg-gray-800 rounded-3xl space-y-4">
                <Lock className="h-12 w-12 text-orange-600" />
                <h3 className="text-2xl font-bold dark:text-white">Secure Stays</h3>
                <p className="text-gray-600 dark:text-gray-400">All homes are situated in safe, low-crime residential neighborhoods. We maintain 24/7 family presence for guest security.</p>
            </div>
            <div className="p-8 bg-blue-50 dark:bg-gray-800 rounded-3xl space-y-4">
                <CheckCircle className="h-12 w-12 text-blue-600" />
                <h3 className="text-2xl font-bold dark:text-white">Hygiene Standards</h3>
                <p className="text-gray-600 dark:text-gray-400">Filtered drinking water, clean private washrooms, and sanitized linens are guaranteed at every Samana stay.</p>
            </div>
        </div>
    </div>
  )
}

export default Safety

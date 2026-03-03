import React from 'react'
import { Users, MessageCircle } from 'lucide-react';


const HostFamily = () => {
  return (
     <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-black mb-12 dark:text-white text-center">Meet the Hosts</h2>
        <div className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-[3rem] shadow-2xl flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
                <img  className="rounded-3xl shadow-xl w-full h-[500px] object-cover" alt="Host Profile" />
            </div>
            <div className="md:w-1/2 space-y-6">
                <h3 className="text-4xl font-bold dark:text-white text-orange-600">The Kulkarni Family</h3>
                <p className="text-xl text-gray-600 dark:text-gray-300">"We have lived in this village for four generations. Opening our doors to Samana guests has been a joy for our whole family, from the kids to the grandparents."</p>
                <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-full"><Users className="text-orange-600" /></div>
                        <p className="dark:text-white font-medium">Verified by Samana Quality Check</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full"><MessageCircle className="text-green-600" /></div>
                        <p className="dark:text-white font-medium">Fluent in English, Hindi & Marathi</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default HostFamily

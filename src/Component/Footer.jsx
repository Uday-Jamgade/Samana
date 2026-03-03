import React from 'react'
import { Instagram, Mail, MessageCircle } from 'lucide-react';


const Footer = () => {
  return (
     <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 py-12">
        <div className="container mx-auto px-4 text-center">
            <div className="flex justify-center space-x-6 mb-8">
                <Instagram className="text-gray-400 hover:text-orange-600 cursor-pointer" />
                <Mail className="text-gray-400 hover:text-orange-600 cursor-pointer" />
                <MessageCircle className="text-gray-400 hover:text-orange-600 cursor-pointer" />
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">© 2024 Samana Cultural Experiences. Crafted with heart in India.</p>
        </div>
    </footer>
  )
}

export default Footer

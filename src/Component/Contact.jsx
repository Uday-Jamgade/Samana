import React from 'react'
import { Phone, Mail, Instagram, MessageCircle } from 'lucide-react';


const Contact = () => {
  return (
     <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
                <h2 className="text-4xl font-black dark:text-white">Get in Touch</h2>
                <p className="text-xl text-gray-600 dark:text-gray-400">Have questions? We're here to help you plan the perfect immersion.</p>
                <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                        <Phone className="text-orange-600" />
                        <span className="dark:text-white font-medium">+91 98765 43210</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Mail className="text-orange-600" />
                        <span className="dark:text-white font-medium">hello@samana.com</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Instagram className="text-orange-600" />
                        <span className="dark:text-white font-medium">@samana_experiences</span>
                    </div>
                </div>
            </div>
            <div className="bg-orange-100 dark:bg-gray-800 rounded-3xl p-8 flex items-center justify-center">
                <MessageCircle className="h-32 w-32 text-orange-600 opacity-20" />
            </div>
        </div>
    </div>
  )
}

export default Contact

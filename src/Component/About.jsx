import React from 'react'



const About = () => {
  return (
       <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h2 className="text-4xl font-black mb-8 dark:text-white border-b-4 border-orange-500 inline-block">Our Story</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300">
                <p>Samana started with a simple vision: to bridge the gap between global travelers and the real, warm heart of Indian family life.</p>
                <p>We believe that travel is about the people you meet. Our hosts are selected not just for their homes, but for their passion for sharing their culture.</p>
                <p className="font-bold text-orange-600 italic">"At Samana, you arrive as a guest but leave as a member of the family."</p>
            </div>
            <img  className="rounded-3xl shadow-2xl" alt="Our Family" />
        </div>
    </div>
  )
}

export default About

import React from 'react'

const Gallery = () => {
  return (
     <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-black mb-12 dark:text-white">Visual Stories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1,2,3,4,5,6,7,8].map(i => (
                <div key={i} className="aspect-square overflow-hidden rounded-2xl shadow-lg hover:scale-105 transition duration-500">
                    <img  className="w-full h-full object-cover" />
                </div>
            ))}
        </div>
    </div>
  )
}

export default Gallery

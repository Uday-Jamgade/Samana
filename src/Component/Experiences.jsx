

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Trash2, Edit3 } from 'lucide-react'; 
import { toast } from 'react-toastify';

const Experiences = () => {
    const [festivals, setFestivals] = useState([]);
    const [userRole, setUserRole] = useState(null);

    useEffect(() => {
        setUserRole(localStorage.getItem('role')); // Get user role from localStorage on component mount
    }, []);

    // Helper function to construct full image URL
    const getImageUrl = (imageUrl) => {
        if (!imageUrl) return 'https://placeholder.com/diwali.jpg';
        if (imageUrl.startsWith('http')) return imageUrl; // Already absolute URL
        return `http://localhost:3000${imageUrl}`; // Prepend backend URL to relative paths
    };

    // 1. GET - Fetch festivals from backend
    const fetchFestivals = async () => {
        try {
            const response = await fetch('https://samana-backend.onrender.com/api/festivals/get');
            const data = await response.json();
            setFestivals(data);
        } catch (err) {
            console.error("Failed to fetch:", err);
            toast.error("Failed to fetch festivals");
        }
    };

    useEffect(() => {
        fetchFestivals();
    }, []);

    // 2. DELETE - Handle festival removal
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this immersion?")) {
            try {
                const response = await fetch(`https://samana-backend.onrender.com/api/festivals/${id}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    // Update local state to remove the item instantly
                    setFestivals(festivals.filter(f => f._id !== id));
                    toast.success("Festival deleted successfully!");
                }
            } catch (err) {
                console.error("Delete failed:", err);
                toast.error("Failed to delete festival");
            }
        }
    };

    return (
        <div className="container mx-auto px-4 py-16">
            <h2 className="text-4xl font-black mb-12 dark:text-white">Curated Immersions</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                {/* 3. DYNAMIC MAPPING - Render cards from DB */}
                {festivals.map((fest) => (
                    <div key={fest._id} className="group bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-2xl transition-all hover:scale-[1.01] relative">
                        
                        {/* Action Buttons (Admin/Edit tools) */}
                        { userRole === 'Admin' ?
                        <div className="absolute top-4 right-4 flex gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Link to={`/edit/${fest._id}`} className="p-2 bg-white/90 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition">
                                <Edit3 className="h-5 w-5" />
                            </Link>
                            <button onClick={() => handleDelete(fest._id)} className="p-2 bg-white/90 rounded-full text-red-600 hover:bg-red-600 hover:text-white transition">
                                <Trash2 className="h-5 w-5" />
                            </button>
                        </div>: null
                        }

                        <img src={getImageUrl(fest.imageUrl)} className="w-full h-72 object-cover" alt={fest.title} />
                        
                        <div className="p-8">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-3xl font-bold dark:text-white">{fest.title}</h3>
                                {fest.badge && (
                                    <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold uppercase">
                                        {fest.badge}
                                    </span>
                                )}
                            </div>
                            
                            <p className="text-gray-600 dark:text-gray-400 mb-6">{fest.description}</p>
                            
                            <ul className="space-y-2 mb-8">
                                {fest.features.map((tag, index) => (
                                    <li key={index} className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                        <CheckCircle className="h-4 w-4 mr-2 text-green-500" /> {tag}
                                    </li>
                                ))}
                            </ul>

                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-2xl font-black dark:text-white">₹{fest.price?.amount}</span>
                                <Link to={`/booking`} className="bg-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-700 transition">
                                    Inquire for Dates
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Static Placeholder (Coming Soon) */}
                <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-2xl opacity-80 border-2 border-dashed border-gray-200 dark:border-gray-700 h-full">
                    <div className="w-full h-72 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                         <span className="text-gray-400 font-bold">New Immersion Photo</span>
                    </div>
                    <div className="p-8">
                        <h3 className="text-3xl font-bold dark:text-white text-gray-400">Village Harvest</h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">Connect with the land during the harvest season. Coming soon for early 2026.</p>
                        <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl text-center font-bold text-gray-400 uppercase tracking-tighter">Coming Soon</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Experiences;
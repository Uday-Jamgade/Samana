import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const EditFestival = () => {
    const { id } = useParams(); // Grabs the ID from the browser URL
    const navigate = useNavigate();
    
    // Initial state is empty, but will be filled by useEffect
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        imageUrl: '',
        badge: 'Popular',
        description: '',
        features: '', 
        price: 0
    });

    // 1. FETCH DATA ON LOAD
    useEffect(() => {
        const getOldData = async () => {
            try {
                const response = await fetch(`https://samana-backend.onrender.com/api/festivals/${id}`);
                const data = await response.json();
                
                // Important: Map the DB structure back to your Form structure
                setFormData({
                    title: data.title,
                    slug: data.slug,
                    imageUrl: data.imageUrl,
                    badge: data.badge || 'Popular',
                    description: data.description,
                    // Convert Array back to String for the input field
                    features: data.features ? data.features.join(', ') : '',
                    // Get price from the nested object
                    price: data.price ? data.price.amount : 0
                });
            } catch (err) {
                console.error("Could not load festival data", err);
                toast.error("Failed to load festival data");
            }
        };

        getOldData();
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        
        // Convert the comma string back to an array for the DB
        const updatedPayload = {
            ...formData,
            features: formData.features.split(',').map(item => item.trim()),
            price: formData.price // The backend will wrap this in the price object
        };

        try {
            const response = await fetch(`https://samana-backend.onrender.com/api/festivals/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedPayload)
            });
            
            if (response.ok) {
                toast.success('Experience Updated Successfully!');
                navigate('/'); 
            }
        } catch (err) {
            console.error('Update failed:', err);
            toast.error('Failed to update experience');
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-8 bg-white rounded-3xl shadow-xl mt-10 border border-gray-100">
            <h2 className="text-3xl font-black mb-8 text-gray-800">Edit {formData.title || 'Experience'}</h2>
            
            <form onSubmit={handleUpdate} className="space-y-5">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Festival Title</label>
                    <input 
                        type="text" 
                        value={formData.title} // This binds the state to the input
                        className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-500"
                        onChange={(e) => setFormData({...formData, title: e.target.value})} 
                    />
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                    <textarea 
                        value={formData.description} 
                        className="w-full p-4 bg-gray-50 border-none rounded-2xl h-32"
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                    />
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Features (Comma Separated)</label>
                    <input 
                        type="text" 
                        value={formData.features} 
                        className="w-full p-4 bg-gray-50 border-none rounded-2xl"
                        onChange={(e) => setFormData({...formData, features: e.target.value})} 
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Price ($)</label>
                        <input 
                            type="number" 
                            value={formData.price} 
                            className="w-full p-4 bg-gray-50 border-none rounded-2xl"
                            onChange={(e) => setFormData({...formData, price: e.target.value})} 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Badge</label>
                        <select 
                            value={formData.badge} 
                            className="w-full p-4 bg-gray-50 border-none rounded-2xl"
                            onChange={(e) => setFormData({...formData, badge: e.target.value})}
                        >
                            <option value="Popular">Popular</option>
                            <option value="New">New</option>
                            <option value="Limited">Limited</option>
                        </select>
                    </div>
                </div>

                <div className="flex gap-4 pt-4">
                    <button type="submit" className="flex-1 bg-black text-white py-4 rounded-2xl font-bold hover:bg-gray-800 transition">
                        Save Changes
                    </button>
                    <button type="button" onClick={() => navigate('/')} className="px-8 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditFestival;
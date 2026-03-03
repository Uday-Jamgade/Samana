import React, { useState } from 'react';
import  axios from 'axios';
import { toast } from 'react-toastify';

const FestivalForm = () => {
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        image: null, // File object instead of URL
        badge: 'Popular',
        description: '',
        features: '', // We will split this string into an array before sending
        price: 0
    });

    const [imagePreview, setImagePreview] = useState('');

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({...formData, image: file});
            // Show preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validate required fields
        if (!formData.title || !formData.slug || !formData.description) {
            toast.error('Please fill in all required fields (Title, Slug, Description)');
            return;
        }

        if (!formData.image) {
            toast.error('Please select an image file');
            return;
        }

        // Create FormData to handle file upload
        const submitData = new FormData();
        submitData.append('title', formData.title);
        submitData.append('slug', formData.slug);
        submitData.append('image', formData.image);
        submitData.append('badge', formData.badge);
        submitData.append('description', formData.description);
        submitData.append('price', Number(formData.price));
        
        // Add features as separate array items
        const featuresArray = formData.features.split(',').map(item => item.trim()).filter(item => item !== '');
        featuresArray.forEach((feature, index) => {
            submitData.append(`features[${index}]`, feature);

        });

        try {
            const response = await fetch('https://samana-backend.onrender.com/api/festivals/post', {
                method: 'POST',
                body: submitData
            });
            if (response.ok) {
                toast.success('Festival Created Successfully!');
                setFormData({
                    title: '',
                    slug: '',
                    image: null,
                    badge: 'Popular',
                    description: '',
                    features: '',
                    price: 0
                });
                setImagePreview('');
            } else {
                const error = await response.json();
                toast.error(`Error: ${error.message}`);
            }
        } catch (err) {
            console.error('Error saving festival:', err);
            toast.error('Error saving festival: ' + err.message);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-8 bg-gray-50 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6">Add New Festival</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                    type="text" placeholder="Festival Title" 
                    className="w-full p-3 border rounded-xl"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})} 
                />
                
                <input 
                    type="text" placeholder="URL-Slug (e.g., diwali-2024)" 
                    className="w-full p-3 border rounded-xl"
                    value={formData.slug}
                    onChange={(e) => setFormData({...formData, slug: e.target.value})} 
                />

                <div className="border-2 border-dashed border-orange-300 rounded-xl p-4">
                    <input 
                        type="file" 
                        accept="image/*"
                        className="w-full p-3"
                        onChange={handleImageChange}
                    />
                    {imagePreview && (
                        <div className="mt-4">
                            <p className="text-sm font-semibold mb-2">Image Preview:</p>
                            <img src={imagePreview} alt="Preview" className="w-full h-64 object-cover rounded-lg" />
                        </div>
                    )}
                </div>

                <textarea 
                    placeholder="Description" 
                    className="w-full p-3 border rounded-xl"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                />

                <input 
                    type="text" placeholder="Features (separate by commas: 3-Day Stay, All Meals...)" 
                    className="w-full p-3 border rounded-xl"
                    value={formData.features}
                    onChange={(e) => setFormData({...formData, features: e.target.value})} 
                />

                <div className="flex gap-4">
                    <input 
                        type="number" placeholder="Price" 
                        className="w-1/2 p-3 border rounded-xl"
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})} 
                    />
                    <select 
                        className="w-1/2 p-3 border rounded-xl"
                        value={formData.badge}
                        onChange={(e) => setFormData({...formData, badge: e.target.value})}
                    >
                        <option value="Popular">Popular</option>
                        <option value="New">New</option>
                        <option value="Limited">Limited</option>
                    </select>
                </div>

                <button type="submit" className="w-full bg-orange-600 text-white py-3 rounded-xl font-bold hover:bg-orange-700">
                    Save Festival
                </button>
            </form>
        </div>
    );
};

export default FestivalForm;



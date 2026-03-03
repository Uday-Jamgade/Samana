import React, { useState,useEffect } from 'react';
import axios from 'axios';
import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { toast } from 'react-toastify';



const Booking = () => {
    // 1. State to manage form data
    
    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        email: '',
        checkIn: '',
        checkOut: '',
        experience: '',
        message: ''
    });

    // 2. Handle input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 3. Handle Form Submission
    const handleSubmit = async (e) => {
        
        e.preventDefault();
        const userId = localStorage.getItem('id');

        if(userId){
        try {
            const response = await axios.post('https://samana-backend.onrender.com/api/bookings', formData);
            toast.success(response.data.message);
            
            // Reset form after successful submission
            setFormData({
                fullName: '',
                phoneNumber: '',
                email: '',
                checkIn: '',
                checkOut: '',
                experience: '',
                message: ''
            });

        } catch (error) {
            console.error('Error submitting booking:', error);
            toast.error(error.response?.data?.message || 'Something went wrong');
        }
    } else {
        toast.error("Please login to submit a booking.");
    }
    };

    
        const [festival, setFestival] = useState([]);
    
        // 1. GET - Fetch festivals from backend
        const fetchFestivals = async () => {
            try {
                const response = await fetch('https://samana-backend.onrender.com/api/festivals/get');
                const data = await response.json();
                setFestival(data);
            } catch (err) {
                console.error("Failed to fetch:", err);
            }
        };
    
    useEffect(() => {   
        fetchFestivals();
    }, []);

    return (
        <div className="container mx-auto px-4 py-16 max-w-3xl">
            <div className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-[3rem] shadow-2xl border-t-8 border-orange-600">
                <h2 className="text-4xl font-black mb-6 dark:text-white">Book Your Journey</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-10">We manually coordinate every stay. Fill out this form and we'll reach out within 24 hours.</p>
                
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid md:grid-cols-2 gap-6">
                        <input 
                            name="fullName"
                            type="text" 
                            placeholder="Full Name" 
                            required
                            onChange={handleChange}
                            className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-orange-600 outline-none" 
                        />
                        <input 
                            name="phoneNumber"
                            type="tel" 
                            placeholder="Contact Number" 
                            required
                            onChange={handleChange}
                            className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-orange-600 outline-none" 
                        />
                    </div>

                    <input 
                        name="email"
                        type="email" 
                        placeholder="Email Address" 
                        required
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-orange-600 outline-none" 
                    />

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-500 dark:text-gray-400 ml-1">Check-in</label>
                            <input name="checkIn" type="date" required onChange={handleChange} className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-orange-600 outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-500 dark:text-gray-400 ml-1">Check-out</label>
                            <input name="checkOut" type="date" required onChange={handleChange} className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-orange-600 outline-none" />
                        </div>
                    </div>

                    <select name="experience" onChange={handleChange} className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-orange-600">
                        <option value="">Select Experience</option>
                        {festival.map((fest) => (
                            <option key={fest.id} value={fest.title}>{fest.title}</option>
                        ))}
                    </select>

                    <textarea name="message" placeholder="Tell us a bit about yourself..." rows="4" onChange={handleChange} className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-orange-600"></textarea>
                    
                    <button type="submit" className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold text-xl hover:bg-orange-700 transition shadow-lg">Submit Inquiry</button>
                </form>
            </div>
        </div>
    );
};


export default Booking;
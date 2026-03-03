import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Component/Header.jsx';
import Footer from './Component/Footer.jsx';
import HomeContent from './Component/HomeContent.jsx';
import Experiences from './Component/Experiences.jsx';
import HostFamily from './Component/HostFamily.jsx';
import Safety from './Component/Safety.jsx';
import Gallery from './Component/Gallery.jsx';
import Reviews from './Component/Reviews.jsx';  
import Booking from './Component/Booking.jsx';
import Contact from './Component/Contact.jsx';
import About from './Component/About.jsx';
import ScrollToTop from './Component/ScrollToTop.jsx';
import FestivalForm from './Component/PostFestival.jsx';
import EditFestival from './Component/EditFestival.jsx';
import Login from './Component/Login.jsx';
import Signup from './Component/SignUp.jsx';
import Inquiery from './Component/Inquiery.jsx';


function App() {

    
     const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        if (isDarkMode) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
    }, [isDarkMode]);

    return (
        <Router>
            <ScrollToTop />
            <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 font-sans">
                {/* <script src="https://cdn.tailwindcss.com"></script>
                <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200..800&display=swap');
                    body { font-family: 'Plus Jakarta Sans', sans-serif; }
                `}</style> */}
                
                <Header isDarkMode={isDarkMode} toggleTheme={() => setIsDarkMode(!isDarkMode)} />
                
                <main className="animate-in fade-in duration-500">
                    <Routes>
                        <Route path="/" element={<HomeContent />} />
                        <Route path="/experiences" element={<Experiences />} />
                        <Route path="/host-family" element={<HostFamily />} />
                        <Route path="/safety" element={<Safety />} />
                        <Route path="/gallery" element={<Gallery />} />
                        <Route path="/reviews" element={<Reviews />} />
                        <Route path="/booking" element={<Booking />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/post-festival" element={<FestivalForm />} />
                        <Route path="/edit/:id" element={<EditFestival />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/inquiries" element={<Inquiery />} />
                        
                    </Routes>
                </main>

                <Footer />
            </div>
        </Router>
    )
  
}

export default App

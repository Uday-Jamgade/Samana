// import React from 'react'
// import { useLocation } from 'react-router-dom';
// import { Link, NavLink } from 'react-router-dom';

// import { Globe, Home, Mountain, Users, Lock, Camera, CheckCircle, Calendar, Mail, Heart, Menu, X } from 'lucide-react';
// import ThemeToggle from './ThemeToggle.jsx';
// import { useState,useEffect } from 'react';


// const Header = ({ isDarkMode, toggleTheme }) => {
//   const [isOpen, setIsOpen] = useState(false);
//     const location = useLocation();

//     const NAV_ITEMS = [
//     { name: 'Home', icon: Home, path: '/' },
//     { name: 'Experiences', icon: Mountain, path: '/experiences' },
//     { name: 'Host Family', icon: Users, path: '/host-family' },
//     { name: 'Safety', icon: Lock, path: '/safety' },
//     { name: 'Gallery', icon: Camera, path: '/gallery' },
//     { name: 'Reviews', icon: CheckCircle, path: '/reviews' },
//     { name: 'Booking', icon: Calendar, path: '/booking' },
//     { name: 'Contact', icon: Mail, path: '/contact' },
//     { name: 'About', icon: Heart, path: '/about' },
//     { name: 'Post Festival', icon: Globe, path: '/post-festival' },
//     // { name: 'Login', icon: Lock, path: '/login' },
//     { name: 'Sign Up', icon: Users, path: '/signup' },
//     { name: 'Inquiries', icon: Mail, path: '/inquiries' },
// ];

//     useEffect(() => setIsOpen(false), [location]);

//     return (
//         <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
//             <div className="container mx-auto px-4 h-16 flex items-center justify-between">
//                 <Link to="/" className="flex items-center space-x-2">
//                     <Globe className="h-7 w-7 text-orange-600" />
//                     <span className="text-xl font-black dark:text-white tracking-tighter">SAMANA</span>
//                 </Link>

//                 <nav className="hidden lg:flex items-center space-x-1">
//                     {NAV_ITEMS.map((item) => (
//                         <NavLink
//                             key={item.path}
//                             to={item.path}
//                             className={({ isActive }) => 
//                                 `px-3 py-2 rounded-full text-sm font-medium transition-colors ${
//                                     isActive 
//                                     ? 'bg-orange-600 text-white shadow-md' 
//                                     : 'text-gray-600 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-gray-800'
//                                 }`
//                             }
//                         >
//                             {item.name}
//                         </NavLink>
//                     ))}
//                     <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-2" />
//                     <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
//                 </nav>

//                 <div className="flex lg:hidden items-center space-x-2">
//                     <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
//                     <button onClick={() => setIsOpen(!isOpen)} className="p-2 dark:text-white">
//                         {isOpen ? <X /> : <Menu />}
//                     </button>
//                 </div>
//             </div>

//             {isOpen && (
//                 <div className="lg:hidden bg-white dark:bg-gray-900 border-b dark:border-gray-800 max-h-[80vh] overflow-y-auto">
//                     <div className="px-4 py-4 space-y-1">
//                         {NAV_ITEMS.map((item) => (
//                             <NavLink
//                                 key={item.path}
//                                 to={item.path}
//                                 className={({ isActive }) => 
//                                     `flex items-center space-x-3 p-3 rounded-lg ${
//                                         isActive ? 'bg-orange-600 text-white' : 'dark:text-gray-300'
//                                     }`
//                                 }
//                             >
//                                 <item.icon className="h-5 w-5" />
//                                 <span>{item.name}</span>
//                             </NavLink>
//                         ))}
//                     </div>
//                 </div>
//             )}
//         </header>
//     );
// }

// export default Header


import React, { useState, useEffect } from 'react';
import { useLocation, Link, NavLink } from 'react-router-dom';
import { Globe, Home, Mountain, Users, Lock, Camera, CheckCircle, Calendar, Mail, Heart, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

const Header = ({ isDarkMode, toggleTheme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [userRole, setUserRole] = useState(null);
    const location = useLocation();

    // 1. Fetch role from localStorage on mount and when location changes
    useEffect(() => {
        const role = localStorage.getItem('role');
        setUserRole(role);
        setIsOpen(false);
    }, [location]);

    const ALL_NAV_ITEMS = [
        { name: 'Home', icon: Home, path: '/' },
        { name: 'Experiences', icon: Mountain, path: '/experiences' },
        { name: 'Host Family', icon: Users, path: '/host-family' },
        { name: 'Safety', icon: Lock, path: '/safety' },
        { name: 'Gallery', icon: Camera, path: '/gallery' },
        { name: 'Reviews', icon: CheckCircle, path: '/reviews' },
        { name: 'Booking', icon: Calendar, path: '/booking' },
        { name: 'Contact', icon: Mail, path: '/contact' },
        { name: 'About', icon: Heart, path: '/about' },
        // Restricted Items
        { name: 'Post Festival', icon: Globe, path: '/post-festival', adminOnly: true },
        { name: 'Inquiries', icon: Mail, path: '/inquiries', adminOnly: true },
        { name: 'Sign Up', icon: Users, path: '/signup' },
    ];

    // 2. Filter items based on the user's role
    const visibleNavItems = ALL_NAV_ITEMS.filter(item => {
        if (item.adminOnly) {
            return userRole === 'Admin';
        }
        return true;
    });

    return (
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-2">
                    <Globe className="h-7 w-7 text-orange-600" />
                    <span className="text-xl font-black dark:text-white tracking-tighter">SAMANA</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center space-x-1">
                    {visibleNavItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => 
                                `px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                                    isActive 
                                    ? 'bg-orange-600 text-white shadow-md' 
                                    : 'text-gray-600 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-gray-800'
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                    <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-2" />
                    <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
                </nav>

                {/* Mobile Controls */}
                <div className="flex lg:hidden items-center space-x-2">
                    <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
                    <button onClick={() => setIsOpen(!isOpen)} className="p-2 dark:text-white">
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isOpen && (
                <div className="lg:hidden bg-white dark:bg-gray-900 border-b dark:border-gray-800 max-h-[80vh] overflow-y-auto">
                    <div className="px-4 py-4 space-y-1">
                        {visibleNavItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => 
                                    `flex items-center space-x-3 p-3 rounded-lg ${
                                        isActive ? 'bg-orange-600 text-white' : 'dark:text-gray-300'
                                    }`
                                }
                            >
                                <item.icon className="h-5 w-5" />
                                <span>{item.name}</span>
                            </NavLink>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}

export default Header;
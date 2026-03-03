import React from 'react'
import { Sun, Moon } from 'lucide-react';



const ThemeToggle = ({ isDarkMode, toggleTheme }) => {
  return (
     <button
        onClick={toggleTheme}
        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        aria-label="Toggle Theme"
    >
        {isDarkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-gray-600" />}
    </button>
  )
}

export default ThemeToggle

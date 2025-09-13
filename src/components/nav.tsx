import React from 'react'

export const nav = () => {
  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50 transition-all duration-300" id="navbar">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
                <div className="text-2xl font-bold text-blue-600">Your Name</div>
                <div className="hidden md:flex space-x-8">
                    <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 nav-link">Home</a>
                    <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 nav-link">About</a>
                    <a href="#projects" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 nav-link">Projects</a>
                    <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 nav-link">Contact</a>
                </div>
                <button className="md:hidden text-gray-700 hover:text-blue-600" id="mobile-menu-btn">
                    <i className="fas fa-bars text-xl"></i>
                </button>
            </div>
        </div>
  
   <div className="md:hidden hidden bg-white border-t" id="mobile-menu">
            <div className="px-4 py-2 space-y-2">
                <a href="#home" className="block py-2 text-gray-700 hover:text-blue-600 transition-colors duration-300">Home</a>
                <a href="#about" className="block py-2 text-gray-700 hover:text-blue-600 transition-colors duration-300">About</a>
                <a href="#projects" className="block py-2 text-gray-700 hover:text-blue-600 transition-colors duration-300">Projects</a>
                <a href="#contact" className="block py-2 text-gray-700 hover:text-blue-600 transition-colors duration-300">Contact</a>
            </div>
        </div>
    </nav>
)
}

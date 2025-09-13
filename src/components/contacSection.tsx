import React from 'react'
import { useEffect, useRef } from 'react';

const contacSection = () => {
    const sectionRef = useRef(null);
    
      useEffect(() => {
        const observerOptions = {
          threshold: 0.1,
          rootMargin: '0px 0px -50px 0px'
        };
    
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-slide-up');
            }
          });
        }, observerOptions);
    
        if (sectionRef.current) {
          observer.observe(sectionRef.current);
        }
    
        return () => {
          if (sectionRef.current) {
            observer.unobserve(sectionRef.current);
          }
        };
      }, []);
  return (
   <section ref={sectionRef} id="contact" className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
                [Put your call to action here] I'm always interested in new opportunities and exciting projects. 
                Let's discuss how we can work together!
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
                <a href="mailto:your.email@example.com" className="bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2">
                    <i className="fas fa-envelope"></i>
                    Send Email
                </a>
                <a href="tel:+1234567890" className="border-2 border-blue-600 text-blue-400 px-8 py-4 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
                    <i className="fas fa-phone"></i>
                    Call Me
                </a>
            </div>
            <div className="flex justify-center space-x-6">
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
                    <i className="fab fa-linkedin text-3xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
                    <i className="fab fa-github text-3xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
                    <i className="fab fa-twitter text-3xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
                    <i className="fab fa-instagram text-3xl"></i>
                </a>
            </div>
        </div>
    </section>
  )
}

export default contacSection

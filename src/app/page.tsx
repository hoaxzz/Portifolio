'use client';
import About from "@/components/About";
import Hero from "@/components/hero";
import Project from "@/components/project";
import ContacSection from "@/components/contacSection";
import Footer from "@/components/footer";
import { useEffect } from 'react';

export default function Home() {
    useEffect(() => {
    // Add scroll animations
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

    // Observe all sections for animation
    document.querySelectorAll('section').forEach(section => {
      observer.observe(section);
    });

    // Cleanup function
    return () => {
      observer.disconnect();
    };
  }, []);
  return (
    <div className="">
      <Hero />
      <About />
      <Project />
      <ContacSection />
      <Footer />
    </div>
  );
}

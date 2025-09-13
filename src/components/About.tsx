import Image from "next/image";
import { useEffect, useRef } from 'react';

export default function About() {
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
    <section ref={sectionRef} id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Me</h2>
                <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <p className="text-lg text-gray-600 leading-relaxed">
                        This is where you can describe about yourself. The more you describe about yourself, the more chances you have! 
                        I'm passionate about creating innovative solutions and bringing ideas to life through code.
                    </p>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Extra Information about you! Like hobbies and your goals. I believe in continuous learning and 
                        staying up-to-date with the latest technologies to deliver exceptional results.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">JavaScript</span>
                        <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">React</span>
                        <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">Node.js</span>
                        <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Python</span>
                        <span className="px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-medium">HTML/CSS</span>
                        <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">Tailwind</span>
                    </div>
                </div>
                <div className="flex justify-center">
                    <div className="w-80 h-80 bg-gradient-to-br  rounded-full flex items-center justify-center shadow-2xl">
                    <Image
                      src="/My Picture.jpg"
                      alt="Profile Picture"
                      width={160} 
                      height={160}
                      className="w-full h-full rounded-full object-cover shadow-lg"
                      priority
                    />
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}

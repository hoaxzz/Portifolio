import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <p className="text-lg text-gray-600 leading-relaxed">
              Hello! I'm a graduate of Informatics Engineering with a strong passion for creating innovative web solutions. 
              I've completed internships and the MSIB Independent Study programs in Front-End and Back-End Web Development, which 
              helped me develop solid skills in building full-stack applications.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              I am particularly interested in AI and cutting-edge technologies, and I enjoy continuously learning to improve my 
              technical skills. My goal is to contribute to impactful projects that combine creativity and technology.
            </p>

            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">JavaScript</span>
              <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">React</span>
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">Node.js</span>
              <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Python</span>
              <span className="px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-medium">HTML/CSS</span>
              <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">Tailwind</span>
              <span className="px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-medium">AI & Machine Learning</span>
            </div>
          </div>

          <div className="flex justify-center animate-fade-in">
            <div className="w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center shadow-2xl">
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

export default function Hero() {
  return (
    <section>
      <div 
        id="home"
        className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20 bg-center bg-no-repeat bg-cover"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
              {"Hi, I'm "} <span className="text-blue-600">Muhammad Tsaqib</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              {"I'm the"}
              <span className="text-purple-600 font-semibold">
                Machine Learning Developer /
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#about"
                className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Learn More About Me
              </a>
              <a
                href="#contact"
                className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                Get In Touch
              </a>
            </div>
          </div>
          <div className="mt-16 animate-bounce-slow">
            <i className="fas fa-chevron-down text-gray-400 text-2xl"></i>
          </div>
        </div>
      </div>
    </section>
    
  );
}

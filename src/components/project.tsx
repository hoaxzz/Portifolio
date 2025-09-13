import React from 'react'

const project = () => {
  return (
    <section id="projects" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Projects</h2>
                <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
                <p className="text-xl text-gray-600 mt-4">Here are some of my recent works</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                        <i className="fas fa-code text-white text-4xl"></i>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Project One</h3>
                        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                            Describe the project being very specific, you can use the Twitter standard: no more than 280 characters. 
                            Complement the information with the skills learned and how you faced challenges.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">React</span>
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs">Node.js</span>
                            <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">MongoDB</span>
                        </div>
                        <div className="flex gap-4">
                            <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-300">
                                <i className="fab fa-github text-xl"></i>
                            </a>
                            <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-300">
                                <i className="fas fa-external-link-alt text-xl"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="h-48 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                        <i className="fas fa-mobile-alt text-white text-4xl"></i>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Project Two</h3>
                        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                            Demonstrate the skills of a programmer: commitment, perseverance and accepting alternative solutions. 
                            Remember that you are selling yourself, reflect the resources used: Frameworks, libraries, platforms.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">JavaScript</span>
                            <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs">Vue.js</span>
                            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs">Firebase</span>
                        </div>
                        <div className="flex gap-4">
                            <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-300">
                                <i className="fab fa-github text-xl"></i>
                            </a>
                            <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-300">
                                <i className="fas fa-external-link-alt text-xl"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="h-48 bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                        <i className="fas fa-globe text-white text-4xl"></i>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Project Three</h3>
                        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                            If the project was collaborative, reflect it in this description, that will demonstrate communication 
                            and/or leadership skills. Additionally, mastery of a second language reflects professionalism.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="px-3 py-1 bg-cyan-100 text-cyan-800 rounded-full text-xs">Python</span>
                            <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs">Django</span>
                            <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs">PostgreSQL</span>
                        </div>
                        <div className="flex gap-4">
                            <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-300">
                                <i className="fab fa-github text-xl"></i>
                            </a>
                            <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-300">
                                <i className="fas fa-external-link-alt text-xl"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default project
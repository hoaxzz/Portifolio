import Image from 'next/image';
import React from 'react';
import { FaGithub } from 'react-icons/fa';

type Tag = {
  name: string;
  color: string;
};

type ProjectCardProps = {
  title: string;
  description: string;
  icon: string;
  gradient: string;
  tags: Tag[];
  github?: string;
  demo?: string;
  image?: string; 
};

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, icon, gradient, tags, github, demo, image }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
    <div className="h-48 flex items-center justify-center overflow-hidden">
      {image ? (
        <Image
          src={image}
          alt={title}
          width={500}
          height={300}
          className="h-48 w-full object-cover"
        />
      ) : (
        <div className={`${gradient} w-full h-full flex items-center justify-center`}>
          <i className={`${icon} text-white text-4xl`}></i>
        </div>
      )}
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4 text-sm leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag, index) => (
          <span
            key={index}
            className={`px-3 py-1 rounded-full text-xs ${tag.color}`}
          >
            {tag.name}
          </span>
        ))}
      </div>
      <div className="flex gap-4">
        {github && (
        <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full bg-gray-900 text-white hover:bg-gray-800 transition-colors duration-300"
        >
        <FaGithub size={24} />
        </a>
        )}
        {demo && (
            <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
            >
            <i className="fas fa-external-link-alt text-lg"></i>
            <span className="text-sm">Live Demo</span>
            </a>
        )}
      </div>
    </div>
  </div>
);

const Project: React.FC = () => {
  const projects: ProjectCardProps[] = [
    {
      title: "Front-End Developer Intern - Boomeco",
      description:
        "Developed responsive web pages and optimized UI/UX using React and Tailwind CSS. Contributed to real-world projects, collaborating with team members in an agile environment.",
      icon: "fas fa-laptop-code",
      gradient: "bg-gradient-to-br from-blue-400 to-green-500",
      tags: [
        { name: "React", color: "bg-blue-100 text-blue-800" },
        { name: "TailwindCSS", color: "bg-cyan-100 text-cyan-800" },
        { name: "Git", color: "bg-gray-100 text-gray-800" },
      ],
      github: "https://github.com/Bumeeco/Bumeeco-FE",
      image: "/Bomecco.png"
    },
    {
        title: "Studi Independen - Dicoding",
        description:
        "Completed Front-End and Back-End Web Development program. Built several mini-projects and a capstone project applying MERN stack technologies.",
        icon: "fas fa-graduation-cap",
        gradient: "bg-gradient-to-br from-purple-400 to-pink-500",
        tags: [
        { name: "Node.js", color: "bg-green-100 text-green-800" },
        { name: "Express", color: "bg-yellow-100 text-yellow-800" },
        { name: "MongoDB", color: "bg-teal-100 text-teal-800" },
        ],
        github: "https://github.com/hoaxzz/capstone-proyek/tree/FINAL-PROJECT",

        image: "/capstone SIB.jpg"
    },
    {
      title: "Machine Learning Project",
      description:
        "Built a machine learning model for sentiment analysis and data classification. Implemented preprocessing, training, and evaluation pipelines using Python libraries.",
      icon: "fas fa-robot",
      gradient: "bg-gradient-to-br from-indigo-400 to-purple-600",
      tags: [
        { name: "Python", color: "bg-cyan-100 text-cyan-800" },
        { name: "TensorFlow", color: "bg-orange-100 text-orange-800" },
        { name: "Scikit-Learn", color: "bg-blue-100 text-blue-800" },
      ],
      github: "https://drive.google.com/drive/folders/1KydnqlR6cMzfRBFauOCi41LNZYDVi1ft?usp=sharing",
      image : "/ML DL.jpeg"
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Projects
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          <p className="text-xl text-gray-600 mt-4">
            Here are some of my recent works
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
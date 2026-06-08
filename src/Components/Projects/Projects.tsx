import { projects, type Project } from "../../Constants/projLinks";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const FrameworkBadge = ({ name }: { name: string }) => (
  <span className="px-3 py-1 text-xs font-semibold tracking-wide uppercase rounded-full bg-blue-600/15 text-blue-400 border border-blue-500/25">
    {name}
  </span>
);

const ProjectCard = ({ project }: { project: Project }) => (
  <div className="group flex flex-col rounded-2xl overflow-hidden bg-[#111111] border border-white/8 hover:border-blue-500/40 transition-all duration-400 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10">

    {/* Image */}
    <div className="h-56 overflow-hidden">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    {/* Card Body */}
    <div className="flex flex-col flex-1 p-6 gap-4">

      {/* Title */}
      <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-400 leading-relaxed">
        {project.description}
      </p>

      {/* Frameworks */}
      <div className="flex flex-wrap gap-2">
        {project.frameworks.map((fw) => (
          <FrameworkBadge key={fw} name={fw} />
        ))}
      </div>

      {/* Buttons — always visible, pushed to bottom */}
      <div className="flex gap-3 pt-2 mt-auto">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-white/20 text-white text-sm font-medium hover:border-blue-500 hover:text-blue-400 transition-all duration-200"
        >
          <FaGithub size={15} />
          GitHub
        </a>
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition-all duration-200"
        >
          <FaExternalLinkAlt size={13} />
          Live Demo
        </a>
      </div>
    </div>
  </div>
);

const Projects = () => (
  <section id="projects" className="bg-black text-white py-24 px-6">
    <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-blue-500 text-sm font-semibold tracking-widest uppercase mb-3">
          My Work
        </p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-white">
          Featured{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-500 to-cyan-400">
            Projects
          </span>
        </h2>
        <div className="mt-4 w-16 h-1 bg-linear-to-r from-blue-500 to-cyan-400 rounded-full mx-auto" />
        <p className="mt-5 text-gray-400 max-w-xl mx-auto text-base leading-relaxed">
          A collection of projects I've built — from full-stack web apps to
          AI-powered tools. Each one crafted with attention to detail.
        </p>
      </div>

      {/* 2-col grid on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-14">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-blue-500/50 text-blue-400 font-semibold hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300"
        >
          <FaGithub size={18} />
          View All on GitHub
        </a>
      </div>
    </div>
  </section>
);

export default Projects;
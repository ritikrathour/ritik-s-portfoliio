import type React from "react";
import type { IProject } from "../utils/TSTypes";
import { Link } from "react-router";
interface IProProps {
  project: IProject;
}
export const ProjectCard: React.FC<IProProps> = ({ project }) => {
  return (
    <>
      <div className="group relative rounded-xl bg-white/5 border border-white/10 backdrop-blur-lg overflow-hidden transition duration-300 shadow-lg hover:shadow-2xl">
        {/* Image */}
        <div className="overflow-hidden h-[250px] rounded-xl">
          <img
            src={project.img}
            alt={project.title}
            className="w-full h-full! object-center  group-hover:scale-110 transition duration-300"
          />
        </div>

        {/* Glow Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-r from-purple-500/10 to-blue-500/10 blur-xl"></div>

        {/* Content */}
        <div className="relative z-10 p-5!">
          <h2 className="text-white! text-xl! font-semibold! mb-2!">
            {project.title}
          </h2>

          <p className="text-gray-400! text-sm! mb-4!">{project.desc}</p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-4!">
            {project.tech.map((t, i) => (
              <span
                key={i}
                className="text-xs! px-2! py-1! bg-white/10 text-gray-300 rounded-sm border border-white/10!"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <Link
              to={project.live}
              target="_blank"
              rel="noreferrer"
              className={` ${!project.live && "opacity-50  pointer-events-none"} flex-1 text-center text-sm py-2! rounded-lg! bg-white/10 hover:bg-white/20! text-white! transition`}
            >
              Live
            </Link>
            <Link
              to={project.github}
              target="_blank"
              rel="noreferrer"
              className={` ${!project.github && "opacity-50 pointer-events-none"} flex-1 text-center text-sm py-2! rounded-lg! border border-white/10 hover:bg-white/10! text-white! transition`}
            >
              Code
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

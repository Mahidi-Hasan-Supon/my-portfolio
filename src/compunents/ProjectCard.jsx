import React from "react";
import { Link } from "react-router";


const ProjectCard = ({ project }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
      <img src={project.image} alt={project.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-semibold">{project.name}</h3>
        <p className="text-gray-400 mt-2 line-clamp-2">{project.description}</p>
        <div className="mt-4 flex justify-between items-center">
          <div className="flex gap-2 text-sm text-gray-300">
            {/* {project.live.slice(0, 2).map((t) => (
              <span key={t} className="bg-gray-700 px-2 py-1 rounded">{t}</span>
            ))} */}
              <div className="mt-4">
             <p><strong>Live link:</strong> <a href={project.live} target="_blank" rel="noreferrer" className="text-indigo-400">live</a></p>
           </div>
          </div>
          {/* <Link to={`/projects/${project.id}`} className="text-indigo-400 hover:underline">
            View Details
          </Link> */}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

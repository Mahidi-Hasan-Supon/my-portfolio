import React from "react";
import projects from "../data/project";
import { useNavigate, useParams } from "react-router";


const ProjectDetail = () => {
  const { id } = useParams();
  console.log(id)
  const navigate = useNavigate();
  const p = projects.find((x) => x.id === id);

  if (!p) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Project not found. <button onClick={() => navigate("/")} className="text-indigo-400">Go home</button></p>
      </div>
    );
  }

  return (
    // <div className="min-h-screen bg-gray-900 text-white p-8">
    //   <div className="container mx-auto">
    //     <button onClick={() => navigate(-1)} className="mb-4 text-gray-300 hover:text-white">← Back</button>
    //     <div className="grid md:grid-cols-2 gap-8">
    //       <img src={p.image} alt={p.name} className="w-full h-80 object-cover rounded" />
    //       <div>
    //         <h1 className="text-3xl font-bold">{p.name}</h1>
    //         <p className="text-gray-300 mt-3">{p.description}</p>

    //         <div className="mt-4">
    //           <h4 className="font-semibold">Main Tech Stack</h4>
    //           <div className="flex gap-2 mt-2">
    //             {p.tech.map((t) => <span key={t} className="bg-gray-800 px-3 py-1 rounded">{t}</span>)}
    //           </div>
    //         </div>

    //         <div className="mt-4">
    //           <p><strong>Live:</strong> <a href={p.live} target="_blank" rel="noreferrer" className="text-indigo-400">{p.live}</a></p>
    //           <p className="mt-2"><strong>Client Repo:</strong> <a href={p.clientRepo} target="_blank" rel="noreferrer" className="text-indigo-400">{p.clientRepo}</a></p>
    //         </div>

    //         <div className="mt-6 bg-gray-800 p-4 rounded">
    //           <h4 className="font-semibold">Challenges faced</h4>
    //           <p className="text-gray-300 mt-2">{p.challenges}</p>

    //           <h4 className="mt-4 font-semibold">Potential improvements</h4>
    //           <p className="text-gray-300 mt-2">{p.future}</p>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <h1>details</h1>

  );
};

export default ProjectDetail;

import React from "react";

const Experience = () => {
  return (
    <section id="experience" className="py-16 bg-gray-850/10">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6">Experience</h2>

        <div className="space-y-4">

          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="font-semibold text-xl">MERN Stack Developer — Project Based Experience</h3>
            <p className="text-gray-400">2025 - Present</p>

            <ul className="list-disc ml-5 mt-3 text-gray-300 space-y-1">
              <li>Completed 20+ real-world projects including websites, dashboards, and UI-focused applications.</li>
              <li>Built fully responsive and mobile-first layouts using React & Tailwind CSS.</li>
              <li>Developed reusable components, improved UI/UX, and optimized project performance.</li>
              <li>Worked with animations using Framer Motion to create smooth user interactions.</li>
              <li>Gained hands-on experience with routing, API integration, and state management.</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;

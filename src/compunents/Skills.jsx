import React from "react";

/* Simple visual skill bars. Replace percentages as needed */
const skillGroups = {
  Frontend: [
    { name: "HTML", pct: 95 },
    { name: "CSS", pct: 90 },
    { name: "JavaScript", pct: 85 },
    { name: "React", pct: 85 },
    { name: "Tailwind", pct: 90 },
  ],
  Tools: [
    { name: "Git", pct: 80 },
    { name: "VSCode", pct: 90 },
    { name: "Figma (basics)", pct: 60 },
  ],
};

const Skills = () => {
  return (
    <section id="skills" className="py-16 bg-gray-850/20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6">Skills</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skillGroups).map(([group, skills]) => (
            <div key={group}>
              <h3 className="text-xl font-semibold mb-3">{group}</h3>
              <div className="space-y-3">
                {skills.map((s) => (
                  <div key={s.name}>
                    <div className="flex justify-between mb-1">
                      <span>{s.name}</span>
                      <span className="text-sm text-gray-400">{s.pct}%</span>
                    </div>
                    <div className="w-full bg-gray-700 h-3 rounded">
                      <div className="h-3 rounded bg-indigo-500" style={{ width: `${s.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

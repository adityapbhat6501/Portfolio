// src/components/Skills.jsx
import React from "react";

const Skills = () => {
  const skills = [
    "Python / PyTorch",
    "JavaScript / React",
    "Node.js / Express",
    "SQL / MongoDB",
    "TensorFlow / Keras",
    "Cloud (AWS/GCP)",
    "Docker / Kubernetes",
    "Data Visualization",
  ];

  return (
    <section id="skills" className="retro-box-bw p-6 md:p-10">
      <h2 className="text-4xl border-b-4 border-dashed border-gray-400 pb-2 mb-6 uppercase">
        Skills<span className="blinking-cursor">_</span>
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        {skills.map((skill, idx) => (
          <div key={idx} className="brick-button p-4">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

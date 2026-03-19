import React from "react";

const Skills = () => {
  const skillList = [
    "React", "Python", "AI/ML", "Cloud Computing", "TypeScript",
    "DevOps", "UI/UX Design", "Data Science", "Blockchain", "Cybersecurity"
  ];

  return (
    <div className="w-full bg-white/50 backdrop-blur-md p-6  py-8 rounded-xl shadow-md">
      {/* Skill badges */}
      <div className="flex flex-wrap gap-3 w-full">
        {skillList.map((skill, idx) => (
          <span
            key={idx}
            className="px-4 py-2 text-xs font-semibold rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Skills;

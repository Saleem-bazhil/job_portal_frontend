import React from "react";
import { TrendingUp } from "lucide-react";

const SkillBadge = ({ skill, level }) => {
  let bgColor = "";
  let textColor = "";

  switch (level) {
    case "expert":
      bgColor = "bg-green-100";
      textColor = "text-green-800";
      break;
    case "intermediate":
      bgColor = "bg-yellow-100";
      textColor = "text-yellow-800";
      break;
    case "beginner":
      bgColor = "bg-indigo-100";
      textColor = "text-indigo-800";
      break;
    default:
      bgColor = "bg-gray-100";
      textColor = "text-gray-800";
  }

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${bgColor} ${textColor}`}
    >
      {skill}
    </span>
  );
};

const SkillsAnalysis = () => {
  const skills = {
    strong: ["React", "TypeScript", "JavaScript", "Node.js", "CSS"],
    improving: ["Python", "AWS", "Docker"],
    recommended: ["GraphQL", "Kubernetes", "CI/CD"],
  };

  return (
    <div className="p-6 bg-white rounded-xl mt-6 shadow-md border-white/30">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl bg-primary/10">
          <TrendingUp className="h-5 w-5 text-primary" />
        </div>
        <h3 className="text-lg font-bold">Skills Analysis</h3>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold mb-2 text-success">Strong Skills</h4>
          <div className="flex flex-wrap gap-2">
            {skills.strong.map((skill, idx) => (
              <SkillBadge key={idx} skill={skill} level="expert" />
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-2 text-primary">Improving</h4>
          <div className="flex flex-wrap gap-2">
            {skills.improving.map((skill, idx) => (
              <SkillBadge key={idx} skill={skill} level="intermediate" />
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
            Recommended to Learn
          </h4>
          <div className="flex flex-wrap gap-2">
            {skills.recommended.map((skill, idx) => (
              <SkillBadge key={idx} skill={skill} level="beginner" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsAnalysis;

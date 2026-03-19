import React, { useEffect, useState } from "react";
import { MapPin, Clock, DollarSign } from "lucide-react";
import api from "../api";

const HomeCard = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api
      .get("/jobs/job-detail/") // your Django API
      .then((res) => setJobs(res.data))
      .catch((err) => console.error("Error fetching jobs:", err));
  }, []);

  // Helper to convert skills text -> array
  const getSkillsArray = (skills) => {
    if (!skills) return [];
    if (Array.isArray(skills)) return skills;
    return skills.split(",").map((s) => s.trim());
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {jobs.slice(0, 3).map((jobItem) => {  // restrict to only 3 jobs
        const skillsArray = getSkillsArray(jobItem.skills);

        return (
          <div
            key={jobItem.id}
            className="w-full gap-4 bg-white/50 backdrop-blur-md shadow-sm p-6 rounded-xl hover:border hover:border-primary"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-smooth">
                {jobItem.role}
              </h3>
              <p className="text-sm font-medium text-green-600">
                {jobItem.match_score}% match
              </p>
            </div>

            {/* Body */}
            <div>
              <p className="text-muted-foreground mb-4">{jobItem.company}</p>
              <div className="flex flex-wrap gap-5 mb-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {jobItem.location}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {jobItem.work_time}
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />
                  {jobItem.salary}
                </div>
              </div>

              {/* Skills as badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {skillsArray.length ? (
                  skillsArray.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-gray-400">No skills listed</span>
                )}
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center">
                <p className="text-gray-500 text-sm">
                  {jobItem.date
                    ? new Date(jobItem.date).toLocaleDateString()
                    : ""}
                </p>
                <button className="gradient-primary transition duration-200">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {/* Optional: show message if no jobs */}
      {jobs.length === 0 && (
        <p className="text-gray-600 text-center col-span-full">
          No jobs available
        </p>
      )}
    </div>
  );
};

export default HomeCard;

import React, { useEffect, useState } from "react";
import api from "../api"; // make sure this exists

const JobCard = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api
      .get("/jobs/job-detail/") // your Django API
      .then((res) => setJobs(res.data))
      .catch((err) => console.error("Error fetching jobs:", err));
  }, []);

  // Helper to convert skills string -> array
  const getSkillsArray = (skills) => {
    if (!skills) return [];
    if (Array.isArray(skills)) return skills;
    return skills.split(",").map((s) => s.trim());
  };

  return (
    <div className="grid gap-6">
      {jobs.length > 0 ? (
        jobs.map((job) => {
          const skillsArray = getSkillsArray(job.skills);

          return (
            <div
              key={job.id}
              className="col-span-8 w-full bg-white/50 backdrop-blur-md shadow-sm p-6 rounded-xl mt-8 hover:border-primary hover:border"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-4 flex-wrap">
                <h4 className="text-lg sm:text-xl font-semibold text-gray-800">
                  {job.role}
                </h4>
                <p className="text-sm sm:text-base font-medium text-green-600">
                  {job.match_score}% match
                </p>
              </div>

              {/* Body */}
              <div className="mb-4">
                <p className="text-md sm:text-lg text-gray-900 mb-2">
                  {job.company}
                </p>
                <div className="flex flex-wrap gap-4 text-gray-700 mb-4 text-sm sm:text-base">
                  <span>{job.location}</span>
                  <span>{job.work_time}</span>
                  <span>{job.salary}</span>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {skillsArray.length > 0 ? (
                    skillsArray.map((skill, index) => (
                      <span
                        key={index}
                        className="inline-block bg-blue-100 text-blue-800 text-xs sm:text-sm font-semibold px-2 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-gray-400">No skills listed</span>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center flex-wrap">
                <p className="text-gray-500 text-sm sm:text-base">
                  {new Date(job.date).toLocaleDateString()}
                </p>
                <button className="gradient-primary transition">Apply Now</button>
              </div>
            </div>
          );
        })
      ) : (
        <p className="text-gray-600 text-center">Loading jobs...</p>
      )}
    </div>
  );
};

export default JobCard;

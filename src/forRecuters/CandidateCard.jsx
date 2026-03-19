import React, { useEffect, useState } from "react";
import { Star, MapPin, Briefcase, Mail, Phone } from "lucide-react";
import api from "../api"; // Axios instance

const CandidateCard = () => {
  const [candidatesData, setCandidatesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/candidates/candidates-detail/")
      .then((response) => {
        console.log(response.data);
        
        setCandidatesData(response.data || []);
      })
      .catch((error) => {
        console.error(error);
        setCandidatesData([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center text-gray-500 p-6 border rounded-xl">
        Loading candidates...
      </div>
    );
  }

  if (candidatesData.length === 0) {
    return (
      <div className="text-center text-gray-500 p-6 border rounded-xl">
        No candidates found.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {candidatesData.map((candidate, index) => {
        // Ensure skills is an array
        const skillsArray = Array.isArray(candidate.skills)
          ? candidate.skills
          : candidate.skills
          ? candidate.skills.split(",").map((s) => s.trim())
          : [];

        return (
          <div
            key={index}
            className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition mt-6"
          >
            {/* Top Section */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-4">
                <div className="h-14 w-14 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-lg">
                  {candidate.avatar || candidate.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold">{candidate.name}</h3>
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  </div>
                  <p className="text-sm text-gray-500">{candidate.title}</p>
                  <div className="flex gap-4 text-sm text-gray-500 mt-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" /> {candidate.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-4 w-4" /> {candidate.experience}
                    </span>
                  </div>
                </div>
              </div>

              {/* Match Percentage */}
              <div className="text-right">
                <h4 className="text-xl font-bold text-green-600">
                  {candidate.match_score || 0}%
                </h4>
                <p className="text-xs text-gray-400">Match</p>
              </div>
            </div>

            {/* Skills Section */}
            <div className="flex flex-wrap gap-2 mb-4">
              {skillsArray.length > 0 ? (
                skillsArray.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <span className="text-gray-400 text-xs">No skills listed</span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition">
                <Mail className="h-4 w-4 inline mr-1" />
                Message
              </button>
              <button className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition">
                <Phone className="h-4 w-4 inline mr-1" />
                Schedule
              </button>
              <button className="bg-indigo-600 text-white py-2 px-6 rounded-xl hover:bg-indigo-700 transition">
                View Profile
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CandidateCard;

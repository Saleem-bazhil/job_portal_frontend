import React, { useState } from "react";
import { Search, Filter } from "lucide-react";
import CandidateCard from "./CandidateCard";

const CandidateSearch = () => {
  const [activeTab, setActiveTab] = useState("all");

  // Example candidate data (you can later fetch this from your API)
  const candidate = {
    name: "Sarah Johnson",
    title: "Senior Frontend Developer",
    location: "San Francisco, CA",
    experience: "8 years",
    skills: ["React", "TypeScript", "Node.js"],
    match: 96,
    avatar: "SJ",
  };

  return (
    <div className=" rounded-xl shadow p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-50 rounded-lg">
          <Search className="h-5 w-5 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold">Smart Candidate Search</h2>
          <p className="text-sm text-gray-500">AI-powered candidate matching</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by skills, experience, location..."
            className="pl-10 w-full border border-gray-300 rounded-lg py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
          />
        </div>
        <button className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100 transition">
          <Filter className="h-4 w-4" /> Filters
        </button>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex border-b">
        {["all", "shortlisted", "interviewed"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 text-sm font-medium border-b-2 transition ${
              activeTab === tab
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-indigo-600"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Candidate Card */}
      <CandidateCard />
    </div>
  );
};

export default CandidateSearch;

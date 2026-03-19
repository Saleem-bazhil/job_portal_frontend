import React, { useState } from "react";
import { Zap, MapPin, Clock } from "lucide-react";
import JobCard from "./JobCard";

const menuLinks = [
  { name: "All Jobs", value: "all", icons: Zap },
  { name: "Remote", value: "remote", icons: MapPin },
  { name: "Hybrid", value: "hybrid", icons: Clock },
  // add more tabs if needed
];

const JobRecommendation = () => {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="rounded-xl col-span-8 bg-white p-6 mt-10 shadow-md">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Zap className="h-6 w-6 text-primary drop-shadow-sm" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Job Recommendations</h2>
            <p className="text-gray-600 text-sm">
              Personalized matches based on your profile
            </p>
          </div>
        </div>
        <button className="px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-100 transition">
          Filters
        </button>
      </div>

      {/* Grid Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
        {menuLinks.map((item, index) => {
          const isActive = activeTab === item.value;
          return (
            <button
              key={index}
              onClick={() => setActiveTab(item.value)}
              className={`flex items-center justify-center gap-2 py-3 font-semibold rounded-lg border transition-all duration-300
                ${
                  isActive
                    ? "bg-primary/10 text-primary border-primary shadow"
                    : "bg-gray-100 text-gray-700 border-transparent hover:bg-primary/5 hover:text-primary"
                }`}
            >
              {item.icons && (
                <item.icons
                  className={`h-4 w-4 ${
                    isActive ? "text-primary" : "text-gray-500"
                  }`}
                />
              )}
              {item.name}
            </button>
          );
        })}
      </div>

      {/* card  */}
      <div className="grid-cols-1 md:grid-cols-12">
        <JobCard/>
      </div>
    </div>
  );
};

export default JobRecommendation;

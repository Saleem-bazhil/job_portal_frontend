// src/forRecuters/StatsGrid.jsx
import React from "react";
import { statsData } from "./data";
import { Briefcase } from "lucide-react";

const StatsGrid = () => {
  return (
    <div className="w-full max-w-full bg-white border-white/30 rounded-xl shadow-md p-8 flex items-center justify-between
                    transform transition-transform duration-300 ease-in-out hover:scale-105">
      {/* Left Section */}
      <div className="flex flex-col">
        <p className='text-sm text-muted-foreground mb-1'>Applied Jobs</p>
        <p className='text-3xl font-bold mb-2'>24</p>
      </div>

      {/* Right Icon */}
      <div className='p-3 rounded-xl bg-primary/10'>
        <Briefcase className="h-10 w-10 text-primary" />
      </div>
    </div>
  );
};

export default StatsGrid;

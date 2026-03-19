// src/forRecuters/Recruiters.jsx
import React from "react";
import StatsGrid from "./StatsGrid";
import CandidateSearch from "./CandidateSearch";
import RecentActivity from "./RecentActivity";
import RecruitersHeader from "./RecruitersHeader";
import CandidateCard from "./CandidateCard";
import Analysis from "./Analysis";
import ChatbotLauncher from "../chatbot/ChatBotLauncher";





const Recruiters = () => {
  return (
    <section className=" min-h-screen p-22 mx-auto bg-background">
      <div className="container mx-auto">
         <RecruitersHeader />

      {/* Stats Section */}
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
           <StatsGrid />
           <StatsGrid />
           <StatsGrid />
           <StatsGrid />
        </div>

      {/* Other Sections */}
      <div className="grid grid-cols-12 gap-8">
        <div className="rounded-xl col-span-8 mt-10 bg-white ">

            <CandidateSearch/>
            {/* <RecentActivity/> */}
        </div>
        <div className="col-span-4 mt-10">
          <Analysis/>
            <RecentActivity/>
        </div>
        </div>
        <div>
          <ChatbotLauncher/>
        </div>

      </div>
    </section>
  );
};

export default Recruiters;

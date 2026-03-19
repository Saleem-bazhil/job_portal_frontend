import React from "react";
import heroBackground from "../assets/hero-background.jpg";
import ChatbotLauncher from "../chatbot/ChatBotLauncher";

const Hero = () => {
  return (
    <section className="relative flex items-center justify-center h-screen overflow-hidden">
      {/* Background image */}
      <img
        src={heroBackground}
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-accent/80 z-10" />

      {/* Content */}
      <div className="relative z-20 text-center px-4 text-white max-w-3xl">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in leading-tight">
          Find Your Dream Job with
          <br />
          <span className="bg-gradient-to-r from-accent to-white bg-clip-text text-transparent">
            AI Intelligence
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto animate-fade-in">
          Connect with top opportunities through smart matching, resume
          analysis, and personalized career guidance.
        </p>

        {/* Search Box */}
        <div className="flex justify-between items-center gap-2 mb-8 bg-background p-2 rounded-xl">
          <input
            type="text"
            placeholder="Search for jobs..."
            className="px-4 py-2 rounded-lg w-140 text-gray-800 border border-border focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button className="px-6 py-3 gradient-primary transition">
            Search Jobs
          </button>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-6 text-center mt-15">
          <div>
            <h4 className="text-3xl font-bold">5k+</h4>
            <p className="opacity-80">Companies</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold">12k+</h4>
            <p className="opacity-80">Active Jobs</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold">20k+</h4>
            <p className="opacity-80">Users</p>
          </div>
        </div>
      </div>
        <div>
      {/* Your website or app content */}
      <ChatbotLauncher />
    </div>
    </section>
  );
};

export default Hero;

import React from "react";

const topCompanies = [
  { name: "TechCorp", jobs: 45, logo: "🏢" },
  { name: "InnovateLabs", jobs: 32, logo: "🔬" },
  { name: "CloudTech", jobs: 28, logo: "☁️" },
  { name: "FinanceHub", jobs: 21, logo: "💰" },
  { name: "HealthTech", jobs: 18, logo: "🏥" },
  { name: "EduPlatform", jobs: 15, logo: "📚" },
];

const TopCompany = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {topCompanies.map((company, index) => (
        <div
          key={index}
          className="bg-white/50 backdrop-blur-md shadow-md rounded-xl p-6 flex flex-col items-center justify-center text-center 
                     hover:border hover:border-primary hover:shadow-lg transform hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          <div className="text-4xl mb-3 transform transition-transform duration-300 group-hover:scale-110">
            {company.logo}
          </div>
          <p className="text-gray-800 text-lg font-semibold mb-1">{company.name}</p>
          <p className="text-gray-600 text-sm">{company.jobs} Open positions</p>
        </div>
      ))}
    </div>
  );
};

export default TopCompany;

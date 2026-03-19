import React from "react";
import { TrendingUp, Users, FileCheck, Clock, Sparkles } from "lucide-react";

const AnalyticsAndActions = () => {
  const analytics = [
    { label: "Applications This Month", value: "456", percent: 76 },
    { label: "Interview Conversion", value: "32%", percent: 32 },
    { label: "Offer Acceptance Rate", value: "87%", percent: 87 },
  ];

  const actions = [
    { icon: Users, label: "Post New Job" },
    { icon: FileCheck, label: "Review Applications" },
    { icon: Clock, label: "Schedule Interviews" },
    { icon: Sparkles, label: "AI Recommendations" },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-6">
      {/* 📊 Hiring Analytics */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="h-5 w-5 text-indigo-600" />
          <h3 className="font-semibold text-lg">Hiring Analytics</h3>
        </div>

        {analytics.map((a, i) => (
          <div key={i} className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span>{a.label}</span>
              <span className="font-semibold">{a.value}</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full">
              <div
                className="h-2 bg-indigo-500 rounded-full"
                style={{ width: `${a.percent}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* ⚙️ Quick Actions */}
      <div>
        <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
        {actions.map((a, i) => (
          <button
            key={i}
            className="w-full flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 mb-2 hover:bg-gray-100 transition"
          >
            <a.icon className="h-4 w-4" /> {a.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AnalyticsAndActions;

import React from "react";

const RecentActivity = () => {
  const activities = [
    { id: 1, message: "New candidate applied for Frontend Developer" },
    { id: 2, message: "Job post ‘Backend Developer’ received 10 new views" },
    { id: 3, message: "Shortlisted 2 candidates for UI/UX Designer role" },
  ];

  return (
    <div className="bg-white shadow-md rounded-xl p-4 mt-6">
      <h3 className="text-lg font-semibold mb-3">Recent Activity</h3>
      <ul className="space-y-2">
        {activities.map((a) => (
          <li key={a.id} className="text-gray-600 text-sm">
            • {a.message}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivity;

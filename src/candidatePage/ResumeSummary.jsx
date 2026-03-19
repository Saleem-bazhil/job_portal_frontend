import React from "react";
import { FileText } from "lucide-react";

const ResumeSummary = () => {
  return (
    <div className="p-6 bg-white rounded-xl border-white/30 shadow-md">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl bg-primary/10">
          <FileText className="h-5 w-5 text-primary" />
        </div>
        <h3 className="text-lg font-bold">Resume Summary</h3>
      </div>

      {/* Profile completeness */}
      <div className="space-y-4">
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium">Profile Completeness</span>
            <span className="text-sm font-bold text-primary">85%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full">
            <div
              className="h-2 bg-primary rounded-full"
              style={{ width: "85%" }}
            ></div>
          </div>
        </div>

        {/* Experience, Education, Location */}
        <div className="pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground mb-2">
            <span className="font-medium text-foreground">Experience:</span> 5 years
          </p>
          <p className="text-sm text-muted-foreground mb-2">
            <span className="font-medium text-foreground">Education:</span> BS Computer Science
          </p>
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Location:</span> San Francisco, CA
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResumeSummary;

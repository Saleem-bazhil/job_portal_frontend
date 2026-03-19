import React from "react";
import { CheckCircle2, TrendingUp } from "lucide-react";

const CareerGrowth = () => {
  return (
    <div className="p-6 bg-white rounded-xl border-white/30 gradient-card mt-6 shadow-md">
      <h3 className="text-lg font-bold mb-4">Career Growth Insights</h3>
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <div className="p-1.5 rounded-lg bg-success/10 mt-0.5">
            <CheckCircle2 className="h-4 w-4 text-success" />
          </div>
          <div>
            <p className="text-sm font-medium">Profile Optimization</p>
            <p className="text-xs text-muted-foreground">
              Your profile is 85% complete
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-1.5 rounded-lg bg-primary/10 mt-0.5">
            <TrendingUp className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium">Market Demand</p>
            <p className="text-xs text-muted-foreground">
              Your skills are in high demand
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerGrowth;

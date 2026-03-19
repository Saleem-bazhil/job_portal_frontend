import React from "react";
import HomeCard from "./HomeCard";
import Skills from "./Skills";
import TopCompany from "./TopCompany";
import {Zap, TrendingUp, Building2} from "lucide-react";

const Features = () => {
  return (
    <section className=" sm:p-6 lg:p-22 bg-background">
      <div className="container mx-auto">
        <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-xl bg-primary/10 ">
          <Zap className="h-6 w-6 text-primary" />
        </div>
       <div>
         <h2 className="text-3xl font-bold">Features jobs</h2>
        <p className="text-muted-foreground">
          AI-matched opportunities just for you
        </p>
       </div>
        </div>
        <div className="">
          <HomeCard />
        </div>
     <section className="py-16 px-4 sm:px-6 lg:px-0 bg-secondary/30 w-full">
  <div className="flex flex-col mx-auto max-w-full">
    {/* Section Header */}
    <div className="flex items-center gap-3 mb-8 px-4 sm:px-6 lg:px-0">
      <div className="p-2 rounded-xl bg-primary/10">
        <TrendingUp className="h-6 w-6 text-primary" />
      </div>
      <div>
        <h2 className="text-3xl font-bold">Trending Skills</h2>
        <p className="text-muted-foreground">
          Most in-demand skills this month
        </p>
      </div>
    </div>

    {/* Skills Badges */}
    <div className="flex flex-wrap gap-3 px-4 sm:px-6 lg:px-0 w-full">
      <Skills />
    </div>
  </div>
</section>

        <section className="py-16 px-4 sm:px-6 lg:px-0">
          <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-xl bg-primary/10">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
           <div>
             <h2 className="text-3xl font-bold">Top Companies</h2>
            <p className="text-muted-foreground">
              Join industry-leading organizations
            </p>
           </div>
          </div>
              <TopCompany />
           
          </div>
        </section>
      </div>
    </section>
  );
};

export default Features;

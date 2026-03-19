import React from 'react'
import { Upload } from 'lucide-react'
import CandidateCard from './CandidateCard'
import JobRecommendation from './JobRecommendation'
import JobCard from './JobCard'
import SkillsAnalysis from './SkillsAnalysis'
import CandidateGrowth from './CareearGrowth'
import ResumeSummary from './ResumeSummary'
import ChatbotLauncher from '../chatbot/ChatBotLauncher'
import {Link} from "react-router-dom";
const Candidate = () => {
  return (
    <div className="min-h-screen p-22 mx-auto bg-background">  
    <div className="container mx-auto">
        <div className="flex justify-between items-center mt-12">
            <div className="flex-row">
                <h1 className='text-4xl font-bold mb-2'>Welcome back, John! 👋</h1>
                <p className='text-muted-foreground'>You have 5 new job matches based on your profile</p>
            </div>
            <div className="div">
                <Link to='/upload-profile' className='gradient-primary flex items-center '>
                     <Upload className="h-4 w-4 mr-2" />
                    Update Resume
                </Link>
            </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            <CandidateCard />
            <CandidateCard />
            <CandidateCard />
            <CandidateCard />
        </div>
        <div className="grid grid-cols-12 gap-7">

            <JobRecommendation/>
     
        <div className="col-span-4 mt-10">
            <ResumeSummary />
            <SkillsAnalysis />
            <CandidateGrowth />
        
        </div>
        </div>
    </div>
    <div>
        <ChatbotLauncher/>
    </div>
     </div>
  )
}

export default Candidate
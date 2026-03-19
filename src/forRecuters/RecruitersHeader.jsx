import React from "react";
import { Upload } from "lucide-react";
import {Link} from "react-router-dom";

const RecruitersHeader = () => (
     <div className="flex justify-between items-center mt-12">
            <div className="flex-row">
                <h1 className='text-4xl font-bold mb-2'>Recruiter Dashboard 💼</h1>
                <p className='text-muted-foreground'>Manage candidates and track your hiring pipeline</p>
            </div>
            <div className="div">
                <Link to='/job-upload' className='gradient-primary flex items-center '>
                     <Upload className="h-4 w-4 mr-2" />
                    Upload Job Description
                </Link>
            </div>
        </div>
);

export default RecruitersHeader;

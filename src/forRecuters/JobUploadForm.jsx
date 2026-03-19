import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Briefcase, Building2, MapPin, Clock, DollarSign, Wrench, Calendar, Layers } from "lucide-react";
import api from "../api"; // ✅ Your axios instance
import { useNavigate } from "react-router-dom";

// ✅ Validation Schema
const JobSchema = Yup.object({
  role: Yup.string().required("Role is required"),
  company: Yup.string().required("Company name is required"),
  location: Yup.string().required("Location is required"),
  work_time: Yup.string().required("Work time is required"),
  salary: Yup.string().required("Salary is required"),
  skills: Yup.string().required("Skills are required"),
  date: Yup.date().required("Date is required"),
  match_score: Yup.number()
    .min(0, "Must be at least 0")
    .max(100, "Must be below 100")
    .required("Match score is required"),
  category: Yup.string().required("Category is required"),
});

const JobUploadForm = () => {
    const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      role: "",
      company: "",
      location: "",
      work_time: "",
      salary: "",
      skills: "",
      date: "",
      match_score: "",
      category: "",
    },
    validationSchema: JobSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const response = await api.post("/jobs/job-detail/", values);
        console.log("Job Uploaded Successfully:", response.data);
        alert("Job posted successfully!");
        resetForm();
        navigate('/recruiters');
      } catch (error) {
        console.error(" Upload Failed:", error);
        alert("Job upload failed! Please try again.");
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center gradient-back p-24">
      <div className="w-full max-w-2xl glass-effect rounded-2xl shadow-[var(--shadow-glow)] p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gradient mb-2">
            Post a New Job
          </h1>
          <p className="text-[var(--color-muted-foreground)]">
            Fill in the job details below to create a new job listing.
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-5">
          {/* Role */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Role
            </label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                type="text"
                name="role"
                placeholder="Frontend Developer"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.role}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.role && formik.errors.role && (
              <p className="text-[var(--color-destructive)] text-sm">{formik.errors.role}</p>
            )}
          </div>

          {/* Company */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Company
            </label>
            <div className="relative">
              <Building2 className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                type="text"
                name="company"
                placeholder="Tech Mahi"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.company}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.company && formik.errors.company && (
              <p className="text-[var(--color-destructive)] text-sm">{formik.errors.company}</p>
            )}
          </div>

          {/* Location */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Location
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                type="text"
                name="location"
                placeholder="Chennai"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.location}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.location && formik.errors.location && (
              <p className="text-[var(--color-destructive)] text-sm">{formik.errors.location}</p>
            )}
          </div>

          {/* Work Time */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Work Time
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                type="text"
                name="work_time"
                placeholder="Full time"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.work_time}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.work_time && formik.errors.work_time && (
              <p className="text-[var(--color-destructive)] text-sm">{formik.errors.work_time}</p>
            )}
          </div>

          {/* Salary */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Salary
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                type="text"
                name="salary"
                placeholder="$120k-$150k"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.salary}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.salary && formik.errors.salary && (
              <p className="text-[var(--color-destructive)] text-sm">{formik.errors.salary}</p>
            )}
          </div>

          {/* Skills */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Skills
            </label>
            <div className="relative">
              <Wrench className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                type="text"
                name="skills"
                placeholder="React, Python"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.skills}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.skills && formik.errors.skills && (
              <p className="text-[var(--color-destructive)] text-sm">{formik.errors.skills}</p>
            )}
          </div>

          {/* Date */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                type="date"
                name="date"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.date}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.date && formik.errors.date && (
              <p className="text-[var(--color-destructive)] text-sm">{formik.errors.date}</p>
            )}
          </div>

          {/* Match Score */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Match Score
            </label>
            <div className="relative">
              <Layers className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                type="number"
                name="match_score"
                placeholder="98"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.match_score}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.match_score && formik.errors.match_score && (
              <p className="text-[var(--color-destructive)] text-sm">{formik.errors.match_score}</p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Category
            </label>
            <div className="relative">
              <Layers className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                type="text"
                name="category"
                placeholder="all / remote / hybrid"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.category}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.category && formik.errors.category && (
              <p className="text-[var(--color-destructive)] text-sm">{formik.errors.category}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full gradient-color-btn font-semibold py-2 rounded-md hover:opacity-90 transition"
          >
            Post Job
          </button>
        </form>
      </div>
    </div>
  );
};

export default JobUploadForm;

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import api from "../api";
import { User, Briefcase, MapPin, Brain, Percent, Image, Layers } from "lucide-react";
import { useNavigate } from "react-router-dom";

// ✅ Validation Schema
const UploadSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  role: Yup.string().required("Role is required"),
  location: Yup.string().required("Location is required"),
  experience_level: Yup.number()
    .min(0, "Experience must be non-negative")
    .required("Experience is required"),
  skills: Yup.string().required("Skills are required"),
  match_score: Yup.number()
    .min(0)
    .max(100)
    .required("Match Score is required"),
  avatar: Yup.string().required("Avatar is required"),
});

const UploadForm = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      role: "",
      location: "",
      experience_level: "",
      skills: "",
      match_score: "",
      avatar: "",
    },
    validationSchema: UploadSchema,
    onSubmit: async (values, { resetForm }) => {
      setLoading(true);
      setServerMessage("");

      try {
        const response = await api.post("/candidates/candidates-detail/", values);
        alert('Upload Successfully')
        resetForm();
        navigate('/candidate');
      } catch (error) {
        alert('invalid details');
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center gradient-back p-26">
      <div className="w-full max-w-md glass-effect rounded-2xl shadow-[var(--shadow-glow)] p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gradient mb-2">
            Upload User Profile
          </h1>
          <p className="text-[var(--color-muted-foreground)]">
            Add new user details below
          </p>
        </div>

        {/* Form */}
        <form onSubmit={formik.handleSubmit} className="space-y-5">
          {/* Name */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                name="name"
                type="text"
                placeholder="Enter name"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.name && formik.errors.name && (
              <p className="text-[var(--color-destructive)] text-sm">
                {formik.errors.name}
              </p>
            )}
          </div>

          {/* Role */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Role
            </label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                name="role"
                type="text"
                placeholder="Enter role"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.role}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.role && formik.errors.role && (
              <p className="text-[var(--color-destructive)] text-sm">
                {formik.errors.role}
              </p>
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
                name="location"
                type="text"
                placeholder="Enter location"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.location}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.location && formik.errors.location && (
              <p className="text-[var(--color-destructive)] text-sm">
                {formik.errors.location}
              </p>
            )}
          </div>

          {/* Experience Level */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Experience Level
            </label>
            <div className="relative">
              <Layers className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                name="experience_level"
                type="number"
                placeholder="Years of experience"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.experience_level}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.experience_level &&
              formik.errors.experience_level && (
                <p className="text-[var(--color-destructive)] text-sm">
                  {formik.errors.experience_level}
                </p>
              )}
          </div>

          {/* Skills */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Skills
            </label>
            <div className="relative">
              <Brain className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                name="skills"
                type="text"
                placeholder="React, Python, etc."
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.skills}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.skills && formik.errors.skills && (
              <p className="text-[var(--color-destructive)] text-sm">
                {formik.errors.skills}
              </p>
            )}
          </div>

          {/* Match Score */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Match Score
            </label>
            <div className="relative">
              <Percent className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                name="match_score"
                type="number"
                placeholder="0 - 100"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.match_score}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.match_score && formik.errors.match_score && (
              <p className="text-[var(--color-destructive)] text-sm">
                {formik.errors.match_score}
              </p>
            )}
          </div>

          {/* Avatar */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-foreground)]">
              Avatar
            </label>
            <div className="relative">
              <Image className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                name="avatar"
                type="text"
                placeholder="e.g., sa"
                className="w-full pl-10 pr-3 py-2 border border-[var(--color-border)] rounded-md 
                           focus:ring-2 focus:ring-[var(--color-ring)] bg-[var(--color-card)] text-[var(--color-foreground)]"
                value={formik.values.avatar}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.avatar && formik.errors.avatar && (
              <p className="text-[var(--color-destructive)] text-sm">
                {formik.errors.avatar}
              </p>
            )}
          </div>

          {/* Server Message */}
          {serverMessage && (
            <p className="text-center text-sm mt-2">
              {serverMessage.includes("✅") ? (
                <span className="text-green-500">{serverMessage}</span>
              ) : (
                <span className="text-red-500">{serverMessage}</span>
              )}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full gradient-color-btn font-semibold py-2 rounded-md hover:opacity-90 transition"
          >
            {loading ? "Uploading..." : "Upload User"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadForm;

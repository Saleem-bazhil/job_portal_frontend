import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import api from "../api";

const SignupSchema = Yup.object({
  name: Yup.string().required("Full Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const Signup = () => {
  const navigae = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },
    validationSchema: SignupSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const response = await api.post("/authentication/signup/", {
          full_name: values.name,
          email: values.email,
          password: values.password,
        });

        console.log("Signup Successful:", response.data);
        alert("Signup successful!");
        navigae("/login");
        resetForm();
      } catch (error) {
        console.error("Signup Failed:", error);
        alert("Signup failed! Please try again.");
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center gradient-back p-4">
      <div className="w-full max-w-md glass-effect rounded-2xl shadow-[var(--shadow-glow)] p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gradient mb-2">
            Create Account
          </h1>
          <p className="text-[var(--color-muted-foreground)]">
            Join us and start your journey today
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="space-y-1">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-foreground mb-2 ms-1"
            >
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                className="w-full pl-10 pr-3 py-2 border border-border rounded-md focus:outline-none
                           focus:ring-2 focus:ring-ring bg-[var(--color-card)] text-foreground"
                value={formik.values.name}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.name && formik.errors.name && (
              <p className="text-[var(--color-destructive)] text-sm mt-2 ms-1">
                {formik.errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-foreground ms-1 mb-2"
            >
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                className="w-full pl-10 pr-3 py-2 border border-border rounded-md focus:outline-none
                           focus:ring-2 focus:ring-ring bg-[var(--color-card)] text-foreground"
                value={formik.values.email}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.email && formik.errors.email && (
              <p className="text-[var(--color-destructive)] text-sm mt-2 ms-1">
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* Password with Toggle */}
          <div className="space-y-1">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-foreground ms-1 mb-2"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-[var(--color-muted-foreground)]" />
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Your Password"
                className="w-full pl-10 pr-10 py-2 border border-border rounded-md focus:outline-none
                           focus:ring-2 focus:ring-ring bg-[var(--color-card)] text-foreground"
                value={formik.values.password}
                onChange={formik.handleChange}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {formik.touched.password && formik.errors.password && (
              <p className="text-[var(--color-destructive)] text-sm ms-1 mt-2">
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full gradient-color-btn font-semibold py-2 rounded-md hover:opacity-90 transition"
          >
            Create Account
          </button>

          {/* Login Link */}
          <p className="text-center text-sm text-[var(--color-muted-foreground)] mt-6">
            Already have an account?{" "}
            <Link
              to="/"
              className="text-[var(--color-primary)] hover:text-[var(--color-primary-glow)] font-medium"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;

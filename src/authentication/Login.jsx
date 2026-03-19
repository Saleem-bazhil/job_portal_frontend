import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import api from "../api";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

const LoginSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: LoginSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setServerError("");

      try {
        const response = await api.post("/authentication/login/", values);

        localStorage.setItem("user", JSON.stringify(response.data));
        localStorage.setItem("isLoggedIn", "true");
        window.dispatchEvent(new Event("userChanged"));

        alert("Login Successful!");
        navigate("/home");
      } catch (error) {
        console.error("Login error:", error);

        if (error.response && error.response.data.error) {
          setServerError(error.response.data.error);
        } else {
          setServerError("Something went wrong. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center gradient-back p-4">
      <div className="w-full max-w-md glass-effect rounded-2xl shadow-[var(--shadow-glow)] p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gradient mb-2">
            Welcome Back
          </h1>
          <p className="text-[var(--color-muted-foreground)]">
            Sign in to your account to continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={formik.handleSubmit} className="space-y-5">
          {/* Email */}
          <div className="space-y-1">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-foreground mb-2 ms-1"
            >
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                className="w-full pl-10 pr-3 py-2 border border-border rounded-md focus:outline-none
                           focus:ring-2 focus:ring-ring bg-[var(--color-card)] text-foreground"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.email && formik.errors.email && (
              <p className="text-[var(--color-destructive)] text-sm mt-2 ms-1">
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-foreground mb-2 ms-1"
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
                className="w-full pl-10 pr-10 py-2 border border-border rounded-md 
                           focus:ring-2 focus:ring-ring bg-[var(--color-card)] text-foreground"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {formik.touched.password && formik.errors.password && (
              <p className="text-[var(--color-destructive)] text-sm mt-2 ms-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* Server Error */}
          {serverError && (
            <p className="text-[var(--color-destructive)] text-sm text-center">
              {serverError}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full gradient-color-btn font-semibold py-2 rounded-md hover:opacity-90 transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Signup Link */}
          <p className="text-center text-sm text-[var(--color-muted-foreground)] mt-6">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-[var(--color-primary)] hover:text-[var(--color-primary-glow)] font-medium"
            >
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;

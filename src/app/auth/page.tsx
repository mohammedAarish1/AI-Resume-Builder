"use client";
import { useState } from "react";
import {
  Eye,
  EyeOff,
  Mail,
  Phone,
  Lock,
  User,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const Auth = () => {
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState("email");
  const [showOTP, setShowOTP] = useState(false);
  const { signup, verifyOTP, login, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    otp: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (mode === "signup") {
      if (!formData.name.trim()) newErrors.name = "Name is required";
      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Invalid email format";
      }
      if (!formData.phone.trim()) {
        newErrors.phone = "Phone number is required";
      } else if (!/^[0-9]{10}$/.test(formData.phone)) {
        newErrors.phone = "Invalid phone number";
      }
    } else {
      if (loginMethod === "email") {
        if (!formData.email.trim()) newErrors.email = "Email is required";
      } else {
        if (!formData.phone.trim())
          newErrors.phone = "Phone number is required";
      }
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (mode === "signup" && formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);

    setLoading(false);
    if (mode === "signup") {
      console.log("formdata", formData);
      const result = await signup(formData);
      // const response=await axios.post("/api/auth/signup",formData)
      console.log('sign up result', result)
      if (result.success) {
        setShowOTP(true);
      } else {
        toast.error(result.error)
        // setErrors({ general: result.error });
      }
    } else {
      console.log("login part", formData);
      let identifier;
      if (loginMethod === "email") {
        identifier = formData.email;
      } else {
        identifier = formData.phone;
      }

      const payload = { identifier, password: formData.password };
      const result = await login(payload);

      console.log("login result", result);
      if (result.success) {
        setLoading(false);
        console.log("Login successfully");
        router.push("/templates");
      } else if (!result.success) {
        toast.error(result.error);
      }
    }
  };

  const handleOTPVerify = async () => {
    if (!formData.otp.trim() || formData.otp.length !== 6) {
      setErrors({ otp: "Please enter valid 6-digit OTP" });
      return;
    }

    setLoading(true);
    // const payload = { email: formData.email, otp: formData.otp };
    const result = await verifyOTP(formData.email, formData.otp);
    // const response = await axios.post("/api/auth/verify-otp", payload);
    // console.log("res user", response.data,formData.otp);
    if (result.success) {
      setLoading(false);
      console.log("Email verified successfully");
      router.push("/templates");
    }
  };

  const handleKeyPress = (e, action) => {
    if (e.key === "Enter") {
      action();
    }
  };

  if (showOTP) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Verify Your Email
            </h2>
            <p className="text-gray-600">
              We've sent a 6-digit code to
              <br />
              <strong>{formData.email}</strong>
            </p>
          </div>

          <div>
            <div className="mb-6">
              <input
                type="text"
                name="otp"
                maxLength="6"
                placeholder="Enter 6-digit OTP"
                value={formData.otp}
                onChange={handleInputChange}
                onKeyPress={(e) => handleKeyPress(e, handleOTPVerify)}
                className="w-full px-4 py-3 text-center text-2xl tracking-widest border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
              {errors.otp && (
                <p className="text-red-500 text-sm mt-2">{errors.otp}</p>
              )}
            </div>

            <button
              onClick={handleOTPVerify}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? "Verifying..." : "Verify Email"}
              <CheckCircle className="w-5 h-5" />
            </button>

            <button
              onClick={() => console.log("Resend OTP")}
              className="w-full text-blue-600 py-3 mt-4 font-medium hover:text-blue-700"
            >
              Resend OTP
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-6xl flex flex-col md:flex-row">
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 md:p-12 md:w-2/5 flex flex-col justify-center text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            AI Resume Builder
          </h1>
          <p className="text-blue-100 mb-8">
            Create professional resumes in minutes with AI-powered assistance
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">AI-Powered Content</h3>
                <p className="text-sm text-blue-100">
                  Generate compelling resume content with AI
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Professional Templates</h3>
                <p className="text-sm text-blue-100">
                  Choose from dozens of ATS-friendly designs
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">100% Free</h3>
                <p className="text-sm text-blue-100">
                  No hidden charges, completely free forever
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12 md:w-3/5">
          <div className="mb-8">
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setMode("login")}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  mode === "login"
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setMode("signup")}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  mode === "signup"
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Sign Up
              </button>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {mode === "login" ? "Welcome Back!" : "Create Account"}
            </h2>
            <p className="text-gray-600">
              {mode === "login"
                ? "Login to access your resumes"
                : "Sign up to start building your resume"}
            </p>
          </div>

          <div className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    onKeyPress={(e) => handleKeyPress(e, handleSubmit)}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                      errors.name
                        ? "border-red-500"
                        : "border-gray-200 focus:border-blue-500"
                    }`}
                    placeholder="John Doe"
                  />
                </div>
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>
            )}

            {mode === "login" && (
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setLoginMethod("email")}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                    loginMethod === "email"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  Email
                </button>
                <button
                  onClick={() => setLoginMethod("phone")}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                    loginMethod === "phone"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  Phone
                </button>
              </div>
            )}

            {(mode === "signup" || loginMethod === "email") && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onKeyPress={(e) => handleKeyPress(e, handleSubmit)}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                      errors.email
                        ? "border-red-500"
                        : "border-gray-200 focus:border-blue-500"
                    }`}
                    placeholder="john@example.com"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>
            )}

            {(mode === "signup" || loginMethod === "phone") && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    onKeyPress={(e) => handleKeyPress(e, handleSubmit)}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                      errors.phone
                        ? "border-red-500"
                        : "border-gray-200 focus:border-blue-500"
                    }`}
                    placeholder="9876543210"
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onKeyPress={(e) => handleKeyPress(e, handleSubmit)}
                  className={`w-full pl-10 pr-12 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                    errors.password
                      ? "border-red-500"
                      : "border-gray-200 focus:border-blue-500"
                  }`}
                  placeholder="••••••••"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {mode === "login" && (
              <div className="flex justify-end">
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-6"
            >
              {loading
                ? "Please wait..."
                : mode === "login"
                  ? "Login"
                  : "Create Account"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;

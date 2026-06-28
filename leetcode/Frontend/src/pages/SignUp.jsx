import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { registerUser, googleAuthUser } from "../authSlice";
import { useEffect, useRef } from "react";
import { playWelcomeChime } from "../utils/welcomeSound";
import { GoogleLogin } from "@react-oauth/google";

const signupSchema = z.object({
  firstName: z.string().min(3, "Minimum character should be 3"),
  emailId: z.string().email("Invalid Email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[^a-zA-Z0-9]/,
      "Password must contain at least one special character",
    ),
});

function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector(
    (state) => state.auth,
  );
  const hasPlayedWelcome = useRef(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signupSchema) });

  useEffect(() => {
    if (isAuthenticated && !hasPlayedWelcome.current) {
      hasPlayedWelcome.current = true;
      playWelcomeChime();
      setTimeout(() => navigate("/"), 1500);
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    console.log("Sending registration data:", data);
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      ctx.resume();
    } catch (e) {}
    dispatch(registerUser(data));
  };

  const handleGoogleSuccess = (credentialResponse) => {
    console.log("Google signup successful");
    dispatch(googleAuthUser(credentialResponse.credential));
  };

  const handleGoogleError = () => {
    console.log("Google signup failed");
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-6 sm:px-10 lg:px-14 relative overflow-hidden bg-[#0f0c15]">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
        <div className="particle particle-4"></div>
        <div className="particle particle-5"></div>
        <div className="particle particle-6"></div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-10 xl:gap-14 items-center relative z-10">
        {/* LEFT SIDE - Animated Illustration */}
        <div className="hidden lg:flex flex-col items-start animate-fade-in">
          <div className="flex flex-col gap-8 w-full max-w-[560px]">
            <div className="space-y-4">
              <h2 className="text-5xl font-extrabold leading-tight tracking-tight text-white">
                Join the
                <span
                  className="block mt-2"
                  style={{
                    background: "linear-gradient(to right, #ec4899, #8b5cf6)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Coding Revolution
                </span>
              </h2>
              <p className="text-lg leading-relaxed text-gray-300">
                Master algorithms, ace interviews, and land your dream job!
              </p>
            </div>

            {/* Code Editor Mockup */}
            <div
              className="rounded-2xl animate-slide-in shadow-2xl border border-white/10"
              style={{ background: "rgba(22, 18, 36, 0.9)" }}
            >
              {/* Dots + Filename row */}
              <div style={{ padding: "20px 24px 0 24px" }}>
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className="rounded-full"
                    style={{
                      width: "12px",
                      height: "12px",
                      background: "#ef4444",
                    }}
                  ></div>
                  <div
                    className="rounded-full"
                    style={{
                      width: "12px",
                      height: "12px",
                      background: "#eab308",
                    }}
                  ></div>
                  <div
                    className="rounded-full"
                    style={{
                      width: "12px",
                      height: "12px",
                      background: "#22c55e",
                    }}
                  ></div>
                  <span
                    className="text-gray-500 font-medium"
                    style={{ fontSize: "13px", marginLeft: "8px" }}
                  >
                    problem_solving.js
                  </span>
                </div>
              </div>

              {/* Code Content */}
              <div style={{ padding: "0 24px 20px 24px" }}>
                <div
                  className="font-mono leading-relaxed"
                  style={{ fontSize: "14px" }}
                >
                  <div className="typing-animation">
                    <span style={{ color: "#60a5fa" }}>function</span>
                    <span style={{ color: "#e2e8f0" }}> twoSum</span>
                    <span style={{ color: "#facc15" }}>(nums, target)</span>
                    <span style={{ color: "#e2e8f0" }}> {"{"}</span>
                  </div>
                  <div
                    className="typing-animation"
                    style={{ animationDelay: "0.5s", paddingLeft: "24px" }}
                  >
                    <span style={{ color: "#60a5fa" }}>const</span>
                    <span style={{ color: "#e2e8f0" }}> map = </span>
                    <span style={{ color: "#60a5fa" }}>new</span>
                    <span style={{ color: "#c084fc" }}> Map()</span>
                    <span style={{ color: "#e2e8f0" }}>;</span>
                  </div>
                  <div
                    className="typing-animation"
                    style={{ animationDelay: "1s", paddingLeft: "24px" }}
                  >
                    <span style={{ color: "#60a5fa" }}>for</span>
                    <span style={{ color: "#e2e8f0" }}> (</span>
                    <span style={{ color: "#60a5fa" }}>let</span>
                    <span style={{ color: "#e2e8f0" }}> i = </span>
                    <span style={{ color: "#facc15" }}>0</span>
                    <span style={{ color: "#e2e8f0" }}>
                      ; i {"<"} nums.length; i++) {"{"}
                    </span>
                  </div>
                  <div
                    className="typing-animation"
                    style={{ animationDelay: "1.5s", paddingLeft: "48px" }}
                  >
                    <span style={{ color: "#60a5fa" }}>const</span>
                    <span style={{ color: "#e2e8f0" }}>
                      {" "}
                      complement = target - nums[i];
                    </span>
                  </div>
                  <div
                    className="typing-animation"
                    style={{ animationDelay: "2s", paddingLeft: "48px" }}
                  >
                    <span style={{ color: "#60a5fa" }}>if</span>
                    <span style={{ color: "#e2e8f0" }}> (map.</span>
                    <span style={{ color: "#facc15" }}>has</span>
                    <span style={{ color: "#e2e8f0" }}>(complement)) </span>
                    <span style={{ color: "#60a5fa" }}>return</span>
                    <span style={{ color: "#e2e8f0" }}> [map.</span>
                    <span style={{ color: "#facc15" }}>get</span>
                    <span style={{ color: "#e2e8f0" }}>
                      (complement), i];
                    </span>
                  </div>
                  <div
                    className="typing-animation"
                    style={{
                      animationDelay: "2.5s",
                      color: "#e2e8f0",
                      paddingLeft: "24px",
                    }}
                  >
                    {"}"}
                  </div>
                  <div
                    className="typing-animation"
                    style={{ animationDelay: "3s", color: "#e2e8f0" }}
                  >
                    {"}"}
                  </div>
                </div>

                {/* Accepted Result */}
                <div
                  className="flex items-center gap-4 mt-6"
                  style={{ animationDelay: "3.5s" }}
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center relative shrink-0">
                    <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping opacity-75"></div>
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center z-10"
                      style={{
                        background: "rgba(22, 163, 74, 0.15)",
                        border: "1px solid rgba(34, 197, 94, 0.3)",
                      }}
                    >
                      <svg
                        className="w-5 h-5 text-[#4ade80]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <div
                      className="font-bold text-[#4ade80]"
                      style={{ fontSize: "16px" }}
                    >
                      Accepted!
                    </div>
                    <div className="text-xs text-gray-500" style={{ marginTop: "2px" }}>
                      Runtime: 52ms | Memory: 42.1MB
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievement Badges */}
            <div className="grid grid-cols-3 gap-5 w-full">
              <div className="bg-[#1a1625]/40 backdrop-blur-md border border-white/5 rounded-2xl pt-6 pl-6 pb-6 pr-6 text-center transition-all hover:-translate-y-1 hover:bg-[#1a1625]/60 group flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-pink-500/20 to-purple-500/20 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-6 h-6 text-pink-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-white mb-1">500+</div>
                <div className="text-xs text-gray-400 font-medium tracking-wide uppercase">
                  Problems
                </div>
              </div>
              <div className="bg-[#1a1625]/40 backdrop-blur-md border border-white/5 rounded-2xl pt-6 pl-6 pb-6 pr-6 text-center transition-all hover:-translate-y-1 hover:bg-[#1a1625]/60 group flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-cyan-500/20 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-6 h-6 text-cyan-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-white mb-1">50K+</div>
                <div className="text-xs text-gray-400 font-medium tracking-wide uppercase">
                  Developers
                </div>
              </div>
              <div className="bg-[#1a1625]/40 backdrop-blur-md border border-white/5 rounded-2xl pt-6 pl-6 pb-6 pr-6 text-center transition-all hover:-translate-y-1 hover:bg-[#1a1625]/60 group relative overflow-visible flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-green-500/20 to-emerald-500/20 group-hover:scale-110 transition-transform relative z-10">
                  <svg
                    className="w-6 h-6 text-emerald-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div className="absolute inset-0 bg-green-500/5 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="text-2xl font-bold text-white mb-1 relative z-10">
                  95%
                </div>
                <div className="text-xs text-gray-400 font-medium tracking-wide uppercase relative z-10">
                  Success Rate
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - SIGNUP FORM */}
        <div
          className="animate-fade-in flex items-center justify-center w-full"
          style={{ animationDelay: "0.2s" }}
        >
          <div
            className="backdrop-blur-2xl border border-white/10 rounded-2xl w-full max-w-[480px] shadow-2xl relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(20,18,35,0.95) 0%, rgba(30,22,45,0.9) 100%)",
              boxShadow:
                "0 30px 60px -15px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.05)",
              padding: "32px 40px 40px",
            }}
          >
            {/* Soft Glow Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[120px] h-[120px] bg-purple-600/20 rounded-full blur-[60px] pointer-events-none mix-blend-screen"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[120px] h-[120px] bg-pink-600/20 rounded-full blur-[60px] pointer-events-none mix-blend-screen"></div>

            {/* Header with Icon */}
            <div className="mb-7">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(236,72,153,0.3)] relative group cursor-pointer transition-transform hover:scale-105"
                style={{
                  background:
                    "linear-gradient(135deg, #f472b6 0%, #db2777 100%)",
                  marginBottom: "16px",
                }}
              >
                <div className="absolute inset-0 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg
                  className="w-7 h-7 text-white drop-shadow-md"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                  />
                </svg>
              </div>
              <div className="text-center">
                <h1
                  className="text-[36px] font-extrabold tracking-tight leading-tight"
                  style={{
                    marginBottom: "8px",
                    background: "linear-gradient(to right, #f472b6, #c084fc)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Create Account
                </h1>
                <p className="text-base text-gray-400 font-normal">
                  Start your coding journey today!
                </p>
              </div>
              {error && (
                <div className="p-3.5 rounded-xl w-full bg-red-500/10 border border-red-500/20 flex items-center gap-3 animate-shake mt-5">
                  <svg
                    className="w-5 h-5 text-red-400 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p className="text-sm text-red-300 font-medium text-left">
                    {error}
                  </p>
                </div>
              )}
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-7">
              {/* Name Field */}
              <div>
                <label
                  className="text-sm font-semibold text-gray-300 pl-0.5 flex items-center gap-2"
                  style={{ marginBottom: "14px" }}
                >
                  <svg
                    className="w-4 h-4 text-pink-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  First Name
                </label>
                <input
                  {...register("firstName")}
                  type="text"
                  placeholder="Abhijeet"
                  className={`w-full border ${errors.firstName ? "border-red-500/50" : "border-white/[0.08]"} rounded-xl px-6 text-[15px] text-gray-200 placeholder-gray-500/60 outline-none focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/10 transition-all duration-300 hover:border-white/15`}
                  style={{
                    background: "rgba(16, 14, 26, 0.7)",
                    height: "50px",
                    paddingLeft: "20px",
                    paddingRight: "16px",
                  }}
                />
                {errors.firstName && (
                  <span className="text-red-400 text-xs pl-1 font-medium mt-1.5 block">
                    {errors.firstName.message}
                  </span>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label
                  className="text-sm font-semibold text-gray-300 pl-0.5 flex items-center gap-2"
                  style={{ marginBottom: "14px" }}
                >
                  <svg
                    className="w-4 h-4 text-pink-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  Email Address
                </label>
                <input
                  {...register("emailId")}
                  type="email"
                  placeholder="abhi@example.com"
                  className={`w-full border ${errors.emailId ? "border-red-500/50" : "border-white/[0.08]"} rounded-xl px-6 text-[15px] text-gray-200 placeholder-gray-500/60 outline-none focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/10 transition-all duration-300 hover:border-white/15`}
                  style={{
                    background: "rgba(16, 14, 26, 0.7)",
                    height: "50px",
                    paddingLeft: "20px",
                    paddingRight: "16px",
                  }}
                />
                {errors.emailId && (
                  <span className="text-red-400 text-xs pl-1 font-medium mt-1.5 block">
                    {errors.emailId.message}
                  </span>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label
                  className="text-sm font-semibold text-gray-300 pl-0.5 flex items-center gap-2"
                  style={{ marginBottom: "14px" }}
                >
                  <svg
                    className="w-4 h-4 text-pink-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  Password
                </label>
                <input
                  {...register("password")}
                  type="password"
                  placeholder="••••••••"
                  className={`w-full border ${errors.password ? "border-red-500/50" : "border-white/[0.08]"} rounded-xl px-6 text-[15px] text-gray-200 placeholder-gray-500/60 outline-none focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/10 transition-all duration-300 hover:border-white/15`}
                  style={{
                    background: "rgba(16, 14, 26, 0.7)",
                    height: "50px",
                    paddingLeft: "20px",
                    paddingRight: "16px",
                  }}
                />
                {errors.password && (
                  <span className="text-red-400 text-xs pl-1 font-medium mt-1.5 block">
                    {errors.password.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full text-lg font-bold text-white rounded-2xl shadow-lg shadow-pink-500/20 relative overflow-hidden group transition-all duration-300 hover:shadow-pink-500/40 hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  background:
                    "linear-gradient(90deg, #ec4899 0%, #db2777 100%)",
                  height: "52px",
                  marginTop: "8px",
                }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Create My Account
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-7">
              <div className="flex-1 h-px bg-gradient-to-r from-white/0 to-white/10"></div>
              <span className="text-xs text-gray-500 font-medium">OR</span>
              <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-white/0"></div>
            </div>

            {/* Google Login Button */}
            <div className="w-full flex justify-center">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                theme="dark"
              />
            </div>

            {/* Footer Message */}
            <div className="text-center mt-6">
              <p className="text-sm text-gray-400">
                Already have an account?{" "}
                <a
                  href="/login"
                  className="text-pink-400 font-bold hover:text-pink-300 hover:underline transition-colors"
                >
                  Sign In
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style>{`
        .particle { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(1px); }
        .particle-1 { width: 6px; height: 6px; background: #ec4899; top: 15%; left: 10%; animation: float 8s ease-in-out infinite; box-shadow: 0 0 20px #ec4899; }
        .particle-2 { width: 8px; height: 8px; background: #8b5cf6; top: 70%; right: 15%; animation: float 10s ease-in-out infinite reverse; box-shadow: 0 0 25px #8b5cf6; }
        .particle-3 { width: 5px; height: 5px; background: #06b6d4; bottom: 25%; left: 25%; animation: float 9s ease-in-out infinite; box-shadow: 0 0 15px #06b6d4; }
        .particle-4 { width: 7px; height: 7px; background: #10b981; top: 40%; right: 30%; animation: float 11s ease-in-out infinite; box-shadow: 0 0 20px #10b981; }
        .particle-5 { width: 4px; height: 4px; background: #f59e0b; bottom: 35%; right: 12%; animation: float 7s ease-in-out infinite reverse; box-shadow: 0 0 18px #f59e0b; }
        .particle-6 { width: 6px; height: 6px; background: #f43f5e; top: 50%; left: 5%; animation: float 9.5s ease-in-out infinite; box-shadow: 0 0 22px #f43f5e; }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); opacity: 0.6; }
          33% { transform: translateY(-30px) translateX(15px) scale(1.2); opacity: 1; }
          66% { transform: translateY(-15px) translateX(-10px) scale(0.9); opacity: 0.7; }
        }
        
        .typing-animation { opacity: 0; animation: typeIn 0.5s ease-out forwards; }
        @keyframes typeIn { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: translateX(0); } }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
          20%, 40%, 60%, 80% { transform: translateX(4px); }
        }
        .animate-shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; }
      `}</style>
    </div>
  );
}

export default Signup;

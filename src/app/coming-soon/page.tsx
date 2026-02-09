'use client'
import { Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

// --- Configuration & Constants ---
const PRIMARY_GRADIENT_CLASS = "bg-gradient-to-br from-indigo-700 to-sky-500";

// --- Floating Animation Components ---
const FloatingOrb = ({ 
  delay = 0, 
  duration = 4,
  className = ""
}: { 
  delay?: number; 
  duration?: number;
  className?: string;
}) => (
  <div
    className={`absolute rounded-full blur-3xl ${className}`}
    style={{
      animation: `float ${duration}s ease-in-out ${delay}s infinite`,
    }}
  />
);

// --- Main Coming Soon Component ---
export default function ComingSoon({ 
  showBackButton = true 
}: { 
  showBackButton?: boolean;
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden flex items-center justify-center">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large Gradient Orbs */}
        <FloatingOrb 
          delay={0} 
          duration={6} 
          className="top-0 -left-20 w-[500px] h-[500px] bg-indigo-400/20"
        />
        <FloatingOrb 
          delay={2} 
          duration={8} 
          className="bottom-0 -right-20 w-[600px] h-[600px] bg-sky-400/20"
        />
        <FloatingOrb 
          delay={4} 
          duration={7} 
          className="top-1/3 left-1/2 w-[400px] h-[400px] bg-purple-400/15"
        />
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

    

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"
          }`}
        >
          
          {/* Sparkle Icon */}
          <div className="inline-flex items-center justify-center mb-8 animate-bounce">
            <div className={`w-16 h-16 md:w-20 md:h-20 ${PRIMARY_GRADIENT_CLASS} rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-500/50 rotate-12 hover:rotate-0 transition-transform duration-500`}>
              <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
          </div>

          {/* Main Text with Stunning Gradient */}
          <h1 className="text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] xl:text-[14rem] font-black leading-none mb-6 tracking-tighter">
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-sky-500 animate-gradient">
              COMING
            </span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 animate-gradient-reverse">
              SOON
            </span>
          </h1>

          {/* Subtitle with shimmer effect */}
          {/* <div className="relative inline-block">
            <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-600 tracking-wide">
              We're building something{" "}
              <span className="relative inline-block">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-sky-500">
                  amazing
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50 animate-shimmer" />
              </span>
            </p>
          </div> */}
      {/* Back Button */}

            <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md rounded-full text-gray-700 hover:text-indigo-600 transition-all hover:bg-white shadow-lg hover:shadow-xl group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Home</span>
          </Link>
        </div>

          {/* Decorative Line */}
          <div className="mt-12 flex items-center justify-center gap-4">
            <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-indigo-300" />
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <div className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-sky-300" />
          </div>

        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-30px) translateX(20px);
          }
          66% {
            transform: translateY(30px) translateX(-20px);
          }
        }

        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-gradient-reverse {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite reverse;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}
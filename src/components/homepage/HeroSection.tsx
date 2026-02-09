"use client";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Resume Builder</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Create Your Perfect Resume in
            <span className="bg-primary-gradient bg-clip-text text-transparent">
              {" "}
              Minutes
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Leverage AI to craft professional, ATS-friendly resumes that get you
            noticed. No design skills needed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
           
            <Link
              href="/builder"
              className="px-8 py-4 bg-primary-gradient text-white rounded-xl hover:shadow-xl transition-all duration-300 font-semibold flex items-center justify-center gap-2 group"
            >
              Build My Resume
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/templates"
              className="px-8 py-4 bg-white text-gray-700 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold border-2 border-gray-200"
            >
              View Templates
            </Link>
          </div>
          <div className="flex items-center gap-8 mt-12">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 border-2 border-white"
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="font-semibold text-gray-900">10,000+</div>
                <div className="text-gray-500">Resumes Created</div>
              </div>
            </div>
            <div className="h-12 w-px bg-gray-300" />
            <div className="text-sm">
              <div className="flex items-center gap-1 text-yellow-500 mb-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <div className="text-gray-500">4.9/5 Rating</div>
            </div>
          </div>
        </div>

        {/* Hero Image/Preview */}
        <div
          className={`transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-2xl blur-3xl opacity-20 animate-pulse" />
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="space-y-4">
                <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse" />
                <div className="h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg" />
                  <div className="h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg" />
                </div>
                <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

// import Header from '@/components/homepage/Header';
// import HeroSection from '@/components/homepage/HeroSection';
// import FeatureSection from '@/components/homepage/FeatureSection';
// import HowItWorks from '@/components/homepage/HowItWorks';
// import CTASection from '@/components/homepage/CTASection';
// import Footer from '@/components/homepage/Footer';

// export default function LandingPage() {

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       {/* Header */}
//       <Header isHomePage={true}/>

//       {/* Hero Section */}
//       <HeroSection/>

//       {/* Features Section */}
//       <FeatureSection/>

//       {/* How It Works Section */}
//       <HowItWorks/>

//       {/* CTA Section */}
//       <CTASection/>

//       {/* Footer */}
//       {/* <Footer/> */}
//     </div>
//   );
// }
'use client'
import {
  ArrowRight,
  CheckCircle,
  Download,
  FileText,
  Shield,
  Sparkles,
  Star,
  Zap,
  Layers,
  Code,
  Users,
  MessageSquare,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

// --- Configuration & Constants ---
// Use a more intense, modern gradient for primary elements
const PRIMARY_GRADIENT_CLASS = "bg-gradient-to-br from-indigo-700 to-sky-500";
const PRIMARY_TEXT_GRADIENT_CLASS = "bg-clip-text text-transparent " + PRIMARY_GRADIENT_CLASS;
const ICON_SIZE = 6; 
const CONTAINER_CLASS = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";

// --- Component: Header ---
const Header = () => {
  const navMenu = [
    { id: "features", menu: "Features", path: "#features" },
    { id: "how-it-works", menu: "Process", path: "#how-it-works" },
    { id: "pricing", menu: "Pricing", path: "#pricing" },
  ];
  return (
    <header className="border-b border-gray-100/50 bg-white/95 backdrop-blur-lg sticky top-0 z-50 shadow-xl shadow-indigo-100/50">
      <nav className={`${CONTAINER_CLASS} h-20 flex items-center justify-between`}>
        {/* Logo and Brand */}
        <a href={"/"} className="flex items-center gap-3">
          <div
            className={`w-10 h-10 ${PRIMARY_GRADIENT_CLASS} rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/50 transition-transform duration-300 hover:scale-110`}
          >
            <FileText className="w-6 h-6 text-white" />
          </div>
          <span
            className={`text-2xl font-extrabold ${PRIMARY_TEXT_GRADIENT_CLASS}`}
          >
            Resume<span className="text-indigo-600">AI</span>
          </span>
        </a>
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navMenu.map((item) => (
            <a
              key={item.id}
              href={item.path}
              className="text-gray-600 hover:text-indigo-600 transition-colors font-medium text-base relative group"
            >
              {item.menu}
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </a>
          ))}
        </div>
        
        {/* CTA Button */}
        <Link
          href={"/builder"}
          className={`px-6 py-3 ${PRIMARY_GRADIENT_CLASS} text-white rounded-full hover:ring-4 hover:ring-sky-300 transition-all duration-300 font-semibold text-base shadow-lg shadow-indigo-500/50 transform hover:-translate-y-0.5`}
        >
          Start Building Free
        </Link>
      </nav>
    </header>
  );
};

// --- Component: HeroSection ---
const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Complex Resume Mock-up Card (Highly Detailed Visual)
  const PreviewCard = () => (
    <div className="relative p-3 bg-white/90 backdrop-blur-sm rounded-3xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] ring-4 ring-indigo-200/50 transform rotate-[-2deg] transition-transform duration-700 hover:rotate-0 hover:scale-[1.05] w-full max-w-lg mx-auto cursor-pointer border border-gray-100">
      {/* 3D Paper Shadow Effect */}
      <div className="absolute inset-0 bg-white/50 rounded-3xl -z-10 blur-xl opacity-70"></div>

      {/* Internal Content */}
      <div className="bg-white rounded-2xl p-6 md:p-10 shadow-inner">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-100">
             <div className="text-xs text-gray-500 font-mono flex items-center gap-1.5">
                <Code className="w-4 h-4 text-sky-500" />
                <span className="font-semibold">ATS Compatibility Score: 98%</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Column (Skills/Contact) - Primary Accent */}
          <div className="col-span-12 md:col-span-4 space-y-6">
            <div className="w-24 h-24 bg-indigo-100 rounded-full mx-auto ring-4 ring-white shadow-lg" />
            <div className="h-6 bg-gray-900 rounded-lg w-full" />
            <div className="h-3 bg-indigo-500 rounded w-4/5 mx-auto" />
            
            <div className="space-y-3 pt-4 border-t border-indigo-200">
                <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Expertise</h4>
              <div className="h-3 bg-gray-300 rounded w-full" />
              <div className="h-3 bg-gray-300 rounded w-5/6" />
              <div className="h-3 bg-gray-300 rounded w-full" />
            </div>
          </div>
          
          {/* Right Column (Experience/Content) */}
          <div className="col-span-12 md:col-span-8 space-y-6">
            <div className="h-8 bg-indigo-700 rounded-lg w-2/3" />
            
            {/* AI-Generated Professional Summary Block */}
            <div className="p-4 bg-sky-50 rounded-xl border-l-4 border-sky-400 shadow-md">
                <h4 className="font-bold text-sky-700 mb-1 text-sm uppercase">AI Summary</h4>
              <div className="h-4 bg-gray-700 rounded w-full mb-1" />
              <div className="h-4 bg-gray-600 rounded w-11/12" />
            </div>
            
            {/* Experience Block 1 */}
            <div className="space-y-3 pt-2">
              <div className="h-5 bg-gray-900 rounded w-full" />
              <ul className="space-y-2 pl-4">
                <li className="h-3 bg-gray-600 rounded w-full" />
                <li className="h-3 bg-gray-600 rounded w-11/12" />
              </ul>
            </div>

             {/* Experience Block 2 */}
            <div className="space-y-3 pt-2">
              <div className="h-5 bg-gray-900 rounded w-full" />
              <ul className="space-y-2 pl-4">
                <li className="h-3 bg-gray-600 rounded w-5/6" />
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="relative overflow-hidden pt-12 pb-32 bg-white">
      {/* Subtle background wave/curve for visual interest */}
      <div className="absolute top-0 left-0 w-full h-[70%] bg-indigo-50/30 clip-path-polygon-[0_0,100%_0,100%_70%,0%_100%]"></div>
      
      <div className={`${CONTAINER_CLASS} relative z-10`}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content and Text */}
          <div
            className={`transition-all duration-1000 transform ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-100 text-sky-700 rounded-full text-base font-semibold mb-6 ring-2 ring-sky-300/70 hover:bg-sky-200 transition-colors cursor-pointer shadow-md">
              <Sparkles className="w-5 h-5 text-sky-600" />
              <span>Engineered for 2025 Hiring Standards</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 mb-8 leading-tight">
              Craft the Resume That <span className={PRIMARY_TEXT_GRADIENT_CLASS}>Defies Rejection</span>.
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
              Generate impactful, quantified bullet points, optimize for ATS success, and download a pixel-perfect PDF every time.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/builder"
                className={`px-10 py-4 ${PRIMARY_GRADIENT_CLASS} text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 group shadow-2xl shadow-indigo-600/40 hover:shadow-indigo-600/60 transition-all duration-300 transform hover:scale-[1.02]`}
              >
                Build my resume
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/templates"
                className={`px-10 py-4 text-blue-600 bg-white rounded-full font-bold text-lg flex items-center justify-center gap-2 group shadow-2xl shadow-indigo-600/40 hover:shadow-indigo-600/60 transition-all duration-300 transform hover:scale-[1.02]`}
              >
                View Templates
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            {/* Social Proof Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-10 mt-16">
              <div className="text-sm">
                <div className="flex items-center gap-1 text-yellow-500 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                  <span className="ml-1 text-gray-800 font-extrabold text-lg">4.9</span>
                </div>
                <div className="text-gray-500 font-medium">
                  Based on 1000+ Reviews
                </div>
              </div>
              <div className="hidden sm:block h-10 w-px bg-gray-300" />
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-sky-500 border-4 border-white shadow-xl"
                      style={{ zIndex: 4 - i }}
                    />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="font-extrabold text-gray-900 text-xl">
                    10K+
                  </div>
                  <div className="text-gray-500 font-medium">
                    Users Hired
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Hero Preview Card */}
          <div
            className={`transition-all duration-1000 delay-300 transform ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            } lg:justify-end flex`}
          >
            <PreviewCard />
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Component: FeatureSection (Stunning Cards) ---
const features = [
  {
    icon: Sparkles,
    title: "Generative AI Rewrites",
    description:
      "Our LLM instantly transforms boring job descriptions into powerful, measurable achievements tailored to your target role.",
    color: "from-blue-600 to-sky-400",
  },
  // {
  //   icon: Shield,
  //   title: "ATS Pass Guarantee",
  //   description:
  //     "Real-time scoring and optimization suggestions ensure your resume beats Applicant Tracking Systems every time.",
  //   color: "from-green-600 to-emerald-400",
  // },
  {
  icon: Shield,
  title: "Built for Modern Hiring Systems",
  description:
    "AI-driven analysis fine-tunes your resume structure, keywords, and formatting to match recruiter screening systems.",
  color: "from-green-600 to-emerald-400",
},
  {
    icon: Layers,
    title: "Designer Template Library",
    description:
      "Choose from a constantly evolving collection of modern, minimalist, and creative templates by top designers.",
    color: "from-purple-600 to-pink-400",
  },
  // {
  //   icon: Zap,
  //   title: "Rapid Clone & Customize",
  //   description:
  //     "Quickly duplicate your master resume and tailor it for a specific job application in just a few clicks.",
  //   color: "from-orange-600 to-red-400",
  // },
  {
  icon: Zap,
  title: "Fast Resume Creation",
  description:
    "Build a polished, professional resume in minutes with AI-assisted content upgrades and smart defaults.",
  color: "from-orange-600 to-red-400",
},

  // {
  //   icon: TrendingUp,
  //   title: "Impact Metric Focus",
  //   description:
  //     "Guidance to convert duties into quantifiable results (e.g., 'Increased revenue by 15%') that recruiters prioritize.",
  //   color: "from-cyan-600 to-teal-400",
  // },
  {
  icon: TrendingUp,
  title: "Make Every Line Count",
  description:
    "AI helps rewrite your resume so each bullet point communicates value clearly and effectively.",
  color: "from-cyan-600 to-teal-400",
},
  {
    icon: Download,
    title: "Perfect PDF Export",
    description:
      "Guaranteed pixel-perfect PDF and DOCX files that maintain formatting integrity on all systems and devices.",
    color: "from-gray-600 to-zinc-400",
  },
];

const FeatureCard = ({ icon: Icon, title, description, color }: typeof features[0]) => (
    <div
        className="group p-8 rounded-3xl bg-white shadow-2xl border border-gray-100 transform hover:scale-[1.02] transition-all duration-500 hover:shadow-indigo-300/70 relative overflow-hidden"
    >
        {/* Dynamic Gradient Bar on top */}
        <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${color} rounded-t-3xl`}></div>
        
        {/* Icon */}
        <div
            className={`w-16 h-16 rounded-full bg-gradient-to-br ${color} flex items-center justify-center mb-6 text-white text-2xl font-bold shadow-lg shadow-gray-400/30 group-hover:shadow-indigo-400/50 transition-all duration-300`}
        >
            <Icon className={`w-${ICON_SIZE} h-${ICON_SIZE} text-white`} />
        </div>
        <h3 className="text-2xl font-extrabold text-gray-900 mb-3">
            {title}
        </h3>
        <p className="text-gray-600 leading-relaxed text-base">
            {description}
        </p>
    </div>
);


const FeatureSection = () => {
  return (
    <section id="features" className="bg-gray-50 py-24">
      <div className={`${CONTAINER_CLASS}`}>
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            The Technology That Gets You Hired
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Combining smart AI with clean design principles for a genuinely superior outcome.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Component: HowItWorks (Timeline Design - Improved Responsiveness) ---
const HowItWorks = () => {
  const steps = [
    // {
    //   step: 1,
    //   title: "Input & Auto-Format",
    //   description:
    //     "Input your raw career history. Our system instantly structures it into an optimal, ATS-compliant format.",
    //   icon: FileText,
    // },
    {
  step: 1,
  title: "Enter Your Details",
  description:
    "Fill out a simple form with your experience, skills, and education — we’ll organize everything neatly for you.",
  icon: FileText,
},

    // {
    //   step: 2,
    //   title: "AI Optimization",
    //   description:
    //     "Paste a job description; the AI refines your content, generating keyword-rich, quantifiable bullet points.",
    //   icon: Sparkles,
    // },
    {
  step: 2,
  title: "Enhance Using AI",
  description:
    "One click at a time, AI helps refine your resume language and make each section sound more professional.",
  icon: Sparkles,
},

    // {
    //   step: 3,
    //   title: "Design & Review",
    //   description:
    //     "Choose a high-impact template and run the ATS compatibility check until you reach a perfect score.",
    //   icon: CheckCircle,
    // },
    {
  step: 3,
  title: "Choose a Template",
  description:
    "Pick a professional template and review your resume before downloading or sharing it.",
  icon: CheckCircle,
},

    {
      step: 4,
      title: "Secure Your PDF",
      description:
        "Download your final, flawless resume PDF, ready to impress recruiters and hiring managers.",
      icon: Download,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className={`${CONTAINER_CLASS}`}>
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            The 4-Step Professional Process
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Achieve a standout resume in less time than it takes to brew coffee.
          </p>
        </div>

        {/* Improved Timeline Layout */}
        <div className="relative grid grid-cols-1 lg:grid-cols-4 gap-y-16 lg:gap-8">
            {/* Vertical Line for Mobile/Tablet */}
            <div className="absolute left-6 w-0.5 h-full bg-gray-200 lg:hidden"></div>
            {/* Horizontal Line for Desktop */}
            <div className="hidden lg:block absolute top-10 left-0 w-full h-0.5 bg-gray-200"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 pl-16 lg:pl-0 lg:text-center">
              
              {/* Connector Dot and Number */}
              <div className={`absolute left-0 top-0 lg:left-1/2 lg:transform lg:-translate-x-1/2 w-12 h-12 rounded-full ${PRIMARY_GRADIENT_CLASS} ring-8 ring-white shadow-lg flex items-center justify-center text-white text-xl font-bold`}>
                {step.step}
              </div>

              {/* Step Content */}
              <div className="pt-2 lg:pt-16">
                <div className="inline-flex items-center gap-2 mb-3">
                    <step.icon className={`w-${ICON_SIZE} h-${ICON_SIZE} text-indigo-600`} />
                    <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                </div>
                
                <p className="text-gray-600 leading-relaxed text-base">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Component: Pricing Section ---
const PricingSection = () => {
    const plans = [
        {
            name: "Basic (Free)",
            price: "Free",
            description: "Start building and experience the core features.",
            features: ["Access to All Templates", "Manual Editing", "AI Enhancement", "Standard PDF Export"],
            cta: "Start Free Forever",
            isPrimary: true,
        },
        // {
        //     name: "Pro (Recommended)",
        //     price: "$9/mo",
        //     description: "Unlock AI power and premium design tools.",
        //     features: ["All Premium Templates", "AI Content Rewrites (50/mo)", "Unlimited ATS Checks", "Priority Support", "DOCX + PDF Export"],
        //     cta: "Go Pro & Get Hired",
        //     isPrimary: true,
        // },
        // {
        //     name: "Unlimited",
        //     price: "$19/mo",
        //     description: "Maximum AI usage for heavy job searching.",
        //     features: ["Everything in Pro", "Unlimited AI Content Rewrites", "Dedicated Account Manager", "Early Access to Features", "One-on-One Review"],
        //     cta: "Unlock Unlimited Power",
        //     isPrimary: false,
        // },
    ];

    return (
        <section id="pricing" className="bg-gray-100/70 py-24">
            <div className={`${CONTAINER_CLASS}`}>
                <div className="text-center mb-16">
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Choose the plan that fits your career goals. Cancel anytime.
                    </p>
                </div>
                <div className="flex gap-10 justify-center">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={` p-10 rounded-3xl shadow-xl transition-all duration-300 transform ${
                                plan.isPrimary
                                    ? `bg-white border-4 border-indigo-500 shadow-2xl shadow-indigo-300/50 scale-[1.03] hover:scale-[1.05]`
                                    : "bg-white border border-gray-200 hover:shadow-lg"
                            }`}
                        >
                            <div className="flex justify-between items-start mb-6">
                                <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                                {plan.isPrimary && (
                                    <span className="text-xs font-bold uppercase tracking-widest bg-indigo-500 text-white px-3 py-1 rounded-full">
                                        Best Value
                                    </span>
                                )}
                            </div>
                            <p className="text-4xl font-extrabold mb-2">
                                {plan.price === "Free" ? (
                                    <span className={PRIMARY_TEXT_GRADIENT_CLASS}>{plan.price}</span>
                                ) : (
                                    <span className="text-gray-900">{plan.price}</span>
                                )}
                            </p>
                            <p className="text-gray-500 mb-8">{plan.description}</p>

                            <ul className="space-y-3 mb-10">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircle className={`w-5 h-5 flex-shrink-0 ${plan.isPrimary ? "text-indigo-500" : "text-sky-500"}`} />
                                        <span className="text-gray-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="/signup"
                                className={`block w-full text-center py-3 rounded-full font-bold transition-all duration-300 ${
                                    plan.isPrimary
                                        ? `${PRIMARY_GRADIENT_CLASS} text-white shadow-xl shadow-indigo-500/50 hover:opacity-90`
                                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                            >
                                {plan.cta}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// --- Component: CTASection (High-Contrast Dominance) ---
const CTASection = () => {
  return (
    <section className={`py-28 bg-gray-900 text-white relative overflow-hidden`}>
        {/* Subtle background noise texture/pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className={`${CONTAINER_CLASS} relative z-10 text-center`}>
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          Ready to Land Your Next Job?
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Take the guesswork out of job searching. Create your optimized resume in under 10 minutes.
        </p>
        <Link
          href="/builder"
          className={`px-12 py-5 bg-white ${PRIMARY_TEXT_GRADIENT_CLASS} rounded-full font-bold text-xl shadow-2xl shadow-white/20 transform hover:scale-[1.05] inline-block hover:shadow-white/40 transition-all duration-300`}
        >
          Build My Winning Resume Now
        </Link>
        <p className="text-indigo-300 mt-8 font-medium text-sm">
          Join 1000+ successful job seekers today.
        </p>
      </div>
    </section>
  );
};

// --- Component: Footer ---
const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-400 py-12 border-t-8 border-indigo-700">
            <div className={`${CONTAINER_CLASS}`}>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 mb-10">
                    <div className="col-span-2 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div
                                className={`w-10 h-10 ${PRIMARY_GRADIENT_CLASS} rounded-xl flex items-center justify-center shadow-lg`}
                            >
                                <FileText className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-extrabold text-white">Resume<span className="text-indigo-400">AI</span></span>
                        </div>
                        <p className="text-sm max-w-xs leading-relaxed">
                           Build professional resumes faster with AI-assisted content and modern templates.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-extrabold mb-4 text-xs tracking-wider uppercase">
                            Product
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <a
                                    href="#features"
                                    className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                >
                                    Features
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#features"
                                    className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                >
                                    Templates
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#how-it-works"
                                    className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                >
                                    How it Works
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#pricing"
                                    className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                >
                                    Pricing
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-extrabold mb-4 text-xs tracking-wider uppercase">
                            Resources
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                >
                                   Blogs
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                >
                                    FAQ's
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-extrabold mb-4 text-xs tracking-wider uppercase">
                            Legal
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                >
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                >
                                    Terms of Use
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                >
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-sm">
                    <p>
                        &copy; {new Date().getFullYear()} ResumeAI. All rights reserved.
                        <span className="text-sky-400 ml-2 font-medium">
                            Designed to get you hired.
                        </span>
                    </p>
                </div>
            </div>
        </footer>
    );
};


// --- Main Page Component ---
export default function App() {
  return (
    <div className="min-h-screen bg-white font-['Inter',_sans-serif] antialiased">
      <Header />
      <main>
        <HeroSection />
        <FeatureSection />
        <HowItWorks />
        <PricingSection />
        <CTASection />
      </main>
      {/* <Footer /> */}
    </div>
  );
};
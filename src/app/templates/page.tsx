"use client";

import  { useState,useRef, useEffect } from "react";
import { useResume } from "@/context/ResumeContext";
import {
  Download,
  Eye,
  Check,
  X,
  Loader,
  User,
  FileText,
  LogIn,
  Settings,
  LogOut,
  Edit,
} from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { previewTemplates } from "@/lib/templates";
import FontSettings from "@/components/FontSettings";
import { saveAs } from "file-saver";
import { generateResumeWord } from "@/lib/generateResumeWord";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

// Sample resume data
// const sampleResumeData = {
//   personalInfo: {
//     fullName: "John Doe",
//     email: "john.doe@email.com",
//     phone: "+1 (555) 123-4567",
//     location: "San Francisco, CA",
//     linkedin: "linkedin.com/in/johndoe",
//     portfolio: "johndoe.com",
//     summary:
//       "Experienced software engineer with 5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies.",
//   },
//   experience: [
//     {
//       id: 1,
//       company: "Tech Corp",
//       position: "Senior Software Engineer",
//       location: "San Francisco, CA",
//       startDate: "2021-01",
//       endDate: "2024-11",
//       current: true,
//       description:
//         "Led development of microservices architecture serving 2M+ users. Mentored team of 5 junior developers.",
//     },
//     {
//       id: 2,
//       company: "Startup Inc",
//       position: "Full Stack Developer",
//       location: "Remote",
//       startDate: "2019-06",
//       endDate: "2020-12",
//       current: false,
//       description:
//         "Built responsive web applications using React and Node.js. Implemented CI/CD pipeline.",
//     },
//   ],
//   education: [
//     {
//       id: 1,
//       institution: "Stanford University",
//       degree: "Bachelor of Science",
//       field: "Computer Science",
//       startDate: "2015-09",
//       endDate: "2019-05",
//       gpa: "3.8/4.0",
//     },
//   ],
//   skills: {
//     technical: [
//       "React",
//       "Node.js",
//       "TypeScript",
//       "MongoDB",
//       "AWS",
//       "Docker",
//       "Git",
//       "REST APIs",
//     ],
//     soft: [
//       "Leadership",
//       "Communication",
//       "Problem Solving",
//       "Team Collaboration",
//     ],
//   },
//   projects: [
//     {
//       id: 1,
//       name: "E-commerce Platform",
//       description:
//         "Built full-stack e-commerce platform with payment integration and admin dashboard.",
//       technologies: "React, Node.js, MongoDB, Stripe",
//       link: "github.com/johndoe/ecommerce",
//     },
//   ],
//   additionalInfo: {
//     certifications: [
//       {
//         id: "1763484041366",
//         name: "Aws certificate",
//         issuer: "AWS",
//         date: "2025-07",
//         credentialId: "ABC-123-324",
//       },
//     ],
//     awards: [
//       {
//         id: "1763484116574",
//         title: "Employee of the year",
//         issuer: "Wildlife Company",
//         date: "2025-06",
//         description: "ye s e se se se se se se se se se se se se s",
//       },
//     ],
//     languages: [
//       {
//         id: "1763484143285",
//         name: "English",
//         proficiency: "Native",
//       },
//       {
//         id: "1763484148003",
//         name: "Hindi",
//         proficiency: "Professional",
//       },
//     ],
//     hobbies: [
//       {
//         id: "1763484160492",
//         value: "Cricket",
//       },
//       {
//         id: "1763484162585",
//         value: "music",
//       },
//     ],
//     references: [
//       {
//         id: "1763484169257",
//         name: "John Smith",
//         position: "Senior mamager",
//         company: "demo corp",
//         email: "john@company.com",
//         phone: "9876543210",
//       },
//     ],
//   },
// };

const sampleResumeData = {
  personalInfo: {
    fullName: "Md Aarish",
    email: "john.doe@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "www.linkedin.com/in/md-aarish-88225a302",
    portfolio: "johndoe.com",
    summary:
      "Highly motivated and skilled Full-Stack Web Developer with 1+ year of experience indesigning, developing, and deploying scalable web applications. Proficient in the MERNstack (MongoDB, Express.js, React.js, Node.js) and experienced in building user-centriceCommerce platforms. Proven ability to translate business requirements into robusttechnical solutions, optimize performance, and ensure seamless user experiences.Eager to contribute to a dynamic team and continuously expand my knowledge ofemerging web technologies.",
  },
  experience: [
    {
      id: 1,
      company: "Foodsbay India",
      position: "Web Developer",
      location: "Noida, Uttar Pradesh",
      startDate: "2024-06",
      endDate: "",
      current: true,
      description: "test",
      bulletPoints: [
        "Solely designed, developed, and deployed a complete eCommerce webapplication (organicnation.co.in) using the MERN stack – React.js, Node.js,Express.js, and MongoDB.",
        "Utilized Tailwind CSS andFramer Motion to create a clean, responsive UI withsmooth animations and transitions.",
        "Managed global state usingRedux Toolkit and handled forms with Formik and Yup for efficient validation and user experience.",
        "Integrated Phonepe for seamless payment gateway functionality.",
        "Implemented user authentication, cart & checkout system, order history,admin dashboard, and product mnagement modles.",
        "Deployed backend on AWS Elastic Beanstalk and frontend on AWS S3 , servedglobally via CloudFront with CI/CD automation using AWS CodePipeline.",
        "Followed REST API architecture, with robust error handling, authenticationmiddleware, and modular route structuring.",
        "Added SEO meta tags and structured data for better search engine visibilityand social sharing previews.",
        "Optimized web performance with code splitting, lazy loading, and bestpractices for faster load times and improved Lighthouse scores.",
        "Managed source control and collaboration using Git and GitHub, maintainingclean and structured code repositories.",
        "Regularly communicated with non-technical stakeholders to understandbusiness needs, gather requirements, and deliver iterations on schedule.",
      ],
    },
    {
      id: 2,
    company: "Startup Inc",
      position: "Full Stack Developer",
      location: "Remote",
      startDate: "2019-06",
      endDate: "2020-12",
      current: false,
      description:
        "Built responsive web applications using React and Node.js. Implemented CI/CD pipeline.",
      bulletPoints: [
        "Solely designed, developed, and deployed a complete eCommerce webapplication (organicnation.co.in) using the MERN stack – React.js, Node.js,Express.js, and MongoDB.",
        "Regularly communicated with non-technical stakeholders to understandbusiness needs, gather requirements, and deliver iterations on schedule.",
      ],
    },
  ],
  education: [
    {
      id: 1,
      institution: "University Of Delhi",
      degree: "Bachelor of Commerce",
      field: "",
      startDate: "2017-07",
      endDate: "2020-08",
      gpa: "7.8/10.0",
    },
  ],
  skills: {
    technical: [
      "MERN stack development",
      "Responsive UI design",
      "User experience optimization",
      "Problem solving",
      "API integration",
      "Payment gateway integration",
      "REST API Development & BackendArchitecture",
      "Debugging and testing",
      "Cross-browser testing",
      "SEO best practices",
    ],
    soft: [
      "Leadership",
      "Communication",
      "Problem Solving",
      "Team Collaboration",
    ],
  },
  projects: [
    {
      id: '1763484041366',
      name: "E-commerce Platform",
      description:
        "Developed a full-fledged eCommerce platform fromscratch using the MERN stack, showcasing full-stack development capabilities andresulting in a successful online business.",
      technologies: "React, Node.js, MongoDB, Stripe",
      link: "https://www.organicnation.co.in/",
    },
  ],
  additionalInfo: {
    certifications: [
      {
        id: "1763484041366",
        name: "Aws certificate",
        issuer: "AWS",
        date: "2025-07",
        credentialId: "ABC-123-324",
      },
    ],
    awards: [
      {
        id: "1763484116574",
        title: "Employee of the year",
        issuer: "Wildlife Company",
        date: "2025-06",
        description: "ye s e se se se se se se se se se se se se s",
      },
    ],
    languages: [
      {
        id: "1763484143285",
        name: "English",
        proficiency: "Native",
      },
      {
        id: "1763484148003",
        name: "Hindi",
        proficiency: "Professional",
      },
    ],
    hobbies: [
      {
        id: "1763484160492",
        value: "Cricket",
      },
      {
        id: "1763484162585",
        value: "music",
      },
    ],
    references: [
      {
        id: "1763484169257",
        name: "John Smith",
        position: "Senior mamager",
        company: "demo corp",
        email: "john@company.com",
        phone: "9876543210",
      },
    ],
  },
  fontSettings: {
    baseFontSize: 10, // Add this
  },
};


 function UserMenu({ user=null }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const { logout} = useAuth();

  const handleLogout=async()=>{
 try {
  const result=await logout();
  console.log('log out result', result)
} catch (error) {
  console.log('Error in log out', error)
}
  }
  // 👇 Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      {/* Icon Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="p-2 rounded-full hover:bg-gray-100 transition"
      >
        {user ? <User size={18} /> : (
          <Link href='/auth'>
            <LogIn size={18} />
          </Link>
        )}
      </button>
      {/* Dropdown */}
      {user && open && (
        <div className="absolute right-0 mt-2 w-44 rounded-lg border bg-white shadow-lg z-50">
          <ul className="py-1 text-sm">
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Profile
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2">
              <Settings size={14} /> Settings
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-600 flex items-center gap-2">
              <button onClick={handleLogout}>
              <LogOut size={14} /> Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

// Main Component
export default function ResumeTemplates() {
  const [selectedTemplate, setSelectedTemplate] = useState("modern");
  const [hoveredTemplate, setHoveredTemplate] = useState(null);
  const [showFullPreview, setShowFullPreview] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
 const [open, setOpen] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const [fontFamily, setFontFamily] = useState("times-new-roman");

  const { resumeData: realData, setResumeData } = useResume();
  const { user } = useAuth();
  const router = useRouter();
  console.log("user", user);
  const resumeData = realData || sampleResumeData;
  console.log("realData", realData);

  const selectedTemplateData = previewTemplates.find(
    (t) => t.id === selectedTemplate
  );

  // const handleDownloadPDF = async () => {
  //   const element = document.getElementById('full-preview');
  //   console.log('clicked', element)
  //   if (!element) return;

  //   try {
  //     const html2canvas = (await import('html2canvas')).default;
  //     const jsPDF = (await import('jspdf')).default;

  //     const canvas = await html2canvas(element, {
  //       scale: 2,
  //       useCORS: true,
  //       logging: false
  //     });

  //     const imgData = canvas.toDataURL('image/png');
  //     const pdf = new jsPDF({
  //       orientation: 'portrait',
  //       unit: 'mm',
  //       format: 'a4'
  //     });

  //     const imgWidth = 210;
  //     const imgHeight = (canvas.height * imgWidth) / canvas.width;

  //     pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
  //     pdf.save(`${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`);
  //   } catch (error) {
  //     console.error('Error generating PDF:', error);
  //     alert('Error generating PDF. Please try again.');
  //   }
  // };

  // ADD THESE HANDLER FUNCTIONS
  const handleFontSizeChange = (size: number) => {
    setFontSize(size);

    // Update resume data with new font settings
    const updatedData = {
      ...resumeData,
      fontSettings: {
        baseFontSize: size,
        fontFamily: fontFamily,
      },
    };

    setResumeData(updatedData);

    // Also update localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("resumeDraft", JSON.stringify(updatedData));
    }
  };

  const handleFontFamilyChange = (family: string) => {
    setFontFamily(family);

    // Update resume data with new font settings
    const updatedData = {
      ...resumeData,
      fontSettings: {
        baseFontSize: fontSize,
        fontFamily: family,
      },
    };

    setResumeData(updatedData);

    // Also update localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("resumeDraft", JSON.stringify(updatedData));
    }
  };

  // UPDATE THE useEffect TO LOAD FONT SETTINGS
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedDraft = localStorage.getItem("resumeDraft");
      if (savedDraft) {
        const parsedData = JSON.parse(savedDraft);
        setResumeData(parsedData);

        // Load font settings if they exist
        if (parsedData.fontSettings) {
          setFontSize(parsedData.fontSettings.baseFontSize || 14);
          setFontFamily(
            parsedData.fontSettings.fontFamily || "times-new-roman"
          );
        }
      }
    }
  }, []);

  const handleDownloadPDF = async () => {
    if (!user) {
      router.push("/auth");
      return;
    }
    if (!resumeData) {
      alert("No resume data found");
      return;
    }

    try {
      setIsDownloading(true);

      const response = await fetch("/api/resume-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resumeData,
          template: selectedTemplate,
        }),
      });

      if (!response.ok) {
        throw new Error("PDF generation failed");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${resumeData.personalInfo.fullName.replace(
        /\s+/g,
        "_"
      )}_Resume.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success("PDF downloaded!");
      // alert("✓ Resume downloaded successfully!");
    } catch (error) {
      console.error("PDF Download Error:", error);
      toast.error("Failed to download PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedDraft = localStorage.getItem("resumeDraft");
      const parsedData = JSON.parse(savedDraft);
      setResumeData(parsedData);
    }
  }, []);

  if (resumeData === null) {
    return <div>no data</div>;
  }
  return (
    <>
      {/* Header */}

      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-gradient rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-primary-gradient bg-clip-text text-transparent">
              ResumeAI
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <FontSettings
              fontSize={fontSize}
              fontFamily={fontFamily}
              onFontSizeChange={handleFontSizeChange}
              onFontFamilyChange={handleFontFamilyChange}
            />
            <UserMenu user={user} />
            {/* {user ? <User size={18} /> : <LogIn size={18} />} */}
           
          </div>
        </div>
      </header>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Choose Your Resume Template
            </h1>
            <p className="text-xl text-gray-600">
              Hover to preview • Click to select • Download as PDF
            </p>
          </div>
          {/* <div className="grid md:grid-cols-3 gap-8 mb-12 bg-gray-400"> */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(350px,1fr))] gap-8 mb-12">
            {previewTemplates.map((template) => {
              const TemplateComponent = template.component;
              return (
                <div
                  key={template.id}
                  className="relative group"
                  // onMouseEnter={() => setHoveredTemplate(template.id)}
                  // onMouseLeave={() => setHoveredTemplate(null)}
                >
                  <div
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`cursor-pointer transition-all duration-300 rounded-xl overflow-hidden ${
                      selectedTemplate === template.id
                        ? "ring-4 ring-blue-500 shadow-2xl"
                        : "hover:shadow-xl border-2 border-gray-200"
                    }`}
                  >
                    {/* Mini Preview */}

                    <div
                      className="relative bg-gray-100 overflow-hidden flex  items-start justify-center"
                      style={{ height: "400px" }}
                    >
                      <div
                        className="relative bg-gray-100 "
                        style={{ height: "400px" }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            top: 0,
                            left: "50%",
                            // transform: "translateX(-50%) scale(0.32)",
                            transform: "translateX(-50%) scale(0.40)",
                            transformOrigin: "top center",
                            // width: "210mm", // A4 width
                            width: "250mm", // A4 width
                            minHeight: "297mm", // A4 height
                          }}
                        >
                          <TemplateComponent data={resumeData} scale={1} />
                        </div>
                      </div>
                      {/* <div className="absolute inset-0 overflow-hidden">
                      <div
                        style={{
                          width: "680px",
                          height: "1100px",
                          transform: "scale(0.48)",
                          transformOrigin: "top left",
                        }}
                      >
                        <TemplateComponent data={resumeData} scale={1} />
                      </div>
                    </div> */}

                      {/* Overlay on hover */}
                      <div
                        className={`absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-opacity duration-300 ${
                          hoveredTemplate === template.id
                            ? "opacity-50"
                            : "opacity-0"
                        }`}
                      >
                        <div className="text-center text-white">
                          <Eye className="w-12 h-12 mx-auto mb-2" />
                          <p className="text-lg font-semibold">
                            Click to preview
                          </p>
                        </div>
                      </div>

                      {/* Selected badge */}
                      {selectedTemplate === template.id && (
                        <div className="absolute top-4 right-4 bg-green-500 text-white rounded-full p-2">
                          <Check className="w-6 h-6" />
                        </div>
                      )}
                    </div>

                    {/* Template Info */}
                    <div
                      className={`p-4 bg-gradient-to-r ${template.color} text-white`}
                    >
                      <h3 className="text-lg font-bold mb-1">
                        {template.name}
                      </h3>
                      <p className="text-sm opacity-90">
                        {template.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          {/* <div className="flex  flex-wrap justify-center gap-4 mb-8">
            <button
              onClick={() => setShowFullPreview(true)}
              className="px-8 cursor-pointer py-4 bg-white text-gray-700 rounded-xl hover:shadow-lg transition-all border-2 border-gray-300 font-semibold flex items-center gap-2"
            >
              <Eye className="w-5 h-5" />
              Full Preview
            </button>
            <button
              onClick={handleDownloadPDF}
              className="px-8 cursor-pointer py-4 bg-primary-gradient text-white rounded-xl hover:shadow-xl transition-all font-semibold flex items-center gap-2"
            >
              {isDownloading ? (
                <>
                  Downloading..
                  <Loader className="h-4 w-4 animate-spin" />
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  Download PDF
                </>
              )}
            </button>
          </div> */}

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-bold text-green-600 mb-2">✓ ATS-Friendly</h3>
              <p className="text-sm text-gray-600">
                All templates pass Applicant Tracking Systems
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-bold text-purple-600 mb-2">✓ Professional</h3>
              <p className="text-sm text-gray-600">
                Designed by recruiters for maximum impact
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-bold text-orange-600 mb-2">
                ✓ Instant Download
              </h3>
              <p className="text-sm text-gray-600">
                Get your PDF resume in seconds
              </p>
            </div>
          </div>
        </div>

        {/* Full Preview Modal */}
        {showFullPreview && selectedTemplateData && (
          <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4  [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <div className="relative bg-white rounded-lg shadow-2xl max-w-4xl w-full my-8">
              <button
                onClick={() => setShowFullPreview(false)}
                className="absolute -top-4 -right-4 cursor-pointer bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors z-10"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>

              <div className="p-4 overflow-y-auto max-h-[80vh] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                <div id="full-preview">
                  <selectedTemplateData.component data={resumeData} scale={1} />
                </div>
              </div>

              <div className="border-t p-4 flex justify-end gap-3">
                <button
                  onClick={() => setShowFullPreview(false)}
                  className=" cursor-pointer px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Close
                </button>
                <button
                  disabled={isDownloading}
                  onClick={handleDownloadPDF}
                  className={`${
                    isDownloading && "opacity-40"
                  }  px-6 py-2 bg-gradient-to-r cursor-pointer from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2`}
                >
                  {isDownloading ? (
                    <>
                      Downloading..
                      <Loader className="h-4 w-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      Download PDF
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Sticky Bottom Action Bar - Only show when template is selected */}
        {selectedTemplate && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 shadow-2xl z-40">
            <div className="w-full mx-auto flex sm:justify-end justify-center px-4 sm:px-6  lg:px-8 py-2">
              <div className="flex justify-center gap-4 max-w-min">
                <Link
                href='/builder'
                  className="px-8 py-2 bg-white text-gray-700 rounded-xl hover:shadow-lg transition-all border-2 border-gray-300 font-semibold flex min-w-max items-center gap-2"
                >
                  <Edit className="w-5 h-5"/>
                  <span className="hidden sm:flex">Edit</span>
                </Link>
                <button
                  onClick={() => setShowFullPreview(true)}
                  className="px-8  bg-white text-gray-700 rounded-xl hover:shadow-lg transition-all border-2 border-gray-300 font-semibold flex min-w-max items-center gap-2"
                >
                  <Eye className="w-5 h-5" />
                  <span className="hidden sm:flex"> Full Preview</span>
                </button>
                <button
                  onClick={handleDownloadPDF}
                  disabled={isDownloading}
                  className="px-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-xl transition-all font-semibold flex items-center gap-2 disabled:opacity-50 min-w-max"
                >
                  {isDownloading ? (
                    <>
                      Downloading..
                      <Loader className="h-4 w-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                     <span className="hidden sm:flex"> Download PDF</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

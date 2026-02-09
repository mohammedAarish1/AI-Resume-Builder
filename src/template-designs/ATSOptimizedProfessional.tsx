// import TemplateWrapper, {
//   useTemplateFontSettings,
// } from "@/hooks/TemplateWrapper";
// import { Experience, Project } from "@/types/resume";
// import {
//   ShieldCheck,
//   Github,
// } from "lucide-react";

// // Define the component
// const ATSOptimizedProfessional = ({ data, scale = 1 }) => {
//   // Destructuring to access top-level and nested data easily
//   const {
//     personalInfo,
//     experience,
//     education,
//     skills,
//     projects,
//     additionalInfo,
//     fontSettings,
//   } = data;

//   // Use the hook to get font settings
//   const { fontSizes, fontClassName, fontFamilyCSS } =
//     useTemplateFontSettings(fontSettings);

//   // // Get base font size with fallback
//   // const baseFontSize = fontSettings?.baseFontSize || 14;
//   // const headingScale = fontSettings?.headingScale || 1.5;

//   // // Calculate dynamic sizes
//   // const fontSizes = {
//   //   xs: `${baseFontSize - 2}px`,
//   //   sm: `${baseFontSize}px`,
//   //   base: `${baseFontSize + 2}px`,
//   //   lg: `${baseFontSize + 4}px`,
//   //   xl: `${Math.round(baseFontSize * headingScale)}px`,
//   //   "2xl": `${Math.round(baseFontSize * headingScale * 1.2)}px`,
//   //   "4xl": `${Math.round(baseFontSize * headingScale * 2)}px`,
//   // };

//   // Helper function to format date range
//   const formatDate = (start, end) => {
//     // ATS prefers clear dates, format: YYYY or Month YYYY
//     const startYear = start
//       ? new Date(start).toLocaleDateString("en-US", { year: "numeric" })
//       : "";
//     const endText =
//       end && end.toLowerCase() !== "present"
//         ? new Date(end).toLocaleDateString("en-US", { year: "numeric" })
//         : "Present";
//     return startYear ? `${startYear} - ${endText}` : endText;
//   };

//   const SectionTitle = ({ title }) => (
//     <h2
//       className="font-extrabold text-gray-900 mb-3 uppercase tracking-widest border-b-2 border-slate-300 pb-1"
//       style={{ fontSize: fontSizes.xl }}
//     >
//       {title}
//     </h2>
//   );

//   // Safely access nested arrays
//   const certifications = additionalInfo?.certifications || [];
//   const languages = additionalInfo?.languages || [];
//   const technicalSkills = skills?.technical || [];

//   return (
//     <TemplateWrapper fontSettings={fontSettings}>
//       <div className="max-w-4xl mx-auto py-8 px-10">
//         {/* Header Section: Name and Contact - Centered and Formal */}
//         <header className="pb-6 mb-6 border-b-4 border-slate-900">
//           <h1
//             className="font-extrabold text-center text-slate-900 mb-1"
//             style={{ fontSize: fontSizes["4xl"] }}
//           >
//             {personalInfo.fullName}
//           </h1>

//           {/* Contact Bar (Simple text for ATS) */}
//           <div
//             className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-gray-600 mt-2"
//             style={{ fontSize: fontSizes.sm }}
//           >
//             {personalInfo.phone && <span>{personalInfo.phone}</span>}
//             <span className="font-bold text-gray-400">|</span>
//             {personalInfo.email && <span>{personalInfo.email}</span>}
//             <span className="font-bold text-gray-400">|</span>
//             {personalInfo.location && <span>{personalInfo.location}</span>}
//             <span className="font-bold text-gray-400">|</span>
//             {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
//           </div>
//         </header>

//         {/* Professional Summary */}
//         {personalInfo.summary && (
//           <section className="mb-6">
//             <SectionTitle title="Summary" />
//             <p
//               className="text-gray-700 leading-relaxed"
//               style={{ fontSize: fontSizes.sm }}
//             >
//               {personalInfo.summary}
//             </p>
//           </section>
//         )}

//         {/* Technical Skills - Prominently Placed for Keyword Parsing */}
//         {technicalSkills.length > 0 && (
//           <section className="mb-6">
//             <SectionTitle title="Technical Skills" />
//             <div
//               className=" text-gray-700 leading-snug"
//               style={{ fontSize: fontSizes.sm }}
//             >
//               <span className="font-bold text-slate-800">Expertise:</span>{" "}
//               {technicalSkills.slice(0, 5).join(" • ")}
//               <span className="font-bold text-gray-400"> | </span>
//               <span className="font-bold text-slate-800">Frameworks:</span>{" "}
//               {technicalSkills.slice(5).join(" • ")}
//               {/* Note: This merges skills, which is often preferred by ATS over complex tag layouts. */}
//             </div>
//           </section>
//         )}

//         {/* Experience */}
//         {experience && experience.length > 0 && (
//           <section className="mb-6">
//             <SectionTitle title="Professional Experience" />
//             <div className="space-y-5">
//               {experience.map((exp: Experience) => (
//                 <div key={exp.id}>
//                   {/* Position, Company, and Dates in a single, clear line */}
//                   <div className="flex justify-between items-start mb-1">
//                     <h3
//                       className="font-bold text-slate-800"
//                       style={{ fontSize: fontSizes.base }}
//                     >
//                       {exp.position} - {exp.company}
//                     </h3>
//                     <span
//                       className="font-medium text-gray-600 flex-shrink-0"
//                       style={{ fontSize: fontSizes.sm }}
//                     >
//                       {exp.location} | {formatDate(exp.startDate, exp.endDate)}
//                     </span>
//                   </div>

//                   {/* Achievements/Bullet Points (Highest priority for ATS) */}
//                   {exp.bulletPoints && exp.bulletPoints.length > 0 ? (
//                     <ul
//                       className="list-disc ml-5 text-gray-700 space-y-1"
//                       style={{ fontSize: fontSizes.sm }}
//                     >
//                       {exp.bulletPoints.map((point, i) => (
//                         <li key={i}>{point}</li>
//                       ))}
//                     </ul>
//                   ) : (
//                     <p
//                       className="text-gray-700"
//                       style={{ fontSize: fontSizes.sm }}
//                     >
//                       {exp.description}
//                     </p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Projects */}
//         {projects && projects.length > 0 && (
//           <section className="mb-6">
//             <SectionTitle title="Key Projects" />
//             <div className="space-y-4">
//               {projects.map((project:Project) => (
//                 <div key={project.id}>
//                   <h3
//                     className=" font-bold text-slate-800"
//                     style={{ fontSize: fontSizes.sm }}
//                   >
//                     {project.name}
//                     {project.link && (
//                       <a
//                         href={project.link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="ml-2 text-cyan-600 hover:text-cyan-800 underline font-normal"
//                         style={{ fontSize: fontSizes.xs }}
//                       >
//                         [{new URL(project.link).hostname}]
//                       </a>
//                     )}
//                   </h3>
//                   <p
//                     className=" text-gray-700 leading-snug"
//                     style={{ fontSize: fontSizes.sm }}
//                   >
//                     {project.description}
//                   </p>
//                   {project.technologies && (
//                     <p
//                       className=" text-gray-500 mt-1"
//                       style={{ fontSize: fontSizes.sm }}
//                     >
//                       <span className="font-bold">Tech:</span>{" "}
//                       {project.technologies}
//                     </p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Education & Certifications (Side-by-Side) */}
//         <div className="grid grid-cols-2 gap-8 mb-6">
//           {/* Education */}
//           {education && education.length > 0 && (
//             <section>
//               <SectionTitle title="Education" />
//               <div className="space-y-3">
//                 {education.map((edu) => (
//                   <div
//                     key={edu.id}
//                     className=""
//                     style={{ fontSize: fontSizes.sm }}
//                   >
//                     <h3 className="font-bold text-slate-800">
//                       {edu.degree} {edu.field && `in ${edu.field}`}
//                     </h3>
//                     <div
//                       className="flex justify-between items-center  text-gray-600"
//                       style={{ fontSize: fontSizes.xs }}
//                     >
//                       <span>{edu.institution}</span>
//                       <span>{formatDate(edu.startDate, edu.endDate)}</span>
//                     </div>
//                     {edu.gpa && (
//                       <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </section>
//           )}

//           {/* Certifications & Languages */}
//           {(certifications.length > 0 || languages.length > 0) && (
//             <section className="pl-4 border-l border-slate-200">
//               <SectionTitle title="Certifications & Languages" />
//               <div className="space-y-4">
//                 {/* Certifications */}
//                 {certifications.length > 0 && (
//                   <div>
//                     <h3
//                       className=" font-bold text-slate-800 mb-1 flex items-center gap-1"
//                       style={{ fontSize: fontSizes.sm }}
//                     >
//                       <ShieldCheck className="w-3 h-3 text-cyan-600" />{" "}
//                       CERTIFICATIONS
//                     </h3>
//                     <ul
//                       className="text-gray-700 space-y-1"
//                       style={{ fontSize: fontSizes.xs }}
//                     >
//                       {certifications.map((cert, index) => (
//                         <li key={index}>
//                           <span className="font-semibold">{cert.name}</span> (
//                           {cert.issuer})
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 )}

//                 {/* Languages */}
//                 {languages.length > 0 && (
//                   <div>
//                     <h3
//                       className=" font-bold text-slate-800 mb-1 flex items-center gap-1"
//                       style={{ fontSize: fontSizes.sm }}
//                     >
//                       LANGUAGES
//                     </h3>
//                     <div
//                       className="text-gray-700"
//                       style={{ fontSize: fontSizes.xs }}
//                     >
//                       {languages
//                         .map((lang) => `${lang.name} (${lang.proficiency})`)
//                         .join(" • ")}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </section>
//           )}
//         </div>
//       </div>
//     </TemplateWrapper>
//     // <div
//     //   // className="bg-white font-serif min-h-screen" // Using font-serif for a formal, classic, ATS-preferred look
//     //   className={`bg-white min-h-screen ${fontClassName}`} // Using font-serif for a formal, classic, ATS-preferred look
//     //   // Standard A4 dimensions with compact padding
//     //   style={{
//     //     transform: `scale(${scale})`,
//     //     transformOrigin: "top left",
//     //     width: "",
//     //     height: "11in",
//     //     fontFamily: fontFamilyCSS
//     //   }}
//     // >

//     // </div>
//   );
// };

// export default ATSOptimizedProfessional;



import TemplateWrapper, {
  useTemplateFontSettings,
} from "@/hooks/TemplateWrapper";
import { Experience, Project } from "@/types/resume";
import {
  ShieldCheck,
  Trophy,
  Globe,
  Heart,
  Users,
} from "lucide-react";

const ATSOptimizedProfessional = ({ data, scale = 1 }) => {
  const {
    personalInfo,
    experience,
    education,
    skills,
    projects,
    additionalInfo,
    fontSettings,
  } = data;

  const { fontSizes } = useTemplateFontSettings(fontSettings);

  const formatDate = (start, end) => {
    if (!start && !end) return "";
    const startText = start ? new Date(start).toLocaleDateString("en-US", { month: 'short', year: "numeric" }) : "";
    const endText = end && end !== "" ? new Date(end).toLocaleDateString("en-US", { month: 'short', year: "numeric" }) : "Present";
    return startText ? `${startText} - ${endText}` : endText;
  };

  const SectionTitle = ({ title }) => (
    <h2
      className="font-extrabold text-gray-900 mb-2 uppercase tracking-widest border-b-2 border-slate-300 pb-1"
      style={{ fontSize: fontSizes.xl }}
    >
      {title}
    </h2>
  );

  // Data processing
  const technicalSkills = skills?.technical?.map(s => s.value) || [];
  const softSkills = skills?.soft?.map(s => s.value) || [];
  const certifications = additionalInfo?.certifications || [];
  const awards = additionalInfo?.awards || [];
  const languages = additionalInfo?.languages || [];
  const hobbies = additionalInfo?.hobbies || [];
  const references = additionalInfo?.references || [];

  return (
    <TemplateWrapper fontSettings={fontSettings}>
      <div className="max-w-4xl mx-auto py-8 px-10 bg-white shadow-sm" style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
        
        {/* Header */}
        <header className="pb-4 mb-6 border-b-4 border-slate-900 text-center">
          <h1 className="font-extrabold text-slate-900 mb-2" style={{ fontSize: fontSizes["4xl"] }}>
            {personalInfo.fullName}
          </h1>
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-gray-700 font-medium" style={{ fontSize: fontSizes.sm }}>
            <span>{personalInfo.location}</span>
            <span>• {personalInfo.phone}</span>
            <span>• {personalInfo.email}</span>
            <a href={personalInfo.linkedin} className="underline decoration-slate-300">LinkedIn</a>
            {personalInfo.portfolio && <a href={personalInfo.portfolio} className="underline decoration-slate-300">Portfolio</a>}
          </div>
        </header>

        {/* Summary */}
        {personalInfo.summary && (
          <section className="mb-6">
            <SectionTitle title="Professional Summary" />
            <p className="text-gray-700 leading-relaxed" style={{ fontSize: fontSizes.sm }}>
              {personalInfo.summary}
            </p>
          </section>
        )}

        {/* Skills */}
        <section className="mb-6">
          <SectionTitle title="Skills" />
          <div className="text-gray-700 space-y-1" style={{ fontSize: fontSizes.sm }}>
            <p><strong>Technical:</strong> {technicalSkills.join(" • ")}</p>
            <p><strong>Soft Skills:</strong> {softSkills.join(" • ")}</p>
          </div>
        </section>

        {/* Experience */}
        <section className="mb-6">
          <SectionTitle title="Professional Experience" />
          <div className="space-y-5">
            {experience?.map((exp: Experience) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-800" style={{ fontSize: fontSizes.base }}>
                    {exp.position} — {exp.company}
                  </h3>
                  <span className="text-gray-600 font-bold" style={{ fontSize: fontSizes.xs }}>
                    {exp.location.toUpperCase()} | {formatDate(exp.startDate, exp.endDate)}
                  </span>
                </div>
                <ul className="list-disc ml-5 mt-1 text-gray-700 space-y-1" style={{ fontSize: fontSizes.sm }}>
                  {exp.bulletPoints?.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        {projects?.length > 0 && (
          <section className="mb-6">
            <SectionTitle title="Projects" />
            <div className="space-y-4">
              {projects.map((project: Project) => (
                <div key={project.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-slate-800" style={{ fontSize: fontSizes.sm }}>{project.name}</h3>
                    <a href={project.link} className="text-blue-800 underline text-xs">Project Link</a>
                  </div>
                  <p className="text-gray-700" style={{ fontSize: fontSizes.sm }}>{project.description}</p>
                  <p className="text-gray-500 italic mt-1" style={{ fontSize: fontSizes.xs }}>
                    <strong>Technologies:</strong> {project.technologies}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Languages (Two Column) */}
        <div className="grid grid-cols-2 gap-8 mb-6">
          <section>
            <SectionTitle title="Education" />
            {education?.map((edu) => (
              <div key={edu.id} className="mb-2" style={{ fontSize: fontSizes.sm }}>
                <p className="font-bold text-slate-800">{edu.degree} in {edu.field}</p>
                <p className="text-gray-600">{edu.institution}</p>
                <p className="text-gray-500 font-medium" style={{ fontSize: fontSizes.xs }}>
                  {formatDate(edu.startDate, edu.endDate)} {edu.gpa && `| GPA: ${edu.gpa}`}
                </p>
              </div>
            ))}
          </section>

          <section>
            <SectionTitle title="Languages & Hobbies" />
            <div className="space-y-3" style={{ fontSize: fontSizes.sm }}>
              <div>
                <h4 className="flex items-center gap-1 font-bold text-slate-700 text-xs uppercase"><Globe className="w-3 h-3"/> Languages</h4>
                <p className="text-gray-700">{languages.map(l => `${l.name} (${l.proficiency})`).join(", ")}</p>
              </div>
              <div>
                <h4 className="flex items-center gap-1 font-bold text-slate-700 text-xs uppercase"><Heart className="w-3 h-3"/> Hobbies</h4>
                <p className="text-gray-700">{hobbies.map(h => h.value).join(", ")}</p>
              </div>
            </div>
          </section>
        </div>

        {/* Certifications & Awards (Two Column) */}
        <div className="grid grid-cols-2 gap-8 mb-6">
          <section>
            <SectionTitle title="Certifications" />
            <div className="space-y-2">
              {certifications.map((cert) => (
                <div key={cert.id} style={{ fontSize: fontSizes.sm }}>
                  <p className="font-bold flex items-center gap-1 text-slate-800">
                    <ShieldCheck className="w-3 h-3 text-slate-400"/> {cert.name}
                  </p>
                  <p className="text-gray-600 text-xs ml-4">{cert.issuer} | {cert.date}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle title="Awards" />
            <div className="space-y-2">
              {awards.map((award) => (
                <div key={award.id} style={{ fontSize: fontSizes.sm }}>
                  <p className="font-bold flex items-center gap-1 text-slate-800">
                    <Trophy className="w-3 h-3 text-slate-400"/> {award.title}
                  </p>
                  <p className="text-gray-600 text-xs ml-4">{award.issuer} • {award.date}</p>
                  <p className="text-gray-600 text-xs ml-4">{award.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* References */}
        {references.length > 0 && (
          <section className="mb-6">
            <SectionTitle title="References" />
            <div className="grid grid-cols-2 gap-4">
              {references.map((ref) => (
                <div key={ref.id} className="p-3 border border-slate-100 bg-slate-50/50 rounded" style={{ fontSize: fontSizes.xs }}>
                  <p className="font-bold text-slate-800 flex items-center gap-1"><Users className="w-3 h-3"/> {ref.name}</p>
                  <p className="text-gray-600">{ref.position} @ {ref.company}</p>
                  <p className="text-blue-800">{ref.email} | {ref.phone}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </TemplateWrapper>
  );
};

export default ATSOptimizedProfessional;
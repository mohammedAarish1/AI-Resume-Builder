// import TemplateWrapper, { useTemplateFontSettings } from '@/hooks/TemplateWrapper';
// import { Mail, Phone, MapPin, Linkedin, Globe, Briefcase, GraduationCap, Code, ShieldCheck, Github, Zap, List } from 'lucide-react';

// // Define the component
// const ModernCompact = ({ data, scale = 1 }) => {
  
//   // Destructuring to access top-level and nested data easily
//   const { personalInfo, experience, education, skills, projects, additionalInfo ,fontSettings} = data;
//   const { fontSizes, fontClassName, fontFamilyCSS } =
//     useTemplateFontSettings(fontSettings);
//   // Helper function to format date range
//   const formatDate = (start, end) => {
//     const startYear = start ? new Date(start).getFullYear() : '';
//     const endText = end && end.toLowerCase() !== 'present' ? new Date(end).getFullYear() : 'Present';
//     return startYear ? `${startYear} / ${endText}` : endText;
//   };

//   // Helper for Section Titles in the main content
//   const MainSectionTitle = ({ icon: Icon, title }) => (
//     <div className="flex items-center gap-3 text-lg font-bold text-gray-800 mb-3 border-b-2 border-cyan-500 pb-1">
//       <Icon className="w-4 h-4 text-cyan-600" />
//       <span className="uppercase tracking-widest text-sm">{title}</span>
//     </div>
//   );
  
//   // Safely access nested arrays
//   const certifications = additionalInfo?.certifications || [];
//   const awards = additionalInfo?.awards || [];
//   const languages = additionalInfo?.languages || [];
//   const references = additionalInfo?.references || [];
//   const technicalSkills = skills?.technical || [];
//   const softSkills = skills?.soft || [];

//   return (
//     <TemplateWrapper fontSettings={fontSettings}>
//         <div className="max-w-7xl mx-auto">
        
//         {/* Header Section: Full-width Dark Slate Bar */}
//         <header className="bg-slate-800 text-white pt-6 pb-4 px-10">
//           <h1 className="text-4xl font-extrabold mb-1 tracking-tight">{personalInfo.fullName}</h1>
//           <h2 className="text-lg font-light text-cyan-300 mb-4 tracking-wide">
//             {experience && experience.length > 0 ? experience[0].position : 'Professional Title'}
//           </h2>
          
//           {/* Contact Information Bar */}
//           <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-300">
//             {personalInfo.email && (
//               <span className="flex items-center gap-1">
//                 <Mail className="w-3 h-3 text-cyan-500" />
//                 {personalInfo.email}
//               </span>
//             )}
//             {personalInfo.phone && (
//               <span className="flex items-center gap-1">
//                 <Phone className="w-3 h-3 text-cyan-500" />
//                 {personalInfo.phone}
//               </span>
//             )}
//             {personalInfo.location && (
//               <span className="flex items-center gap-1">
//                 <MapPin className="w-3 h-3 text-cyan-500" />
//                 {personalInfo.location}
//               </span>
//             )}
//             {personalInfo.linkedin && (
//               <span className="flex items-center gap-1">
//                 <Linkedin className="w-3 h-3 text-cyan-500" />
//                 {personalInfo.linkedin}
//               </span>
//             )}
//             {personalInfo.portfolio && (
//               <span className="flex items-center gap-1">
//                 <Globe className="w-3 h-3 text-cyan-500" />
//                 {personalInfo.portfolio}
//               </span>
//             )}
//           </div>
//         </header>

//         {/* Main Content Area */}
//         <div className="px-10 py-6 space-y-6">
          
//           {/* Professional Summary */}
//           {personalInfo.summary && (
//             <section>
//               <MainSectionTitle icon={Zap} title="Summary" />
//               <p className="text-gray-700 leading-relaxed text-xs">{personalInfo.summary}</p>
//             </section>
//           )}
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
//             {/* Experience (Takes more space) - Colspan 2 */}
//             <section className="col-span-3">
//               <MainSectionTitle icon={Briefcase} title="Professional Experience" />
//               <div className="space-y-4">
//                 {experience && experience.length > 0 && experience.map((exp) => (
//                   <div key={exp.id} className="grid grid-cols-12 gap-2 pb-2 border-b border-gray-100 last:border-b-0">
//                     <div className="col-span-9">
//                       <h3 className="text-sm font-bold text-gray-900">{exp.position} at {exp.company}</h3>
//                       <p className="text-xs font-medium text-cyan-600 mb-1">
//                         {exp.location}
//                       </p>
                      
//                         {exp.bulletPoints && exp.bulletPoints.length > 0 && (
//                         <ul className="list-none space-y-1 mt-2">
//                           {exp.bulletPoints
//                             .filter((p) => p.trim())
//                             .map((point, idx) => (
//                               <li
//                                 key={idx}
//                                 className="flex items-start gap-2 text-sm text-gray-700"
//                               >
//                                 <span className="text-blue-600 mt-1 shrink">
//                                   •
//                                 </span>
//                                 <span className="leading-relaxed">{point}</span>
//                               </li>
//                             ))}
//                         </ul>
//                       )}


//                       {/* <p className="text-xs text-gray-700 leading-snug">{exp.description}</p> */}
//                     </div>
//                     <div className="col-span-3 text-right text-xs font-medium text-gray-500 pt-1">
//                       {formatDate(exp.startDate, exp.endDate)}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </section>
            
//             {/* Education (Small block) - Colspan 3 (Full width) */}
//             <section className="col-span-3">
//               <MainSectionTitle icon={GraduationCap} title="Education" />
//               <div className="flex flex-wrap gap-x-8 gap-y-3">
//                 {education && education.length > 0 && education.map((edu) => (
//                   <div key={edu.id} className="w-full md:w-[48%]">
//                     <h3 className="text-sm font-bold text-gray-900">{edu.degree} in {edu.field}</h3>
//                     <p className="text-xs font-medium text-cyan-600">{edu.institution} | {edu.location}</p>
//                     {edu.gpa && (
//                        <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </section>
            
//             {/* Projects (Small block) - Colspan 3 (Full width) */}
//             {projects && projects.length > 0 && (
//               <section className="col-span-3">
//                 <MainSectionTitle icon={Github} title="Key Projects" />
//                 <div className="flex flex-wrap gap-x-8 gap-y-3">
//                   {projects.map((project) => (
//                     <div key={project.id} className="w-full md:w-[48%]">
//                       <h3 className="text-sm font-semibold text-gray-900">{project.name}</h3>
//                       <p className="text-xs text-gray-700 mb-1">{project.description}</p>
//                       {project.technologies && (
//                           <p className="text-xs text-gray-500 italic">
//                               **Tech:** {project.technologies.split(',').slice(0, 3).join(', ')}...
//                           </p>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             )}

//           </div>
//         </div>
        
//         {/* Footer Section: 3-Column Compact Grid */}
//         <footer className="px-10 py-6 bg-slate-50 border-t border-gray-200">
//             <MainSectionTitle icon={Code} title="Supplementary Details" />
//             <div className="grid grid-cols-3 gap-6 text-xs">
                
//                 {/* 1. Skills */}
//                 <div>
//                     <h3 className="font-bold text-gray-800 mb-2 border-b border-gray-200 pb-1">Technical Skills</h3>
//                     <div className="flex flex-wrap gap-1">
//                       {technicalSkills.map((item, i) => (
//                         <span key={i} className="text-[10px] bg-cyan-100 text-cyan-800 px-2 py-0.5 rounded-sm">
//                           {item.value}
//                         </span>
//                       ))}
//                     </div>
//                     {softSkills.length > 0 && (
//                         <div className="mt-3">
//                            <h3 className="font-bold text-gray-800 mb-1">Soft Skills</h3>
//                            <p className="text-gray-600">{softSkills.slice(0, 4).join(' • ')}...</p>
//                         </div>
//                     )}
//                 </div>

//                 {/* 2. Certifications & Awards */}
//                 <div className="space-y-4">
//                     {certifications.length > 0 && (
//                         <div>
//                             <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-1 border-b border-gray-200 pb-1">
//                                 <ShieldCheck className="w-3 h-3 text-cyan-600" /> Certifications
//                             </h3>
//                             <ul className="space-y-1">
//                                 {certifications.slice(0, 3).map((cert, index) => (
//                                     <li key={index} className="text-gray-700">
//                                         <span className="font-semibold">{cert.name}</span> ({new Date(cert.date).getFullYear()})
//                                     </li>
//                                 ))}
//                             </ul>
//                         </div>
//                     )}
//                     {awards.length > 0 && (
//                         <div>
//                             <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-1 border-b border-gray-200 pb-1">
//                                 <Zap className="w-3 h-3 text-cyan-600" /> Awards
//                             </h3>
//                             <ul className="space-y-1">
//                                 {awards.slice(0, 2).map((award, index) => (
//                                     <li key={index} className="text-gray-700">
//                                         {award.title} ({new Date(award.date).getFullYear()})
//                                     </li>
//                                 ))}
//                             </ul>
//                         </div>
//                     )}
//                 </div>

//                 {/* 3. Languages & References */}
//                 <div className="space-y-4">
//                     {languages.length > 0 && (
//                         <div>
//                             <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-1 border-b border-gray-200 pb-1">
//                                 <List className="w-3 h-3 text-cyan-600" /> Languages
//                             </h3>
//                             <div className="space-y-1">
//                                 {languages.map((lang, index) => (
//                                     <p key={index} className="flex justify-between text-gray-700">
//                                         <span>{lang.name}</span>
//                                         <span className="text-cyan-600 font-medium">{lang.proficiency.slice(0, 4)}</span>
//                                     </p>
//                                 ))}
//                             </div>
//                         </div>
//                     )}
//                     {references.length > 0 && (
//                         <div>
//                             <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-1 border-b border-gray-200 pb-1">References</h3>
//                             <p className="text-gray-700">References available upon request.</p>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </footer>

//       </div>
//       </TemplateWrapper>
//     // <div
//     //   className="bg-white font-sans min-h-screen shadow-2xl"
//     //   // Standard A4 dimensions with reduced padding for density
//     //   style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: '', height: '11in' }}
//     // >
    
//     // </div>
//   );
// };

// export default ModernCompact;


import TemplateWrapper, { useTemplateFontSettings } from '@/hooks/TemplateWrapper';
import { Mail, Phone, MapPin, Linkedin, Globe, Briefcase, GraduationCap, Code, ShieldCheck, Github, Zap, List, Trophy, Users } from 'lucide-react';

const ModernCompact = ({ data, scale = 1 }) => {
  const { personalInfo, experience, education, skills, projects, additionalInfo, fontSettings } = data;
  const { fontSizes } = useTemplateFontSettings(fontSettings);

  const formatDate = (start, end) => {
    if (!start && !end) return "";
    const startYear = start ? new Date(start).getFullYear() : '';
    const endText = end && end.toLowerCase() !== 'present' ? new Date(end).getFullYear() : 'Present';
    return startYear ? `${startYear} / ${endText}` : endText;
  };

  const MainSectionTitle = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-3 text-lg font-bold text-gray-800 mb-3 border-b-2 border-cyan-500 pb-1">
      <Icon className="w-4 h-4 text-cyan-600" />
      <span className="uppercase tracking-widest text-sm">{title}</span>
    </div>
  );

  // Data processing to handle the specific skill object array structure
  const certifications = additionalInfo?.certifications || [];
  const awards = additionalInfo?.awards || [];
  const languages = additionalInfo?.languages || [];
  const references = additionalInfo?.references || [];
  const technicalSkills = skills?.technical || [];
  const softSkills = skills?.soft || [];

  return (
    <TemplateWrapper fontSettings={fontSettings}>
      <div className="max-w-7xl mx-auto bg-white" style={{ transform: `scale(${scale})`, transformOrigin: "top center" }}>
        
        {/* Header Section */}
        <header className="bg-slate-800 text-white pt-6 pb-4 px-10">
          <h1 className="text-4xl font-extrabold mb-1 tracking-tight">{personalInfo.fullName}</h1>
          <h2 className="text-lg font-light text-cyan-300 mb-4 tracking-wide uppercase">
            {experience && experience.length > 0 ? experience[0].position : 'Full-Stack Developer'}
          </h2>
          
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-300">
            {personalInfo.email && (
              <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-cyan-500" />{personalInfo.email}</span>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-cyan-500" />{personalInfo.phone}</span>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-cyan-500" />{personalInfo.location}</span>
            )}
            {personalInfo.linkedin && (
              <span className="flex items-center gap-1"><Linkedin className="w-3 h-3 text-cyan-500" />LinkedIn</span>
            )}
            {personalInfo.portfolio && (
              <span className="flex items-center gap-1"><Globe className="w-3 h-3 text-cyan-500" />Portfolio</span>
            )}
          </div>
        </header>

        <div className="px-10 py-6 space-y-6">
          {/* Professional Summary */}
          {personalInfo.summary && (
            <section>
              <MainSectionTitle icon={Zap} title="Summary" />
              <p className="text-gray-700 leading-relaxed text-xs text-justify">{personalInfo.summary}</p>
            </section>
          )}
          
          {/* Experience - Full Width Implementation */}
          <section>
            <MainSectionTitle icon={Briefcase} title="Professional Experience" />
            <div className="space-y-6">
              {experience?.map((exp) => (
                <div key={exp.id} className="pb-2">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-sm font-bold text-gray-900">{exp.position} at {exp.company}</h3>
                    <span className="text-xs font-bold text-gray-500">
                      {formatDate(exp.startDate, exp.endDate)}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-cyan-600 mb-2">{exp.location}</p>
                  
                  {exp.bulletPoints && (
                    <ul className="list-none space-y-1.5 w-full">
                      {exp.bulletPoints.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-gray-700 w-full">
                          <span className="text-cyan-600 font-bold">•</span>
                          <span className="leading-normal w-full">{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Education & Projects Grid */}
          <div className="grid grid-cols-2 gap-8">
            <section>
              <MainSectionTitle icon={GraduationCap} title="Education" />
              {education?.map((edu) => (
                <div key={edu.id} className="mb-3">
                  <h3 className="text-sm font-bold text-gray-900">{edu.degree} - {edu.field}</h3>
                  <p className="text-xs font-medium text-cyan-600">{edu.institution}</p>
                  <p className="text-[10px] text-gray-500 italic">{formatDate(edu.startDate, edu.endDate)} | GPA: {edu.gpa}</p>
                </div>
              ))}
            </section>

            <section>
              <MainSectionTitle icon={Github} title="Projects" />
              {projects?.map((project) => (
                <div key={project.id} className="mb-3">
                  <h3 className="text-sm font-bold text-gray-900">{project.name}</h3>
                  <p className="text-[11px] text-gray-700 leading-snug">{project.description}</p>
                  {project.technologies && (
                    <p className="text-[10px] text-cyan-700 font-medium mt-1">Tech: {project.technologies}</p>
                  )}
                </div>
              ))}
            </section>
          </div>
        </div>
        
        {/* Footer Section: Technical Info */}
        <footer className="px-10 py-6 bg-slate-50 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-8">
                
                {/* 1. Skills Column */}
                <div>
                    <h3 className="text-xs font-bold text-gray-800 mb-2 uppercase border-b border-gray-300 pb-1 flex items-center gap-1">
                      <Code className="w-3 h-3 text-cyan-600"/> Skills
                    </h3>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {technicalSkills.map((item, i) => (
                        <span key={i} className="text-[9px] font-bold bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded">
                          {item.value}
                        </span>
                      ))}
                    </div>
                    <p className="text-[10px] text-gray-600">
                      <strong>Soft Skills:</strong> {softSkills.map(s => s.value).join(' • ')}
                    </p>
                </div>

                {/* 2. Certs & Awards Column */}
                <div className="space-y-4" style={{ fontSize: fontSizes.xs }}>
                    <div>
                        <h3 className="font-bold text-gray-800 mb-2 uppercase border-b border-gray-300 pb-1 flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-cyan-600" /> Certifications
                        </h3>
                        {certifications.map((cert, index) => (
                            <div key={index} className="text-gray-700 mb-1">
                                <p className="font-bold">{cert.name}</p>
                                <p className="text-gray-500">{cert.issuer} ({cert.date})</p>
                            </div>
                        ))}
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 mb-2 uppercase border-b border-gray-300 pb-1 flex items-center gap-1">
                            <Trophy className="w-3 h-3 text-cyan-600" /> Awards
                        </h3>
                        {awards.map((award, index) => (
                          <>
                            <p key={index} className="text-gray-700">
                                <strong>{award.title}</strong> — {award.issuer}
                            </p>
                            <p>{award.description}</p>
                            </>
                        ))}
                    </div>
                </div>

                {/* 3. Languages & References Column */}
                <div className="space-y-4">
                    <div>
                        <h3 className="text-xs font-bold text-gray-800 mb-2 uppercase border-b border-gray-300 pb-1 flex items-center gap-1">
                            <List className="w-3 h-3 text-cyan-600" /> Languages
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {languages.map((lang, index) => (
                              <span key={index} className="text-[10px] text-gray-700">
                                  {lang.name} <span className="text-cyan-600 font-bold">({lang.proficiency})</span>
                              </span>
                          ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xs font-bold text-gray-800 mb-2 uppercase border-b border-gray-300 pb-1 flex items-center gap-1">
                            <Users className="w-3 h-3 text-cyan-600" /> References
                        </h3>
                        {references.map((ref, index) => (
                          <div key={index} className="text-[9px] text-gray-600">
                            <p className="font-bold text-gray-800">{ref.name}</p>
                            <p>{ref.position} @ {ref.company}</p>
                          </div>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
      </div>
    </TemplateWrapper>
  );
};

export default ModernCompact;
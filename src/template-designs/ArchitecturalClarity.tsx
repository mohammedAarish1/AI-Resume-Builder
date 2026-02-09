import TemplateWrapper, {
  useTemplateFontSettings,
} from "@/hooks/TemplateWrapper";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  Briefcase,
  GraduationCap,
  Code,
  ShieldCheck,
  Github,
  Zap,
  List,
  GraduationCapIcon,
  Award,
  GamepadDirectional,
} from "lucide-react";

// Define the component
const ArchitecturalClarity = ({ data, scale = 1 }) => {
  console.log("archi data", data);
  // Destructuring to access top-level and nested data easily
  const {
    personalInfo,
    experience,
    education,
    skills,
    projects,
    additionalInfo,
    fontSettings,
  } = data;
  const { fontSizes, fontClassName, fontFamilyCSS } =
    useTemplateFontSettings(fontSettings);
  // Helper function to format date range
  const formatDate = (start, end) => {
    const startMonth = start
      ? new Date(start).toLocaleDateString("en-US", { month: "short" })
      : "";
    const startYear = start
      ? new Date(start).toLocaleDateString("en-US", { year: "numeric" })
      : "";
    const endText =
      end && end.toLowerCase() !== "present"
        ? new Date(end).toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
          })
        : "Present";

    // Format: Month YYYY — Month YYYY (or Present)
    return `${startMonth} ${startYear} — ${endText}`;
  };

  // Title for main sections in the Right Column
  const MainSectionTitle = ({ title }) => (
    <h2 className="text-lg font-extrabold text-gray-900 mb-3 uppercase tracking-widest border-b-2 border-red-600 pb-1">
      {title}
    </h2>
  );

  // Title for sections in the Left Column
  const SideSectionTitle = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-2 text-sm font-extrabold text-white mb-3 uppercase tracking-wider border-b border-gray-700 pb-1">
      <Icon className="w-4 h-4 text-red-400" />
      {title}
    </div>
  );

  // Safely access nested arrays
  const certifications = additionalInfo?.certifications || [];
  const languages = additionalInfo?.languages || [];
  const technicalSkills = skills?.technical || [];
  const softSkills = skills?.soft || [];
  const awards = additionalInfo?.awards || [];
  const hobbies = additionalInfo?.hobbies || [];
  const references = additionalInfo?.references || [];

  return (
    <TemplateWrapper fontSettings={fontSettings}>
      <div className="flex max-w-5xl mx-auto shadow-2xl">
        {/* Left Column (Metadata Panel) - 35% - Navy Background */}
        <div className=" w-[35%] bg-slate-900 text-white p-6 space-y-6">
          {/* Contact Information */}
          <div className="pt-2">
            <h1
              className="font-extrabold text-white mb-0.5"
              style={{ fontSize: fontSizes["3xl"] }}
            >
              {personalInfo.fullName}
            </h1>
            <h2
              className="font-light text-red-400 mb-4 tracking-wider"
              style={{ fontSize: fontSizes.sm }}
            >
              {experience && experience.length > 0
                ? experience[0].position
                : "Professional Developer"}
            </h2>

            <div
              className="space-y-2 text-gray-300"
              style={{ fontSize: fontSizes.xs }}
            >
              {personalInfo.phone && (
                <p className="flex items-center gap-2">
                  <Phone className="w-3 h-3 text-red-400" />
                  <span>{personalInfo.phone}</span>
                </p>
              )}
              {personalInfo.email && (
                <p className="flex items-center gap-2">
                  <Mail className="w-3 h-3 text-red-400" />
                  <span>{personalInfo.email}</span>
                </p>
              )}
              {personalInfo.location && (
                <p className="flex items-center gap-2">
                  <MapPin className="w-3 h-3 text-red-400" />
                  <span>{personalInfo.location}</span>
                </p>
              )}
              {personalInfo.linkedin && (
                <p className="flex items-center gap-2 truncate">
                  <Linkedin className="w-3 h-3 text-red-400" />
                  <span>
                    {personalInfo.linkedin
                      .replace("www.", "")
                      .replace("linkedin.com/in/", "in/")}
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Skills */}
          {technicalSkills.length > 0 && (
            <div className="pt-4 border-t border-gray-700">
              <SideSectionTitle icon={Code} title="Technical Skills" />
              <div className="flex flex-wrap gap-1.5">
                {technicalSkills.map((t, i) => (
                  <span
                    key={i}
                    className="text-[10px] bg-red-600/90 text-white px-2 py-0.5 rounded shadow-sm"
                  >
                    {t.value}
                  </span>
                ))}
              </div>
            </div>
          )}
          {softSkills.length > 0 && (
            <div className="pt-4 border-t border-gray-700">
              <SideSectionTitle icon={GraduationCapIcon} title="Soft Skills" />
              <div className="flex flex-wrap gap-1.5">
                {softSkills.map((t, i) => (
                  <span
                    key={i}
                    className="text-[10px] bg-red-600/90 text-white px-2 py-0.5 rounded shadow-sm"
                  >
                    {t.value}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <div className="pt-4 border-t border-gray-700">
              <SideSectionTitle icon={GraduationCap} title="Education" />
              <div className="space-y-3" style={{ fontSize: fontSizes.xs }}>
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-gray-100">
                      {edu.degree} {edu.field && `in ${edu.field}`}
                    </h3>
                    <p className="text-red-400 font-medium">
                      {edu.institution}
                    </p>
                    <p className="text-gray-400">
                      {edu.location} | {formatDate(edu.startDate, edu.endDate)}
                    </p>
                    {edu.gpa && <p className="text-gray-400">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications & Awards */}
          {(certifications.length > 0 || awards.length > 0) && (
            <div className="pt-4 border-t border-gray-700">
              <SideSectionTitle icon={ShieldCheck} title="Certifications" />
              <div className="space-y-3" style={{ fontSize: fontSizes.xs }}>
                {certifications.slice(0, 3).map((cert, index) => (
                  <div key={index}>
                    <h4 className="font-semibold text-gray-200">{cert.name}</h4>
                    <p className="text-red-400">
                      {cert.issuer} ({new Date(cert.date).getFullYear()})
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Awards  */}
          {awards.length > 0 && (
            <div className="pt-4 border-t border-gray-700">
              <SideSectionTitle icon={Award} title="Awards" />
              <div className="space-y-3" style={{ fontSize: fontSizes.xs }}>
                {awards.slice(0, 3).map((a, index) => (
                  <div key={index}>
                    <h4 className="font-semibold text-gray-200">{a.title}</h4>
                    <p className="text-red-400">
                      {a.issuer} ({new Date(a.date).getFullYear()})
                    </p>
                    <p>{a.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* hobbies  */}

          {hobbies.length > 0 && (
            <div className="pt-4 border-t border-gray-700">
              <SideSectionTitle icon={GamepadDirectional} title="Hobbies" />
              <div
                className="space-y-1 text-gray-300"
                style={{ fontSize: fontSizes.xs }}
              >
                {hobbies.map((hobby, index) => (
                  <span>
                    {hobby.value} {index < 1 && "|"}{" "}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div className="pt-4 border-t border-gray-700">
              <SideSectionTitle icon={List} title="Languages" />
              <div
                className="space-y-1 text-gray-300"
                style={{ fontSize: fontSizes.xs }}
              >
                {languages.map((lang, index) => (
                  <div key={index} className="flex justify-between">
                    <span>{lang.name}</span>
                    <span className="text-red-400">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

{/* reference  */}
           {references.length > 0 && (
            <div className="pt-4 border-t border-gray-700">
              <SideSectionTitle icon={GamepadDirectional} title="References" />
              <div
                className="space-y-1 text-gray-300"
                style={{ fontSize: fontSizes.xs }}
              >
                {references.map((r, index) => (
                 <>
                  <div>
                    {r.name} <span className="text-gray-400"  style={{ fontSize: fontSizes.xxs }}>({r.position})</span>
                  </div>
                  <div>
                    {r.company}
                  </div>
                  <div>
                    {r.phone} | {r.email}
                  </div>
                 </>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column (Achievements) - 65% - Light Background */}
        <div className="w-[65%] p-8 space-y-7">
          {/* Summary */}
          {personalInfo.summary && (
            <section className="mb-6">
              <MainSectionTitle title="Profile Summary" />
              <p
                className="text-gray-700 leading-relaxed"
                style={{ fontSize: fontSizes.sm }}
              >
                {personalInfo.summary}
              </p>
            </section>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <section>
              <MainSectionTitle title="Key Projects" />
              <div className="space-y-4">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="p-3 bg-gray-50 border-l-2 border-red-200 hover:border-red-500 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h3
                        className=" font-bold text-gray-900"
                        style={{ fontSize: fontSizes.sm }}
                      >
                        {project.name}
                      </h3>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className=" font-medium text-red-600 hover:text-red-800 underline flex-shrink-0"
                          style={{ fontSize: fontSizes.xs }}
                        >
                          View Link
                        </a>
                      )}
                    </div>
                    <p
                      className="text-gray-700 mb-1"
                      style={{ fontSize: fontSizes.xs }}
                    >
                      {project.description}
                    </p>
                    {project.technologies && (
                      <p  style={{ fontSize: fontSizes.xxs }} className=" text-gray-500 italic">
                        Tech: {project.technologies}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <section className="mb-6">
              <MainSectionTitle title="Professional Experience" />
              <div className="space-y-5">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-center mb-1">
                      <h3
                        className="font-bold text-gray-900"
                        style={{ fontSize: fontSizes.md }}
                      >
                        {exp.position} at {exp.company}
                      </h3>
                      <span
                        className="font-medium text-red-600 flex-shrink-0"
                        style={{ fontSize: fontSizes.xs }}
                      >
                        {formatDate(exp.startDate, exp.endDate)}
                      </span>
                    </div>
                    <p
                      className="font-medium text-gray-600 mb-2"
                      style={{ fontSize: fontSizes.xs }}
                    >
                      {exp.location}
                    </p>

                    {/* Use bullet points for high-impact achievements */}
                    {exp.bulletPoints && exp.bulletPoints.length > 0 ? (
                      <ul
                        className="list-disc ml-4 text-gray-700 space-y-1"
                        style={{ fontSize: fontSizes.sm }}
                      >
                        {exp.bulletPoints.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    ) : (
                      <p
                        className="text-gray-700"
                        style={{ fontSize: fontSizes.sm }}
                      >
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </TemplateWrapper>
    // <div
    //   className="bg-white font-sans min-h-screen shadow-2xl"
    //   // Standard A4 dimensions with compact styling
    //   style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: '', height: '11in' }}
    // >

    // </div>
  );
};

export default ArchitecturalClarity;

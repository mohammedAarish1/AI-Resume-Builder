import TemplateWrapper, { useTemplateFontSettings } from "@/hooks/TemplateWrapper";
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
} from "lucide-react";

// Define the component
const ModernistDataPanel = ({ data, scale = 1 }) => {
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
    const startYear = start ? new Date(start).getFullYear() : "";
    const endText =
      end && end.toLowerCase() !== "present"
        ? new Date(end).getFullYear()
        : "Present";
    return startYear ? `${startYear} — ${endText}` : endText;
  };

  // Title for main sections in the left column
  const MainSectionTitle = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4 border-b-2 border-orange-500 pb-1">
      <Icon className="w-5 h-5 text-orange-600" />
      <span className="uppercase tracking-wide">{title}</span>
    </div>
  );

  // Title for sub-sections in the right column
  const SideSectionTitle = ({ title }) => (
    <h3 className="text-md font-extrabold text-white mb-3 uppercase tracking-wider border-b border-gray-600 pb-1">
      {title}
    </h3>
  );

  // Safely access nested arrays
  const certifications = additionalInfo?.certifications || [];
  const awards = additionalInfo?.awards || [];
  const languages = additionalInfo?.languages || [];
  const technicalSkills = skills?.technical || [];

  return (
    <TemplateWrapper fontSettings={fontSettings}>
      <div className="flex max-w-5xl mx-auto">
        {/* Left Column (Main Content) - 70% */}
        <div className="w-[70%] p-10 space-y-8">
          {/* Header Section */}
          <header className="pb-4 mb-4 border-b-4 border-orange-500">
            <h1 className="font-extrabold text-gray-900 mb-1 tracking-tighter" style={{ fontSize: fontSizes["3xl"] }}>
              {personalInfo.fullName}
            </h1>
            <h2 className="text-xl font-light text-gray-600 tracking-wider">
              {experience && experience.length > 0
                ? experience[0].position
                : "Full-Stack Developer"}
            </h2>
          </header>

          {/* Summary */}
          {personalInfo.summary && (
            <section>
              <MainSectionTitle icon={Zap} title="Professional Summary" />
              <p className="text-gray-700 leading-relaxed text-sm">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <section>
              <MainSectionTitle icon={Briefcase} title="Experience" />
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div
                    key={exp.id}
                    className="relative pl-4 border-l-2 border-orange-200"
                  >
                    <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 bg-orange-500 rounded-full"></div>{" "}
                    {/* Accent Dot */}
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-bold text-gray-900">
                        {exp.position} - {exp.company}
                      </h3>
                      <span className="text-sm font-medium text-gray-500 flex-shrink-0">
                        {formatDate(exp.startDate, exp.endDate)}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-gray-600 mb-2">
                      {exp.location}
                    </p>
                    {/* Use bullet points for ATS and readability */}
                    {exp.bulletPoints && exp.bulletPoints.length > 0 ? (
                      <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
                        {exp.bulletPoints.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-gray-700">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <section>
              <MainSectionTitle icon={Github} title="Key Projects" />
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-md font-bold text-gray-900">
                        {project.name}
                      </h3>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-orange-600 hover:text-orange-700 underline flex-shrink-0"
                        >
                          View Project
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 mb-1">
                      {project.description}
                    </p>
                    {project.technologies && (
                      <p className="text-xs text-gray-500 italic">
                        **Tech Stack:** {project.technologies}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <section>
              <MainSectionTitle icon={GraduationCap} title="Education" />
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-md font-bold text-gray-900">
                        {edu.degree} {edu.field && `in ${edu.field}`}
                      </h3>
                      <span className="text-sm font-medium text-gray-500 flex-shrink-0">
                        {formatDate(edu.startDate, edu.endDate)}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-orange-600">
                      {edu.institution} {edu.location && `| ${edu.location}`}
                    </p>
                    {edu.gpa && (
                      <p className="text-xs text-gray-600 mt-1">
                        GPA: {edu.gpa}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column (Data Panel) - 30% - Dark background for contrast */}
        <div className="w-[30%] bg-gray-900 text-white p-8 space-y-8 min-h-full">
          {/* Contact Information (Detailed) */}
          <div className="border-b border-gray-700 pb-6">
            <SideSectionTitle title="Contact" />
            <div className="space-y-3 text-sm text-gray-300">
              {personalInfo.phone && (
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-orange-400" />
                  <span>{personalInfo.phone}</span>
                </p>
              )}
              {personalInfo.email && (
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-orange-400" />
                  <span>{personalInfo.email}</span>
                </p>
              )}
              {personalInfo.linkedin && (
                <p className="flex items-center gap-3 truncate">
                  <Linkedin className="w-4 h-4 text-orange-400" />
                  <span className="hover:text-orange-300 transition">
                    {personalInfo.linkedin
                      .replace("www.", "")
                      .replace("linkedin.com/in/", "in/")}
                  </span>
                </p>
              )}
              {personalInfo.portfolio && (
                <p className="flex items-center gap-3 truncate">
                  <Globe className="w-4 h-4 text-orange-400" />
                  <span className="hover:text-orange-300 transition">
                    {personalInfo.portfolio}
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Technical Skills */}
          {technicalSkills.length > 0 && (
            <div className="border-b border-gray-700 pb-6">
              <SideSectionTitle title="Technical Skills" />
              <div className="flex flex-wrap gap-2">
                {technicalSkills.map((item, i) => (
                  <span
                    key={i}
                    className="text-xs bg-orange-600 text-white px-3 py-1 rounded-sm shadow-md"
                  >
                    {item.value}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Certifications & Awards */}
          {(certifications.length > 0 || awards.length > 0) && (
            <div className="border-b border-gray-700 pb-6 space-y-4">
              <SideSectionTitle title="Credentials" />

              {/* Certifications */}
              {certifications.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-orange-400 mb-1 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> CERTIFICATES
                  </h4>
                  <ul className="space-y-2 text-xs text-gray-300">
                    {certifications.map((cert, index) => (
                      <li key={index}>
                        <span className="font-semibold">{cert.name}</span> (
                        {new Date(cert.date).getFullYear()})
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Awards */}
              {awards.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-orange-400 mb-1 flex items-center gap-1">
                    AWARDS
                  </h4>
                  <ul className="space-y-2 text-xs text-gray-300">
                    {awards.map((award, index) => (
                      <li key={index}>
                        <span className="font-semibold">{award.title}</span> (
                        {new Date(award.date).getFullYear()})
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div>
              <SideSectionTitle title="Languages" />
              <div className="space-y-2 text-sm">
                {languages.map((lang, index) => (
                  <div
                    key={index}
                    className="flex justify-between text-gray-300"
                  >
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-orange-400">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default ModernistDataPanel;

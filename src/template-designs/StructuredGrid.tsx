import TemplateWrapper, { useTemplateFontSettings } from "@/hooks/TemplateWrapper";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Briefcase,
  GraduationCap,
  Code,
  Zap,
  ShieldCheck,
  Github,
  Users,
  CalendarDays,
  ScrollText,
} from "lucide-react";

// Define the component
const StructuredGrid = ({ data, scale = 1 }) => {
  // Destructuring to access top-level and nested data easily
  const {
    personalInfo,
    experience,
    education,
    skills,
    projects,
    additionalInfo,
    fontSettings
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

  const SectionTitle = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-3 font-bold text-gray-800 mb-4 border-b-2 border-green-500 pb-2"  style={{ fontSize: fontSizes["xl"] }}>
      <Icon className="w-5 h-5 text-green-600" />
      <span className="uppercase tracking-widest">{title}</span>
    </div>
  );

  // Safely access nested arrays
  const certifications = additionalInfo?.certifications || [];
  const awards = additionalInfo?.awards || [];
  const languages = additionalInfo?.languages || [];
  const references = additionalInfo?.references || [];
  const technicalSkills = skills?.technical || [];
  const softSkills = skills?.soft || [];

  return (
    // <div
    //   className="bg-gray-50 font-sans min-h-screen shadow-2xl"
    //   // Standard A4 dimensions
    //   style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: '8.5in', height: '11in' }}
    // >
    <TemplateWrapper fontSettings={fontSettings} >
 <div className="max-w-6xl mx-auto py-10 px-12">
      {/* Header Section: Minimalist Top Block */}
        <header className="pb-6 mb-8 border-b border-gray-300">
          <h1 className="font-extrabold text-gray-900 mb-1"  style={{ fontSize: fontSizes["4xl"] }}>
            {personalInfo.fullName}
          </h1>
          <h2 className="font-medium text-green-700 mb-4 tracking-wide"  style={{ fontSize: fontSizes["xl"] }}>
            {experience && experience.length > 0
              ? experience[0].position
              : "Professional Profile"}
          </h2>

          {/* Contact Information */}
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-gray-600"  style={{ fontSize: fontSizes["sm"] }}>
            {personalInfo.email && (
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-gray-500" />
                {personalInfo.email}
              </span>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-gray-500" />
                {personalInfo.phone}
              </span>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-gray-500" />
                {personalInfo.location}
              </span>
            )}
            {personalInfo.linkedin && (
              <span className="flex items-center gap-1">
                <Linkedin className="w-3 h-3 text-gray-500" />
                {personalInfo.linkedin}
              </span>
            )}
          </div>
        </header>

        {/* Professional Summary */}
        {personalInfo.summary && (
          <section className="mb-8">
            <SectionTitle icon={ScrollText} title="Professional Summary" />
            <p className="text-gray-700 leading-relaxed"  style={{ fontSize: fontSizes["sm"] }}>
              {personalInfo.summary}
            </p>
          </section>
        )}

        {/* Main Content (Experience & Education) */}
        <div className="grid grid-cols-1 gap-10">
          {/* Experience */}
          {experience && experience.length > 0 && (
            <section>
              <SectionTitle icon={Briefcase} title="Professional Experience" />
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div
                    key={exp.id}
                    className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-gray-900"  style={{ fontSize: fontSizes["lg"] }}>
                        {exp.position}
                      </h3>
                      <span className="font-medium text-gray-500 flex items-center gap-1 shrink-0"  style={{ fontSize: fontSizes["sm"] }}>
                        <CalendarDays className="w-4 h-4" />{" "}
                        {formatDate(exp.startDate, exp.endDate)}
                      </span>
                    </div>
                    <p className="font-semibold text-green-600 mb-2"  style={{ fontSize: fontSizes["sm"] }}>
                      {exp.company} {exp.location && `| ${exp.location}`}
                    </p>
                    {/* <p className="text-sm text-gray-700 leading-relaxed">
                      {exp.description}
                    </p> */}
                     {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                        <ul className="list-none space-y-1 mt-2">
                          {exp.bulletPoints
                            .filter((p) => p.trim())
                            .map((point, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-gray-700"  style={{ fontSize: fontSizes["sm"] }}
                              >
                                <span className="text-blue-600 mt-1 shrink">
                                  •
                                </span>
                                <span className="leading-relaxed">{point}</span>
                              </li>
                            ))}
                        </ul>
                      )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects Column - 2 */}
          {projects && projects.length > 0 && (
            <section className="space-y-6">
              <SectionTitle icon={Github} title="Key Projects" />
              <div className="space-y-5">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="p-3 border-l-4 border-gray-200 hover:border-green-500 transition-colors"
                  >
                    <h3 className=" font-semibold text-gray-900"  style={{ fontSize: fontSizes["md"] }}>
                      {project.name}
                    </h3>
                    <p className=" text-gray-600 mb-2"  style={{ fontSize: fontSizes["xs"] }}>
                      {project.description}
                    </p>
                    {project.technologies && (
                      <p className=" text-gray-500 italic"  style={{ fontSize: fontSizes["xs"] }}>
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
              <SectionTitle icon={GraduationCap} title="Education" />
              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-gray-900"  style={{ fontSize: fontSizes["lg"] }}>
                        {edu.degree} in {edu.field}
                      </h3>
                      <span className=" font-medium text-gray-500 flex items-center gap-1 flex-shrink-0"  style={{ fontSize: fontSizes["sm"] }}>
                        <CalendarDays className="w-4 h-4" />{" "}
                        {formatDate(edu.startDate, edu.endDate)}
                      </span>
                    </div>
                    <p className=" font-semibold text-green-600"  style={{ fontSize: fontSizes["sm"] }}>
                      {edu.institution} {edu.location && `| ${edu.location}`}
                    </p>
                    {edu.gpa && (
                      <p className=" text-gray-600 mt-1"  style={{ fontSize: fontSizes["xs"] }}>
                        GPA: {edu.gpa}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Skills, Projects, and Supplementary Info (Side-by-Side) */}
        <div className="grid grid-cols-2 gap-10 mt-28 avoid-break">
          {/* Skills Column - 1 */}
          <div className="col-span-2 space-y-6">
            <SectionTitle icon={Code} title="Skills Matrix" />

            {/* Technical Skills */}
            {technicalSkills.length > 0 && (
              <div>
                <h3 className=" font-bold text-gray-800 mb-2"  style={{ fontSize: fontSizes["sm"] }}>
                  Technical Expertise
                </h3>
                <div className="flex flex-wrap gap-2">
                  {technicalSkills.map((item, i) => (
                    <span
                      key={i}
                      className=" bg-green-100 text-green-800 px-3 py-1 rounded-sm shadow-xs border border-green-200"  style={{ fontSize: fontSizes["xs"] }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Soft Skills */}
            {softSkills.length > 0 && (
              <div className="mt-4">
                <h3 className=" font-bold text-gray-800 mb-2"  style={{ fontSize: fontSizes["sm"] }}>
                  Soft Skills
                </h3>
                <ul className="list-disc ml-5 text-gray-700 space-y-1"  style={{ fontSize: fontSizes["sm"] }}>
                  {softSkills.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Languages */}
            {languages.length > 0 && (
              <div className="mt-6 pt-4 border-t border-gray-200">
                <h3 className=" font-bold text-gray-800 mb-2"  style={{ fontSize: fontSizes["sm"] }}>
                  Languages
                </h3>
                <div className="space-y-1"  style={{ fontSize: fontSizes["sm"] }}>
                  {languages.map((lang, index) => (
                    <p
                      key={index}
                      className="flex justify-between text-gray-700"
                    >
                      <span>{lang.name}</span>
                      <span className="text-green-600 font-medium">
                        {lang.proficiency}
                      </span>
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Certifications/Awards Column - 3 */}
          <div className="col-span-2 space-y-6">
            {/* Certifications */}
            {certifications.length > 0 && (
              <section>
                <SectionTitle icon={ShieldCheck} title="Certifications" />
                <div className="space-y-3"  style={{ fontSize: fontSizes["sm"] }}>
                  {certifications.map((cert, index) => (
                    <div
                      key={index}
                      className="border-l-4 border-green-100 pl-3"
                    >
                      <h3 className="font-semibold text-gray-800">
                        {cert.name}
                      </h3>
                      <p className=" text-green-600"  style={{ fontSize: fontSizes["xs"] }}>
                        {cert.issuer} • {new Date(cert.date).getFullYear()}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Awards */}
            {awards.length > 0 && (
              <section>
                <SectionTitle icon={Zap} title="Awards & Honors" />
                <div className="space-y-3 "  style={{ fontSize: fontSizes["sm"] }}>
                  {awards.map((award, index) => (
                    <div
                      key={index}
                      className="border-l-4 border-green-100 pl-3"
                    >
                      <h3 className="font-semibold text-gray-800">
                        {award.title}
                      </h3>
                      <p className=" text-green-600"  style={{ fontSize: fontSizes["xs"] }}>
                        {award.issuer} • {new Date(award.date).getFullYear()}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* References */}
        {references.length > 0 && (
          <section className="mt-10 pt-6 border-t border-gray-300">
            <h2 className=" font-bold text-gray-800 mb-4 flex items-center gap-2"  style={{ fontSize: fontSizes["lg"] }}>
              <Users className="w-5 h-5 text-green-600" />
              REFERENCES
            </h2>
            <div className="grid grid-cols-1 gap-6 "  style={{ fontSize: fontSizes["sm"] }}>
              {references.map((ref, index) => (
                <div
                  key={index}
                  className="p-3 bg-white rounded-lg border border-gray-200 shadow-sm"
                >
                  <h3 className="font-bold text-gray-900">{ref.name}</h3>
                  <p className=" text-green-600"  style={{ fontSize: fontSizes["xs"] }} >
                    {ref.position} at {ref.company}
                  </p>
                  <p className=" text-gray-500 mt-1"  style={{ fontSize: fontSizes["xs"] }}>{ref.email}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </TemplateWrapper>
    // <div
    //   className="bg-gray-50 font-sans min-h-screen shadow-2xl"
    //   //non Standard A4 dimensions
    //   style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
    // >
     
    // </div>
  );
};

export default StructuredGrid;

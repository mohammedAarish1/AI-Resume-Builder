import TemplateWrapper from "@/hooks/TemplateWrapper";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  Code,
  Zap,
  BookOpen,
  ChevronRight,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  Github,
} from "lucide-react";

// Define the component and accept 'data' and 'scale' as props
const AsymmetricModern = ({ data, scale = 1 }) => {
  const {
    personalInfo,
    experience,
    projects,
    education,
    skills,
    additionalInfo,
    fontSettings
  } = data;
  const {awards,certifications,languages,hobbies,references}=additionalInfo
  console.log("additionalInfo", additionalInfo);
  // Helper function to format date range
  const formatDate = (start, end) => {
    const startYear = start ? new Date(start).getFullYear() : "";
    const endText =
      end && end.toLowerCase() !== "present"
        ? new Date(end).getFullYear()
        : "Present";
    return startYear ? `${startYear} - ${endText}` : endText;
  };

  const SectionTitle = ({ icon: Icon, title, isSidebar = false }) => (
    <h2
      className={`flex items-center gap-2 font-serif ${
        isSidebar
          ? "text-lg text-white mb-4"
          : "text-2xl font-bold text-gray-800 mb-6"
      }`}
    >
      <Icon
        className={`w-5 h-5 ${isSidebar ? "text-teal-300" : "text-teal-600"}`}
      />
      <span className="uppercase tracking-wide">{title}</span>
    </h2>
  );

  return (
    <TemplateWrapper fontSettings={fontSettings} >
 <div className="flex h-full">
        {/* Left Column (Sidebar) - 30% */}
        <div className="w-[30%] bg-gray-900 text-white p-8 space-y-8">
          {/* Contact Information */}
          <div className="border-b border-gray-700 pb-6">
            <SectionTitle icon={BookOpen} title="Contact" isSidebar />
            <div className="space-y-3 text-sm">
              {personalInfo.phone && (
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-teal-400" />
                  <span>{personalInfo.phone}</span>
                </p>
              )}
              {personalInfo.email && (
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-teal-400" />
                  <span>{personalInfo.email}</span>
                </p>
              )}
              {personalInfo.location && (
                <p className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-teal-400" />
                  <span>{personalInfo.location}</span>
                </p>
              )}
              {personalInfo.linkedin && (
                <p className="flex items-center gap-3 truncate">
                  <Linkedin className="w-4 h-4 text-teal-400" />
                  <a
                    href={`https://${personalInfo.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-teal-300 transition"
                  >
                    {personalInfo.linkedin}
                  </a>
                </p>
              )}
              {personalInfo.website && (
                <p className="flex items-center gap-3 truncate">
                  <Globe className="w-4 h-4 text-teal-400" />
                  <a
                    href={`https://${personalInfo.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-teal-300 transition"
                  >
                    {personalInfo.website}
                  </a>
                </p>
              )}
            </div>
          </div>



          {/* Skills */}
          {skills &&
            (skills.technical.length > 0 || skills.soft.length > 0) && (
              <div className="border-b border-gray-700 pb-6">
                <SectionTitle icon={Code} title="Skills" isSidebar />
                <div>
                  <h3 className="text-sm font-semibold text-teal-400 mb-1">
                    Technical
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.technical.map((item, i) => (
                      <span
                        key={i}
                        className="text-xs bg-teal-600 text-white px-3 py-1 rounded-full shadow-md"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-teal-400 mb-1">
                    Soft
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.soft.map((item, i) => (
                      <span
                        key={i}
                        className="text-xs bg-teal-600 text-white px-3 py-1 rounded-full shadow-md"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
{/* Certifications - ADDED THIS SECTION */}
          {certifications.length > 0 && (
            <div className="border-b border-gray-700 pb-6">
              <SectionTitle icon={ShieldCheck} title="Certifications" isSidebar />
              <div className="space-y-4 text-sm">
                {certifications.map((cert, index) => (
                  <div key={index}>
                    <h3 className="font-semibold text-gray-100">{cert.name}</h3>
                    <p className="text-xs text-teal-300">
                      {cert.issuer} • {new Date(cert.date).getFullYear()}
                    </p>
                    {cert.credentialId && (
                      <p className="text-xs text-gray-400 mt-1">ID: {cert.credentialId}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        

          {/* Awards/Certifications */}
          {awards && awards.length > 0 && (
            <div className="border-b border-gray-700 pb-6">
              <SectionTitle icon={Zap} title="Awards" isSidebar />
              <div className="space-y-4 text-sm">
                {awards.map((award, index) => (
                  <div key={index}>
                    <h3 className="font-semibold text-gray-100">
                      {award.name}
                    </h3>
                    <p className="text-xs text-teal-300">
                      {award.issuer} • {new Date(award.date).getFullYear()}
                    </p>
                    {award.description && (
                      <p className="text-xs text-gray-400 mt-1">
                        {award.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages && languages.length > 0 && (
            <div>
              <SectionTitle icon={ChevronRight} title="Languages" isSidebar />
              <div className="space-y-2 text-sm">
                {languages.map((lang, index) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-gray-200">{lang.name}</span>
                    <span className="text-teal-400 font-medium">
                      {lang.proficiency}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column (Main Content) - 70% */}
        <div className="w-[70%] p-10 space-y-10">
          {/* Header */}
          <header className="pb-4 border-b-4 border-teal-600">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-1">
              {personalInfo.fullName}
            </h1>
            <h2 className="text-xl font-light text-gray-600 tracking-wider">
              {experience && experience.length > 0
                ? experience[0].title
                : "Aspiring Professional"}
            </h2>
          </header>

          {/* Summary */}
          {personalInfo.summary && (
            <section>
              <SectionTitle icon={Zap} title="Professional Summary" />
              <p className="text-gray-700 leading-relaxed text-sm">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <section>
              <SectionTitle icon={Briefcase} title="Experience" />
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div
                    key={exp.id}
                    className="relative pl-6 border-l-2 border-gray-200"
                  >
                    <div className="absolute left-[-6px] top-0 w-3 h-3 bg-teal-600 rounded-full"></div>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {exp.title}
                      </h3>
                      <span className="text-sm font-medium text-gray-500 flex-shrink-0">
                        {formatDate(exp.startDate, exp.endDate)}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-teal-600 mb-2">
                      {exp.company} {exp.location && `• ${exp.location}`}
                    </p>
                    {/* Assuming description is markdown or simply bullet points formatted as a string */}
                    {/* <div
                      className="prose prose-sm max-w-none text-gray-700"
                      dangerouslySetInnerHTML={{ __html: exp.description }}
                    /> */}
                     {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                        <ul className="list-none space-y-1 mt-2">
                          {exp.bulletPoints
                            .filter((p) => p.trim())
                            .map((point, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-sm text-gray-700"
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

{/* Projects - ADDED THIS SECTION */}
          {projects && projects.length > 0 && (
            <section>
              <SectionTitle icon={Github} title="Key Projects" />
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                      {project.link && (
                          <a href={`https://${project.link}`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-teal-600 hover:text-teal-700 flex items-center gap-1">
                              View Project <ChevronRight className="w-3 h-3"/>
                          </a>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{project.description}</p>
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
              <SectionTitle icon={GraduationCap} title="Education" />
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {edu.degree}
                      </h3>
                      <span className="text-sm font-medium text-gray-500 flex-shrink-0">
                        {formatDate(edu.startDate, edu.endDate)}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-teal-600">
                      {edu.institution} {edu.location && `• ${edu.location}`}
                    </p>
                    {edu.description && (
                      <p className="text-sm text-gray-600 mt-1">
                        {edu.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Hobbies (If needed, keep it simple and professional) */}
          {hobbies && hobbies.length > 0 && (
            <section>
              <SectionTitle icon={ChevronRight} title="Interests" />
              <p className="text-sm text-gray-700">
                {hobbies.map((h) => h.value).join(" • ")}
              </p>
            </section>
          )}

          {/* References */}
          {references &&
            references.length > 0 && (
              <section className="mt-8 avoid-break pt-6 border-t border-gray-200">
                <SectionTitle icon={BookOpen} title="References" />
                <div className="grid grid-cols-2 gap-4">
                  {references.map((ref, index) => (
                    <div key={index} className="p-3 bg-gray-100 rounded-lg">
                      <h3 className="font-bold text-gray-800">{ref.name}</h3>
                      <p className="text-xs text-teal-600">
                        {ref.position} at {ref.company}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{ref.email}</p>
                      <p className="text-xs text-gray-500">{ref.phone}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
        </div>
      </div>
    </TemplateWrapper>
   
  );
};

export default AsymmetricModern;

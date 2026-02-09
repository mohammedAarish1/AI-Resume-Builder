import TemplateWrapper from '@/hooks/TemplateWrapper';
import { Mail, Phone, MapPin, Linkedin, Globe, Briefcase, GraduationCap, Code, Zap, ShieldCheck, Github, BookOpen } from 'lucide-react';

// Define the component
const ExecutiveGradient = ({ data, scale = 1 }) => {
  
  // Destructuring to access top-level and nested data easily
  const { personalInfo, experience, education, skills, projects, additionalInfo ,fontSettings} = data;

  // Helper function to format date range
  const formatDate = (start, end) => {
    const startYear = start ? new Date(start).getFullYear() : '';
    const endText = end && end.toLowerCase() !== 'present' ? 'Present' : new Date(end).getFullYear();
    return startYear ? `${startYear} — ${endText}` : endText;
  };

  const SectionTitle = ({ icon: Icon, title }) => (
    <h2 className="flex items-center gap-3 text-2xl font-bold text-indigo-900 mb-6 border-b-4 border-yellow-500 pb-2">
      <Icon className="w-6 h-6 text-yellow-500" />
      <span className="uppercase tracking-widest">{title}</span>
    </h2>
  );
  
  // Safely access nested arrays
  const certifications = additionalInfo?.certifications || [];
  const awards = additionalInfo?.awards || [];
  const languages = additionalInfo?.languages || [];
  const references = additionalInfo?.references || [];

  return (
    <TemplateWrapper fontSettings={fontSettings}>
  <div className="max-w-5xl mx-auto">
        
        {/* Header Section: Gradient Background */}
        <header className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-indigo-900 text-white pt-12 pb-8 px-12 shadow-lg">
          <h1 className="text-5xl font-extrabold mb-1 tracking-tight">{personalInfo.fullName}</h1>
          <h2 className="text-xl font-light text-yellow-300 mb-6 tracking-wide">
            {experience && experience.length > 0 ? experience[0].position : 'Professional Title'}
          </h2>
          
          {/* Contact Information Bar */}
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-indigo-200">
            {personalInfo.email && (
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-yellow-500" />
                {personalInfo.email}
              </span>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-yellow-500" />
                {personalInfo.phone}
              </span>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-500" />
                {personalInfo.location}
              </span>
            )}
            {personalInfo.linkedin && (
              <span className="flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-yellow-500" />
                {personalInfo.linkedin}
              </span>
            )}
          </div>
        </header>

        {/* Main Content Area */}
        <div className="p-12 space-y-10">
          
          {/* Professional Summary */}
          {personalInfo.summary && (
            <section>
              <SectionTitle icon={Zap} title="Summary" />
              <p className="text-gray-700 leading-relaxed text-base">{personalInfo.summary}</p>
            </section>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <section>
              <SectionTitle icon={Briefcase} title="Experience" />
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div key={exp.id} className="grid grid-cols-4 gap-4">
                    <div className="col-span-1 text-sm font-medium text-gray-500 pt-1">
                      {formatDate(exp.startDate, exp.endDate)}
                    </div>
                    <div className="col-span-3 border-l-2 border-yellow-500 pl-4">
                      <h3 className="text-xl font-bold text-indigo-900">{exp.position}</h3>
                      <p className="text-base font-semibold text-gray-700 mb-2">
                        {exp.company} • {exp.location}
                      </p>
                      {/* <p className="prose prose-sm max-w-none text-gray-700">{exp.description}</p> */}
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
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <section>
              <SectionTitle icon={Github} title="Key Projects" />
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {project.name}
                        {project.link && (
                            <a href={`https://${project.link}`} target="_blank" rel="noopener noreferrer" className="ml-3 text-sm font-medium text-yellow-600 hover:text-yellow-700 underline">
                                ({project.link.split('/')[0]})
                            </a>
                        )}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{project.description}</p>
                    {project.technologies && (
                        <p className="text-xs text-gray-500">
                            **Tech Stack:** <span className="font-medium">{project.technologies}</span>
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
                  <div key={edu.id} className="grid grid-cols-4 gap-4">
                    <div className="col-span-1 text-sm font-medium text-gray-500 pt-1">
                      {formatDate(edu.startDate, edu.endDate)}
                    </div>
                    <div className="col-span-3 border-l-2 border-yellow-500 pl-4">
                      <h3 className="text-xl font-bold text-indigo-900">{edu.degree} in {edu.field}</h3>
                      <p className="text-base font-semibold text-gray-700 mb-1">
                        {edu.institution} • {edu.location}
                      </p>
                      {edu.gpa && (
                         <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills, Certifications, Awards, Languages - Grouped as Supplementary */}
          <section className="pt-6">
              <SectionTitle icon={Code} title="Skills & Credentials" />

              <div className="grid grid-cols-3 gap-8 text-sm">
                
                {/* Technical Skills */}
                {skills && skills.technical?.length > 0 && (
                  <div>
                    <h3 className="font-bold text-indigo-900 mb-3 border-b border-gray-200 pb-1">Technical Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {skills.technical.map((item, i) => (
                        <span key={i} className="text-xs bg-indigo-50 text-indigo-800 px-3 py-1 rounded-full shadow-sm border border-indigo-200">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Certifications */}
                {certifications.length > 0 && (
                  <div>
                    <h3 className="font-bold text-indigo-900 mb-3 border-b border-gray-200 pb-1 flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-yellow-500" /> Certifications
                    </h3>
                    <ul className="space-y-2">
                      {certifications.map((cert, index) => (
                        <li key={index} className="text-gray-700">
                          <span className="font-semibold">{cert.name}</span>, {cert.issuer} ({new Date(cert.date).getFullYear()})
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {/* Awards & Languages */}
                {(awards.length > 0 || languages.length > 0) && (
                    <div className="space-y-4">
                        {awards.length > 0 && (
                           <div>
                              <h3 className="font-bold text-indigo-900 mb-3 border-b border-gray-200 pb-1 flex items-center gap-1">
                                <Zap className="w-4 h-4 text-yellow-500" /> Awards
                              </h3>
                              <ul className="space-y-1">
                                {awards.map((award, index) => (
                                  <li key={index} className="text-gray-700">
                                    <span className="font-semibold">{award.title}</span>, {award.issuer}
                                  </li>
                                ))}
                              </ul>
                           </div>
                        )}
                        {languages.length > 0 && (
                            <div>
                                <h3 className="font-bold text-indigo-900 mb-3 border-b border-gray-200 pb-1 flex items-center gap-1">
                                    Languages
                                </h3>
                                <div className="space-y-1">
                                    {languages.map((lang, index) => (
                                        <p key={index} className="text-gray-700">
                                            {lang.name} <span className="text-xs text-gray-500">({lang.proficiency})</span>
                                        </p>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
              </div>
          </section>
          
          {/* References */}
          {references.length > 0 && (
            <section className="pt-6 border-t border-gray-200">
              <h2 className="text-xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-yellow-500"/>
                REFERENCES
              </h2>
              <div className="grid grid-cols-3 gap-6">
                {references.map((ref, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <h3 className="font-bold text-gray-800">{ref.name}</h3>
                    <p className="text-sm text-indigo-600">{ref.position}</p>
                    <p className="text-xs text-gray-600">{ref.company}</p>
                    <p className="text-xs text-gray-500 mt-2">{ref.email}</p>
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

export default ExecutiveGradient;
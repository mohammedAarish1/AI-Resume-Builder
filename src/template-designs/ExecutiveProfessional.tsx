import { Mail, Phone, MapPin, Linkedin, Globe, Briefcase, GraduationCap, Award, Code, Languages, Heart, Users } from 'lucide-react';

const ExecutiveProfessional = ({ data: resumeData, scale = 1 }) => {
  return (
    <div
      className="bg-white min-h-screen"
      style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
    >
      <div className="flex max-w-5xl mx-auto shadow-2xl">
        {/* Left Sidebar - 35% */}
        <div className="w-[35%] bg-gradient-to-b from-indigo-900 via-purple-900 to-indigo-800 text-white p-8">
          {/* Profile Section */}
          <div className="mb-8">
            <div className="w-32 h-32 bg-white rounded-full mx-auto mb-6 flex items-center justify-center">
              <span className="text-5xl font-bold text-indigo-900">
                {resumeData.personalInfo.fullName.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-center mb-2">
              {resumeData.personalInfo.fullName}
            </h1>
          </div>

          {/* Contact Information */}
          <div className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4 pb-2 border-b border-white/30">
              Contact
            </h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-sm break-all">{resumeData.personalInfo.email}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{resumeData.personalInfo.phone}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{resumeData.personalInfo.location}</span>
              </div>
              {resumeData.personalInfo.linkedin && (
                <div className="flex items-start gap-3">
                  <Linkedin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm break-all">{resumeData.personalInfo.linkedin}</span>
                </div>
              )}
              {resumeData.personalInfo.portfolio && (
                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm break-all">{resumeData.personalInfo.portfolio}</span>
                </div>
              )}
            </div>
          </div>

          {/* Skills */}
          {resumeData.skills && (resumeData.skills.technical.length > 0 || resumeData.skills.soft.length > 0) && (
            <div className="mb-8">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-4 pb-2 border-b border-white/30">
                Skills
              </h2>
              
              {resumeData.skills.technical.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-xs font-semibold mb-3 text-purple-200">TECHNICAL</h3>
                  <div className="space-y-2">
                    {resumeData.skills.technical.map((skill, index) => (
                      <div key={index}>
                        <div className="flex justify-between text-xs mb-1">
                          <span>{skill}</span>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-1.5">
                          <div className="bg-gradient-to-r from-purple-400 to-pink-400 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {resumeData.skills.soft.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold mb-3 text-purple-200">SOFT SKILLS</h3>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.soft.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-white/10 backdrop-blur-sm rounded text-xs border border-white/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Education */}
          {resumeData.education && resumeData.education.length > 0 && (
            <div className="mb-8">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-4 pb-2 border-b border-white/30 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                Education
              </h2>
              {resumeData.education.map((edu, index) => (
                <div key={index} className="mb-4">
                  <h3 className="font-bold text-sm">{edu.degree}</h3>
                  <p className="text-xs text-purple-200">{edu.field}</p>
                  <p className="text-xs text-purple-300 mt-1">{edu.institution}</p>
                  <p className="text-xs text-purple-400 mt-1">
                    {edu.startDate} - {edu.endDate}
                  </p>
                  {edu.gpa && (
                    <p className="text-xs text-purple-200 mt-1">GPA: {edu.gpa}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Languages */}
          {resumeData.additionalInfo?.languages && resumeData.additionalInfo.languages.length > 0 && (
            <div className="mb-8">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-4 pb-2 border-b border-white/30 flex items-center gap-2">
                <Languages className="w-4 h-4" />
                Languages
              </h2>
              <div className="space-y-3">
                {resumeData.additionalInfo.languages.map((lang, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-xs mb-1">
                      <span>{lang.name}</span>
                      <span className="text-purple-300">{lang.proficiency}</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-1">
                      <div 
                        className="bg-gradient-to-r from-purple-400 to-pink-400 h-1 rounded-full" 
                        style={{ 
                          width: lang.proficiency === 'Native' || lang.proficiency === 'Fluent' ? '100%' : 
                                 lang.proficiency === 'Professional' ? '75%' : 
                                 lang.proficiency === 'Intermediate' ? '50%' : '25%' 
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hobbies */}
          {resumeData.additionalInfo?.hobbies && resumeData.additionalInfo.hobbies.length > 0 && (
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider mb-4 pb-2 border-b border-white/30 flex items-center gap-2">
                <Heart className="w-4 h-4" />
                Interests
              </h2>
              <div className="flex flex-wrap gap-2">
                {resumeData.additionalInfo.hobbies.map((hobby, index) => (
                  <span
                    key={index}
                    className="text-xs px-2 py-1 bg-white/10 rounded border border-white/20"
                  >
                    {hobby.value}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Content - 65% */}
        <div className="w-[65%] bg-white p-12">
          {/* Professional Summary */}
          {resumeData.personalInfo.summary && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-indigo-900 mb-4 pb-2 border-b-4 border-indigo-900">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-gray-700 leading-relaxed text-justify">
                {resumeData.personalInfo.summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {resumeData.experience && resumeData.experience.length > 0 && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-indigo-900 mb-6 pb-2 border-b-4 border-indigo-900 flex items-center gap-2">
                <Briefcase className="w-6 h-6" />
                EXPERIENCE
              </h2>
              <div className="space-y-6">
                {resumeData.experience.map((exp, idx) => (
                  <div key={exp.id} className="relative pl-6 border-l-2 border-indigo-200">
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-600 rounded-full border-4 border-white"></div>
                    
                    <div className="mb-2">
                      <h3 className="text-lg font-bold text-gray-900">
                        {exp.position}
                      </h3>
                      <div className="flex justify-between items-start">
                        <p className="text-indigo-600 font-bold">
                          {exp.company} | {exp.location}
                        </p>
                        <span className="text-sm text-gray-500 italic">
                          {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                        </span>
                      </div>
                    </div>
                    
                    {/* <p className="text-gray-700 leading-relaxed text-sm">
                      {exp.description}
                    </p> */}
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

          {/* Projects */}
          {resumeData.projects && resumeData.projects.length > 0 && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-indigo-900 mb-6 pb-2 border-b-4 border-indigo-900 flex items-center gap-2">
                <Code className="w-6 h-6" />
                KEY PROJECTS
              </h2>
              <div className="space-y-4">
                {resumeData.projects.map((project) => (
                  <div key={project.id} className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 border-l-4 border-indigo-600">
                    <h3 className="font-bold text-gray-900 mb-1">
                      {project.name}
                    </h3>
                    <p className="text-xs text-indigo-600 font-semibold mb-2">
                      🔧 {project.technologies}
                    </p>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {project.description}
                    </p>
                    {project.link && (
                      <p className="text-xs text-indigo-500 mt-2">🔗 {project.link}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          {resumeData.additionalInfo?.certifications && resumeData.additionalInfo.certifications.length > 0 && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-indigo-900 mb-6 pb-2 border-b-4 border-indigo-900 flex items-center gap-2">
                <Award className="w-6 h-6" />
                CERTIFICATIONS
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {resumeData.additionalInfo.certifications.map((cert, index) => (
                  <div key={index} className="bg-amber-50 p-3 rounded-lg border-l-2 border-amber-500">
                    <h3 className="font-bold text-gray-900 text-sm">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-indigo-600">{cert.issuer}</p>
                    <p className="text-xs text-gray-500 mt-1">{cert.date}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Awards */}
          {resumeData.additionalInfo?.awards && resumeData.additionalInfo.awards.length > 0 && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-indigo-900 mb-6 pb-2 border-b-4 border-indigo-900">
                AWARDS & ACHIEVEMENTS
              </h2>
              <div className="space-y-3">
                {resumeData.additionalInfo.awards.map((award, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm">
                        {award.title}
                      </h3>
                      <p className="text-xs text-gray-600">
                        {award.issuer} • {award.date}
                      </p>
                      {award.description && (
                        <p className="text-xs text-gray-700 mt-1">
                          {award.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* References */}
          {resumeData.additionalInfo?.references && resumeData.additionalInfo.references.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-indigo-900 mb-6 pb-2 border-b-4 border-indigo-900 flex items-center gap-2">
                <Users className="w-6 h-6" />
                REFERENCES
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {resumeData.additionalInfo.references.map((ref, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900">{ref.name}</h3>
                    <p className="text-sm text-indigo-600">
                      {ref.position}
                    </p>
                    <p className="text-xs text-gray-600">{ref.company}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {ref.email}<br />{ref.phone}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExecutiveProfessional;
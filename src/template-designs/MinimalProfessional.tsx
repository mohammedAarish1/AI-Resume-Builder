import { Mail, Phone, MapPin, Linkedin, Globe,  Award, Briefcase, GraduationCap,  Code2, MessageSquare, Star  } from 'lucide-react';


const MinimalProfessional = ({ data, scale = 1 }) => {
  return (
    <div
      className="bg-white min-h-screen"
      style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
    >
     
      <div className="max-w-4xl mx-auto">
        {/* Sidebar + Main Content Layout */}
        <div className="flex min-h-screen">
          {/* Left Sidebar - Dark Theme */}
          <div className="w-80 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white p-8 flex flex-col">
            {/* Profile Section */}
            <div className="mb-8">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-xl">
                <span className="text-5xl font-bold">
                  {data?.personalInfo?.fullName?.split(' ').map(n => n[0]).join('') || 'AM'}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-center mb-1">
                {data?.personalInfo?.fullName || 'Your Name'}
              </h1>
              <p className="text-center text-blue-300 text-sm font-light">
                {data?.experience?.[0]?.position || 'Professional Title'}
              </p>
            </div>

            {/* Contact Info */}
            <div className="mb-8 space-y-3">
              <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-4 font-semibold">Contact</h3>
              <div className="flex items-start gap-3 group">
                <Mail className="w-4 h-4 mt-0.5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                <span className="text-sm text-gray-300 break-all">{data?.personalInfo?.email}</span>
              </div>
              <div className="flex items-start gap-3 group">
                <Phone className="w-4 h-4 mt-0.5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                <span className="text-sm text-gray-300">{data?.personalInfo?.phone}</span>
              </div>
              <div className="flex items-start gap-3 group">
                <MapPin className="w-4 h-4 mt-0.5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                <span className="text-sm text-gray-300">{data?.personalInfo?.location}</span>
              </div>
              {data?.personalInfo?.linkedin && (
                <div className="flex items-start gap-3 group">
                  <Linkedin className="w-4 h-4 mt-0.5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  <span className="text-sm text-gray-300 break-all">{data.personalInfo.linkedin}</span>
                </div>
              )}
              {data?.personalInfo?.portfolio && (
                <div className="flex items-start gap-3 group">
                  <Globe className="w-4 h-4 mt-0.5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  <span className="text-sm text-gray-300 break-all">{data.personalInfo.portfolio}</span>
                </div>
              )}
            </div>

            {/* Skills Section */}
            {data?.skills && (
              <>
                {data.skills.technical?.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-4 font-semibold flex items-center gap-2">
                      <Code2 className="w-4 h-4" />
                      Technical Skills
                    </h3>
                    <div className="space-y-2">
                      {data.skills.technical.map((skill, index) => (
                        <div key={index}>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm text-gray-200">{skill.value}</span>
                          </div>
                          <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                              style={{ width: `${85 + (index % 3) * 5}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {data.skills.soft?.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-4 font-semibold flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Soft Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {data.skills.soft.map((skill, index) => (
                        <span
                          key={index}
                          className="text-xs px-3 py-1 bg-gray-700 text-gray-200 rounded-full border border-gray-600"
                        >
                          {skill.value}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Languages */}
            {data?.additionalInfo?.languages && data.additionalInfo.languages.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-4 font-semibold">Languages</h3>
                <div className="space-y-2">
                  {data.additionalInfo.languages.map((lang, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-sm text-gray-200">{lang.name}</span>
                      <span className="text-xs text-blue-300">{lang.proficiency}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Hobbies */}
            {data?.additionalInfo?.hobbies && data.additionalInfo.hobbies.length > 0 && (
              <div className="mt-auto">
                <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-4 font-semibold">Interests</h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {data.additionalInfo.hobbies.map(h => h.value).join(' • ')}
                </p>
              </div>
            )}
          </div>

          {/* Right Content Area - Light Theme */}
          <div className="flex-1 p-12 bg-gray-50">
            {/* Professional Summary */}
            {data?.personalInfo?.summary && (
              <section className="mb-10">
                <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
                  <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-3 font-semibold">About Me</h2>
                  <p className="text-gray-700 leading-relaxed">
                    {data.personalInfo.summary}
                  </p>
                </div>
              </section>
            )}

            {/* Experience */}
            {data?.experience && data.experience.length > 0 && (
              <section className="mb-10">
                <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-6 font-semibold flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-blue-500" />
                  Work Experience
                </h2>
                <div className="space-y-6">
                  {data.experience.map((exp) => (
                    <div key={exp.id} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-gray-800 mb-1">
                            {exp.position}
                          </h3>
                          <p className="text-blue-600 font-semibold">
                            {exp.company}
                          </p>
                        </div>
                        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full whitespace-nowrap">
                          {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                        </span>
                      </div>
                      {/* <p className="text-gray-600 leading-relaxed">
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

            {/* Education */}
            {data?.education && data.education.length > 0 && (
              <section className="mb-10">
                <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-6 font-semibold flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-blue-500" />
                  Education
                </h2>
                <div className="space-y-4">
                  {data.education.map((edu) => (
                    <div key={edu.id} className="bg-white p-6 rounded-lg shadow-sm">
                      <h3 className="text-lg font-bold text-gray-800">
                        {edu.degree} in {edu.field}
                      </h3>
                      <p className="text-blue-600 font-semibold mb-2">{edu.institution}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{edu.startDate} - {edu.endDate}</span>
                        {edu.gpa && (
                          <>
                            <span>•</span>
                            <span className="font-semibold">GPA: {edu.gpa}</span>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {data?.projects && data.projects.length > 0 && (
              <section className="mb-10">
                <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-6 font-semibold flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-blue-500" />
                  Projects
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  {data.projects.map((project) => (
                    <div key={project.id} className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-100">
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        {project.name}
                      </h3>
                      <p className="text-xs text-blue-600 font-semibold mb-3 uppercase tracking-wide">
                        {project.technologies}
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Certifications */}
            {data?.additionalInfo?.certifications && data.additionalInfo.certifications.length > 0 && (
              <section className="mb-10">
                <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-6 font-semibold flex items-center gap-2">
                  <Award className="w-5 h-5 text-blue-500" />
                  Certifications
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {data.additionalInfo.certifications.map((cert, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg shadow-sm border-t-2 border-blue-500">
                      <h3 className="font-bold text-gray-800 mb-1">
                        {cert.name}
                      </h3>
                      <p className="text-sm text-blue-600">{cert.issuer}</p>
                      <p className="text-xs text-gray-500 mt-1">{cert.date}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Awards */}
            {data?.additionalInfo?.awards && data.additionalInfo.awards.length > 0 && (
              <section className="mb-10">
                <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-6 font-semibold flex items-center gap-2">
                  <Star className="w-5 h-5 text-blue-500" />
                  Awards & Recognition
                </h2>
                <div className="space-y-4">
                  {data.additionalInfo.awards.map((award, index) => (
                    <div key={index} className="bg-gradient-to-r from-amber-50 to-yellow-50 p-5 rounded-lg border-l-4 border-amber-400">
                      <h3 className="font-bold text-gray-800 text-lg mb-1">
                        {award.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {award.issuer} • {award.date}
                      </p>
                      {award.description && (
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {award.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* References */}
            {data?.additionalInfo?.references && data.additionalInfo.references.length > 0 && (
              <section>
                <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-6 font-semibold">References</h2>
                <div className="grid grid-cols-1 gap-4">
                  {data.additionalInfo.references.map((ref, index) => (
                    <div key={index} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
                      <h3 className="font-bold text-gray-800">{ref.name}</h3>
                      <p className="text-sm text-blue-600 mb-2">
                        {ref.position} at {ref.company}
                      </p>
                      <p className="text-sm text-gray-600">
                        {ref.email} • {ref.phone}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MinimalProfessional;
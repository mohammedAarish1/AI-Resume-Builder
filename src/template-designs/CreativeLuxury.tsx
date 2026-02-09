import { Mail, Phone, MapPin, Linkedin, Globe, ChevronRight, Sparkles, Trophy, BookOpen, Zap, Target } from 'lucide-react';


const CreativeLuxury = ({ data, scale = 1 }) => {
  return (
    <div
      className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen"
      style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative bg-white/95 backdrop-blur-lg  shadow-2xl overflow-hidden">
          {/* Header with Angled Design */}
          <div className="relative h-64 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 overflow-hidden">
            {/* Geometric Patterns */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 border-8 border-white rounded-full -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 border-8 border-white rounded-full -ml-48 -mb-48"></div>
            </div>
            
            {/* Angled Bottom Edge */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-white" style={{ clipPath: 'polygon(0 50%, 100% 0, 100% 100%, 0 100%)' }}></div>
            
            <div className="relative z-10 px-12 py-10">
              <div className="flex items-end justify-between">
                <div className="text-white mb-8">
                  <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold mb-3">
                    {data?.experience?.[0]?.position || 'Professional'}
                  </div>
                  <h1 className="text-5xl font-bold mb-3 tracking-tight">
                    {data?.personalInfo?.fullName || 'Your Name'}
                  </h1>
                  <p className="text-lg text-white/90 max-w-2xl">
                    {data?.personalInfo?.summary?.substring(0, 100) || 'Professional Summary'}...
                  </p>
                </div>
                
                {/* Contact Badges */}
                <div className="space-y-2 mb-8">
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm">
                    <Mail className="w-4 h-4" />
                    <span>{data?.personalInfo?.email}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm">
                    <Phone className="w-4 h-4" />
                    <span>{data?.personalInfo?.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{data?.personalInfo?.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="px-12 py-10 -mt-8">
            {/* Quick Links Bar */}
            <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-6 mb-10 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center flex-wrap gap-4">
                {data?.personalInfo?.linkedin && (
                  <div className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition-colors">
                    <Linkedin className="w-5 h-5" />
                    <span className="text-sm font-medium">{data.personalInfo.linkedin}</span>
                  </div>
                )}
                {data?.personalInfo?.portfolio && (
                  <div className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition-colors">
                    <Globe className="w-5 h-5" />
                    <span className="text-sm font-medium">{data.personalInfo.portfolio}</span>
                  </div>
                )}
                {data?.education?.[0] && (
                  <div className="flex items-center gap-2 text-gray-700">
                    <BookOpen className="w-5 h-5" />
                    <span className="text-sm font-medium">{data.education[0].institution}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Three Column Layout */}
            <div className="grid grid-cols-12 gap-8">
              {/* Left Column - 8 cols */}
              <div className="col-span-8 space-y-8">
                {/* Full Summary */}
                {data?.personalInfo?.summary && (
                  <section>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-800">About Me</h2>
                    </div>
                    <p className="text-gray-600 leading-relaxed pl-13 text-justify">
                      {data.personalInfo.summary}
                    </p>
                  </section>
                )}

                {/* Experience with Timeline */}
                {data?.experience && data.experience.length > 0 && (
                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                        <Target className="w-5 h-5 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-800">Experience</h2>
                    </div>
                    
                    <div className="space-y-6">
                      {data.experience.map((exp, idx) => (
                        <div key={exp.id} className="relative pl-8 pb-8 border-l-2 border-gradient-to-b from-purple-300 to-blue-300">
                          {/* Timeline Dot */}
                          <div className="absolute -left-3 top-0 w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full border-4 border-white shadow-lg"></div>
                          
                          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <h3 className="text-xl font-bold text-gray-800 mb-1">
                                  {exp.position}
                                </h3>
                                <p className="text-purple-600 font-semibold flex items-center gap-2">
                                  <ChevronRight className="w-4 h-4" />
                                  {exp.company}
                                </p>
                              </div>
                              <span className="px-4 py-1.5 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-medium">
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
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Projects Showcase */}
                {data?.projects && data.projects.length > 0 && (
                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-800">Featured Projects</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-4">
                      {data.projects.map((project) => (
                        <div key={project.id} className="group relative bg-gradient-to-br from-purple-50 via-white to-blue-50 rounded-2xl p-6 border-2 border-purple-100 hover:border-purple-300 transition-all hover:shadow-lg overflow-hidden">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-200 to-blue-200 rounded-full opacity-20 -mr-16 -mt-16 group-hover:scale-150 transition-transform"></div>
                          
                          <div className="relative">
                            <h3 className="text-lg font-bold text-gray-800 mb-2">
                              {project.name}
                            </h3>
                            <div className="flex flex-wrap gap-2 mb-3">
                              {project.technologies.split(',').map((tech, idx) => (
                                <span key={idx} className="px-2 py-1 bg-white text-purple-600 rounded-lg text-xs font-medium border border-purple-200">
                                  {tech.trim()}
                                </span>
                              ))}
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed">
                              {project.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {/* Right Sidebar - 4 cols */}
              <div className="col-span-4 space-y-6">
                {/* Skills with Visual Indicators */}
                {data?.skills && (data.skills.technical?.length > 0 || data.skills.soft?.length > 0) && (
                  <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white shadow-xl">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                      Skills
                    </h3>
                    
                    {data.skills.technical?.length > 0 && (
                      <div className="mb-6">
                        <p className="text-xs uppercase tracking-wider text-gray-400 mb-3">Technical</p>
                        <div className="space-y-2">
                          {data.skills.technical.map((skill, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                              <span className="text-sm">{skill.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {data.skills.soft?.length > 0 && (
                      <div>
                        <p className="text-xs uppercase tracking-wider text-gray-400 mb-3">Soft Skills</p>
                        <div className="flex flex-wrap gap-2">
                          {data.skills.soft.map((skill, index) => (
                            <span key={index} className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs">
                              {skill.value}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Education */}
                {data?.education && data.education.length > 0 && (
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Education</h3>
                    {data.education.map((edu) => (
                      <div key={edu.id} className="mb-4 last:mb-0">
                        <h4 className="font-bold text-gray-800 text-sm">
                          {edu.degree}
                        </h4>
                        <p className="text-xs text-gray-600 mb-1">{edu.field}</p>
                        <p className="text-purple-600 font-semibold text-sm">
                          {edu.institution}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {edu.startDate} - {edu.endDate}
                        </p>
                        {edu.gpa && (
                          <p className="text-xs text-gray-600 mt-1">GPA: {edu.gpa}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Certifications */}
                {data?.additionalInfo?.certifications && data.additionalInfo.certifications.length > 0 && (
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-amber-500" />
                      Certifications
                    </h3>
                    <div className="space-y-4">
                      {data.additionalInfo.certifications.map((cert, index) => (
                        <div key={index}>
                          <h4 className="font-bold text-gray-800 text-sm">
                            {cert.name}
                          </h4>
                          <p className="text-xs text-amber-600 font-medium">{cert.issuer}</p>
                          <p className="text-xs text-gray-500">{cert.date}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Awards */}
                {data?.additionalInfo?.awards && data.additionalInfo.awards.length > 0 && (
                  <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-6 border border-yellow-200">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Awards</h3>
                    <div className="space-y-3">
                      {data.additionalInfo.awards.map((award, index) => (
                        <div key={index} className="border-l-2 border-yellow-400 pl-3">
                          <h4 className="font-bold text-gray-800 text-sm">
                            {award.title}
                          </h4>
                          <p className="text-xs text-gray-600">
                            {award.issuer} • {award.date}
                          </p>
                          {award.description && (
                            <p className="text-xs text-gray-600 mt-1">
                              {award.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Languages */}
                {data?.additionalInfo?.languages && data.additionalInfo.languages.length > 0 && (
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Languages</h3>
                    <div className="space-y-2">
                      {data.additionalInfo.languages.map((lang, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm font-semibold text-gray-700">{lang.name}</span>
                          <span className="text-xs px-2 py-1 bg-green-200 text-green-700 rounded-full">
                            {lang.proficiency}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Interests */}
                {data?.additionalInfo?.hobbies && data.additionalInfo.hobbies.length > 0 && (
                  <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border border-pink-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-3">Interests</h3>
                    <div className="flex flex-wrap gap-2">
                      {data.additionalInfo.hobbies.map((hobby, index) => (
                        <span key={index} className="px-3 py-1 bg-white text-pink-600 rounded-full text-xs font-medium border border-pink-200">
                          {hobby.value}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* References Section - Full Width */}
            {data?.additionalInfo?.references && data.additionalInfo.references.length > 0 && (
              <div className="mt-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">References</h2>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  {data.additionalInfo.references.map((ref, index) => (
                    <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                      <h3 className="font-bold text-gray-800 text-lg mb-1">{ref.name}</h3>
                      <p className="text-purple-600 font-semibold text-sm mb-2">
                        {ref.position} at {ref.company}
                      </p>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-600 flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          {ref.email}
                        </p>
                        <p className="text-sm text-gray-600 flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          {ref.phone}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreativeLuxury;
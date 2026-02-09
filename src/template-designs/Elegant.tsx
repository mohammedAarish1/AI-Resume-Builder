import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  Calendar,
  Award,
  Code,
  Heart,
  Languages,
} from "lucide-react";

const Elegant = ({ data: resumeData, scale = 1 }) => {
  return (
    <div
      className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen"
      style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="relative bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 text-white px-12 py-10">
          {/* <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full opacity-10 -mr-32 -mt-32"></div> */}
          {/* <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500 rounded-full opacity-10 -ml-24 -mb-24"></div> */}

          <div className="relative z-10">
            <h1 className="text-5xl font-bold mb-3 tracking-tight">
              {resumeData.personalInfo.fullName}
            </h1>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-slate-200 mt-4">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{resumeData.personalInfo.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="text-sm">{resumeData.personalInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">
                  {resumeData.personalInfo.location}
                </span>
              </div>
            </div>

            {resumeData.personalInfo.linkedin && (
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-slate-200 mt-2">
                <div className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4" />
                  <span className="text-sm">
                    {resumeData.personalInfo.linkedin}
                  </span>
                </div>
                {resumeData.personalInfo.portfolio && (
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    <span className="text-sm">
                      {resumeData.personalInfo.portfolio}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8 px-12 py-10">
          {/* Left Column - Main Content */}
          <div className="col-span-2 space-y-8">
            {/* Professional Summary */}
            {resumeData.personalInfo.summary && (
              <section>
                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></div>
                  Professional Summary
                </h2>
                <p className="text-slate-600 leading-relaxed text-justify">
                  {resumeData.personalInfo.summary}
                </p>
              </section>
            )}

            {/* Experience */}
            {resumeData.experience && resumeData.experience.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></div>
                  Experience
                </h2>
                <div className="space-y-6">
                  {resumeData.experience.map((exp, idx) => (
                    <div
                      key={exp.id}
                      className="relative pl-6 pb-6 border-l-2 border-slate-200 last:pb-0"
                    >
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full border-4 border-white"></div>

                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-slate-800">
                            {exp.position}
                          </h3>
                          <p className="text-blue-600 font-semibold">
                            {exp.company}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500 text-sm">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {exp.startDate} -{" "}
                            {exp.current ? "Present" : exp.endDate}
                          </span>
                        </div>
                      </div>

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

                      {/* <p className="text-slate-600 leading-relaxed text-sm">
                        {exp.description}
                      </p> */}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {resumeData.projects && resumeData.projects.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></div>
                  Featured Projects
                </h2>
                <div className="space-y-4">
                  {resumeData.projects.map((project) => (
                    <div
                      key={project.id}
                      className="bg-slate-50 rounded-lg p-4 border-l-4 border-blue-600"
                    >
                      <h3 className="font-bold text-slate-800 mb-1">
                        {project.name}
                      </h3>
                      <p className="text-xs text-blue-600 font-semibold mb-2 flex items-center gap-2">
                        <Code className="w-3 h-3" />
                        {project.technologies}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            {/* Education */}
            {resumeData.education && resumeData.education.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-slate-200">
                  Education
                </h2>
                {resumeData.education.map((edu) => (
                  <div key={edu.id} className="mb-4">
                    <h3 className="font-bold text-slate-800 text-sm">
                      {edu.degree}
                    </h3>
                    <p className="text-slate-600 text-sm">{edu.field}</p>
                    <p className="text-blue-600 text-sm font-semibold mt-1">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {edu.startDate} - {edu.endDate}
                    </p>
                    {edu.gpa && (
                      <p className="text-xs text-slate-600 mt-1">
                        GPA: {edu.gpa}
                      </p>
                    )}
                  </div>
                ))}
              </section>
            )}

            {/* Skills */}
            {resumeData.skills &&
              (resumeData.skills.technical.length > 0 ||
                resumeData.skills.soft.length > 0) && (
                <section>
                  <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-slate-200">
                    Skills
                  </h2>

                  {resumeData.skills.technical.length > 0 && (
                    <div className="mb-4">
                      <h3 className="text-sm font-bold text-slate-700 mb-2">
                        Technical
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {resumeData.skills.technical.map((skill, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full text-xs font-medium shadow-sm"
                          >
                            {skill.value}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {resumeData.skills.soft.length > 0 && (
                    <div>
                      <h3 className="text-sm font-bold text-slate-700 mb-2">
                        Soft Skills
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {resumeData.skills.soft.map((skill, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-slate-200 text-slate-700 rounded-full text-xs font-medium"
                          >
                            {skill.value}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              )}

            {/* Certifications */}
            {resumeData.additionalInfo?.certifications &&
              resumeData.additionalInfo.certifications.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-slate-200 flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Certifications
                  </h2>
                  {resumeData.additionalInfo.certifications.map(
                    (cert, index) => (
                      <div key={index} className="mb-3">
                        <h3 className="font-bold text-slate-800 text-sm">
                          {cert.name}
                        </h3>
                        <p className="text-blue-600 text-xs">{cert.issuer}</p>
                        <p className="text-xs text-slate-500">{cert.date}</p>
                      </div>
                    )
                  )}
                </section>
              )}

            {/* Awards */}
            {resumeData.additionalInfo?.awards &&
              resumeData.additionalInfo.awards.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-slate-200">
                    Awards
                  </h2>
                  {resumeData.additionalInfo.awards.map((award, index) => (
                    <div
                      key={index}
                      className="mb-3 bg-amber-50 p-3 rounded-lg border-l-2 border-amber-400"
                    >
                      <h3 className="font-bold text-slate-800 text-sm">
                        {award.title}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {award.issuer} • {award.date}
                      </p>
                      {award.description && (
                        <p className="text-xs text-slate-600 mt-1">
                          {award.description}
                        </p>
                      )}
                    </div>
                  ))}
                </section>
              )}

            {/* Languages */}
            {resumeData.additionalInfo?.languages &&
              resumeData.additionalInfo.languages.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-slate-200 flex items-center gap-2">
                    <Languages className="w-5 h-5" />
                    Languages
                  </h2>
                  <div className="space-y-2">
                    {resumeData.additionalInfo.languages.map((lang, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center"
                      >
                        <span className="text-sm font-semibold text-slate-700">
                          {lang.name}
                        </span>
                        <span className="text-xs text-slate-500">
                          {lang.proficiency}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            {/* Hobbies */}
            {resumeData.additionalInfo?.hobbies &&
              resumeData.additionalInfo.hobbies.length > 0 && (
                <section className="mb-6 avoid-break">
                  <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-slate-200 flex items-center gap-2">
                    <Heart className="w-5 h-5" />
                    Interests
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.additionalInfo.hobbies.map((hobby, index) => (
                      <span
                        key={index}
                        className="text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded"
                      >
                        {hobby.value}
                      </span>
                    ))}
                  </div>
                </section>
              )}
          </div>
        </div>

        {/* Footer with References if available */}
        {resumeData.additionalInfo?.references &&
          resumeData.additionalInfo.references.length > 0 && (
            <div className="bg-slate-50 px-12 py-8 border-t-2 border-slate-200">
              <h2 className="text-xl font-bold text-slate-800 mb-4">
                References
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {resumeData.additionalInfo.references.map((ref, index) => (
                  <div
                    key={index}
                    className="bg-white p-4 rounded-lg shadow-sm"
                  >
                    <h3 className="font-bold text-slate-800">{ref.name}</h3>
                    <p className="text-sm text-blue-600">
                      {ref.position} at {ref.company}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {ref.email} • {ref.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
      </div>
    </div>
  );
};

export default Elegant;

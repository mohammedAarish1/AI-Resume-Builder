const Modern = ({ data, scale = 1 }) => (
  <div
    className="bg-white rounded-lg shadow-lg overflow-hidden"
    style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
  >
    <div className="bg-primary-gradient text-white p-8">
      <h1 className="text-3xl font-bold mb-2">{data.personalInfo.fullName}</h1>
      <div className="flex flex-wrap gap-3 text-sm opacity-90">
        <span>{data.personalInfo.email}</span>
        <span>•</span>
        <span>{data.personalInfo.phone}</span>
        <span>•</span>
        <span>{data.personalInfo.location}</span>
      </div>
      {data.personalInfo.linkedin && (
        <div className="mt-2 text-sm opacity-90">
          {data.personalInfo.linkedin} • {data.personalInfo.portfolio}
        </div>
      )}
    </div>

    <div className="p-8 space-y-6">
      {data.personalInfo.summary && (
        <div>
          <h2 className="text-lg font-bold text-blue-600 mb-2 uppercase border-b-2 border-blue-200 pb-1">
            Professional Summary
          </h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            {data.personalInfo.summary}
          </p>
        </div>
      )}

      {data.experience && data.experience.length > 0 && (
        <div className="mb-6 avoid-break">
          <h2 className="text-lg font-bold text-blue-600 mb-3 uppercase border-b-2 border-blue-200 pb-1">
            Experience
          </h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4 avoid-break">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-blue-600 font-semibold text-sm">
                    {exp.company}
                  </p>
                </div>
                <span className="text-xs text-gray-500 italic">
                  {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                </span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {exp.description}
              </p>
              {/* Replace experience description with this */}
              {exp.bulletPoints && exp.bulletPoints.length > 0 ? (
                <ul className="list-none space-y-1 mt-2">
                  {exp.bulletPoints
                    .filter((p) => p.trim())
                    .map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <span className="text-blue-600 mt-1 flex-shrink-0">
                          •
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-700 leading-relaxed mt-2">
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {data.education && data.education.length > 0 && (
        <div className="mb-6 avoid-break">
          <h2 className="text-lg font-bold text-blue-600 mb-3 uppercase border-b-2 border-blue-200 pb-1">
            Education
          </h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3 avoid-break">
              <h3 className="font-bold text-gray-900">
                {edu.degree} in {edu.field}
              </h3>
              <p className="text-blue-600 text-sm">{edu.institution}</p>
              <p className="text-xs text-gray-500">
                {edu.startDate} - {edu.endDate} {edu.gpa && `• GPA: ${edu.gpa}`}
              </p>
            </div>
          ))}
        </div>
      )}

      {data.skills &&
        (data.skills.technical.length > 0 || data.skills.soft.length > 0) && (
          <div>
            <h2 className="text-lg font-bold text-blue-600 mb-3 uppercase border-b-2 border-blue-200 pb-1">
              Skills
            </h2>
            {data.skills.technical.length > 0 && (
              <div className="mb-3">
                <p className="font-semibold text-gray-900 mb-2 text-sm">
                  Technical:
                </p>
                <div className="flex flex-wrap gap-2">
                  {data.skills.technical.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                    >
                      {skill.value}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {data.skills.soft.length > 0 && (
              <div>
                <p className="font-semibold text-gray-900 mb-2 text-sm">
                  Soft Skills:
                </p>
                <div className="flex flex-wrap gap-2">
                  {data.skills.soft.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs"
                    >
                      {skill.value}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

      {data.projects && data.projects.length > 0 && (
        <div className="mb-6 avoid-break">
          <h2 className="text-lg font-bold text-blue-600 mb-3 uppercase border-b-2 border-blue-200 pb-1">
            Projects
          </h2>
          {data.projects.map((project) => (
            <div key={project.id} className="mb-3 avoid-break">
              <h3 className="font-bold text-gray-900">{project.name}</h3>
              <p className="text-xs text-gray-500 italic mb-1">
                {project.technologies}
              </p>
              <p className="text-sm text-gray-600">{project.description}</p>
            </div>
          ))}
        </div>
      )}
      {/* Certifications */}
      {data.additionalInfo?.certifications &&
        data.additionalInfo.certifications.length > 0 && (
          <div className="mb-6 avoid-break">
            <h2 className="text-lg font-bold text-blue-900 mb-3 uppercase">
              Certifications
            </h2>
            {data.additionalInfo.certifications.map((cert, index) => (
              <div key={index} className="mb-3 avoid-break">
                <h3 className="font-bold text-gray-900">{cert.name}</h3>
                <p className="text-blue-600">{cert.issuer}</p>
                <p className="text-sm text-gray-600">{cert.date}</p>
              </div>
            ))}
          </div>
        )}

      {/* Awards */}
      {data.additionalInfo?.awards && data.additionalInfo.awards.length > 0 && (
        <div className="mb-6 avoid-break">
          <h2 className="text-lg font-bold text-blue-900 mb-3 uppercase">
            Awards & Achievements
          </h2>
          {data.additionalInfo.awards.map((award, index) => (
            <div key={index} className="mb-3">
              <h3 className="font-bold text-gray-900">{award.title}</h3>
              <p className="text-sm text-gray-600">
                {award.issuer} • {award.date}
              </p>
              {award.description && (
                <p className="text-sm text-gray-700 mt-1">
                  {award.description}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Languages */}
      {data.additionalInfo?.languages &&
        data.additionalInfo.languages.length > 0 && (
          <div className="mb-6 avoid-break">
            <h2 className="text-lg font-bold text-blue-900 mb-3 uppercase">
              Languages
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.additionalInfo.languages.map((lang, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                >
                  {lang.name} - {lang.proficiency}
                </span>
              ))}
            </div>
          </div>
        )}

      {/* Hobbies */}
      {data.additionalInfo?.hobbies &&
        data.additionalInfo.hobbies.length > 0 && (
          <div className="mb-6 avoid-break">
            <h2 className="text-lg font-bold text-blue-900 mb-3 uppercase">
              Hobbies & Interests
            </h2>
            <p className="text-gray-700">
              {data.additionalInfo.hobbies.map((h) => h.value).join(" • ")}
            </p>
          </div>
        )}

      {/* References */}
      {data.additionalInfo?.references &&
        data.additionalInfo.references.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-blue-900 mb-3 uppercase">
              References
            </h2>
            {data.additionalInfo.references.map((ref, index) => (
              <div key={index} className="mb-3">
                <h3 className="font-bold text-gray-900">{ref.name}</h3>
                <p className="text-blue-600">
                  {ref.position} at {ref.company}
                </p>
                <p className="text-sm text-gray-600">
                  {ref.email} • {ref.phone}
                </p>
              </div>
            ))}
          </div>
        )}
    </div>
  </div>
);

export default Modern;

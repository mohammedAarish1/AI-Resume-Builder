const Minimal = ({ data, scale = 1 }) => (
  <div
    className="bg-white rounded-lg shadow-lg overflow-hidden"
    style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
  >
    <div className="p-8 space-y-6">
      <div className="border-l-4 border-gray-800 pl-6">
        <h1 className="text-4xl font-bold mb-2">
          {data.personalInfo.fullName}
        </h1>
        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
          <span>{data.personalInfo.email}</span>
          <span>•</span>
          <span>{data.personalInfo.phone}</span>
          <span>•</span>
          <span>{data.personalInfo.location}</span>
        </div>
      </div>

      {data.personalInfo.summary && (
        <div>
          <p className="text-sm text-gray-700 leading-relaxed">
            {data.personalInfo.summary}
          </p>
        </div>
      )}

      {data.experience && data.experience.length > 0 && (
        <div>
          <h2 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-widest">
            Experience
          </h2>
          <div className="space-y-4">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <h3 className="font-bold text-gray-900">{exp.position}</h3>
                <p className="text-sm text-gray-600">
                  {exp.company} • {exp.startDate} -{" "}
                  {exp.current ? "Present" : exp.endDate}
                </p>
                {/* <p className="text-sm text-gray-600 leading-relaxed mt-1">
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
        </div>
      )}

      {data.education && data.education.length > 0 && (
        <div>
          <h2 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-widest">
            Education
          </h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <h3 className="font-bold text-gray-900">
                {edu.degree} in {edu.field}
              </h3>
              <p className="text-sm text-gray-600">
                {edu.institution} • {edu.endDate}
              </p>
            </div>
          ))}
        </div>
      )}

      {data.skills &&
        (data.skills.technical.length > 0 || data.skills.soft.length > 0) && (
          <div>
            <h2 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-widest">
              Skills
            </h2>
            <p className="text-sm text-gray-600">
              {/* {[...data.skills.technical, ...data.skills.soft].join(' • ')} */}
              {[...data.skills.technical, ...data.skills.soft]
                .map((skill) => skill.value)
                .join(" • ")}
            </p>
          </div>
        )}

      {data.projects && data.projects.length > 0 && (
        <div>
          <h2 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-widest">
            Projects
          </h2>
          {data.projects.map((project) => (
            <div key={project.id} className="mb-3">
              <h3 className="font-bold text-gray-900">{project.name}</h3>
              <p className="text-sm text-gray-600">{project.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {data.additionalInfo?.certifications &&
        data.additionalInfo.certifications.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3 uppercase">
              Certifications
            </h2>
            {data.additionalInfo.certifications.map((cert, index) => (
              <div key={index} className="mb-3">
                <h3 className="font-bold text-gray-900">{cert.name}</h3>
                <p className="text-blue-600">{cert.issuer}</p>
                <p className="text-sm text-gray-600">{cert.date}</p>
              </div>
            ))}
          </div>
        )}

      {/* Awards */}
      {data.additionalInfo?.awards && data.additionalInfo.awards.length > 0 && (
        <div className="mb-6">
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
          <div className="mb-6">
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
          <div className="mb-6">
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

export default Minimal
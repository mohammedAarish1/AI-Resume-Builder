const Classic = ({ data, scale = 1 }) => (
  <div
    className=" overflow-hidden"
    style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
  >
    <div className="p-8 text-center border-b-4 border-black">
      <h1 className="text-3xl font-bold mb-2">{data.personalInfo.fullName}</h1>
      <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-600">
        <span>{data.personalInfo.email}</span>
        <span>•</span>
        <span>{data.personalInfo.phone}</span>
        <span>•</span>
        <span>{data.personalInfo.location}</span>
      </div>
      {data.personalInfo.linkedin && (
        <div className="mt-1 text-sm text-gray-600">
          {data.personalInfo.linkedin}
        </div>
      )}
    </div>

    <div className="p-8 space-y-6">
      {data.personalInfo.summary && (
        <div>
          <h2 className="text-base font-bold text-black mb-2 uppercase tracking-wide">
            Professional Summary
          </h2>
          <div className="border-t-2 border-black pt-2">
            <p className="text-gray-700 text-sm leading-relaxed">
              {data.personalInfo.summary}
            </p>
          </div>
        </div>
      )}

      {data.experience && data.experience.length > 0 && (
        <div>
          <h2 className="text-base font-bold text-black mb-2 uppercase tracking-wide">
            Professional Experience
          </h2>
          <div className="border-t-2 border-black pt-2 space-y-4">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                    <p className="font-semibold text-sm">{exp.company}</p>
                  </div>
                  <span className="text-xs text-gray-500 italic">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                {/* <p className="text-sm text-gray-600 leading-relaxed">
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
          <h2 className="text-base font-bold text-black mb-2 uppercase tracking-wide">
            Education
          </h2>
          <div className="border-t-2 border-black pt-2">
            {data.education.map((edu) => (
              <div key={edu.id} className="mb-3">
                <h3 className="font-bold text-gray-900">
                  {edu.degree} in {edu.field}
                </h3>
                <p className="text-sm">{edu.institution}</p>
                <p className="text-xs text-gray-500">
                  {edu.startDate} - {edu.endDate}{" "}
                  {edu.gpa && `• GPA: ${edu.gpa}`}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.skills &&
        (data.skills.technical.length > 0 || data.skills.soft.length > 0) && (
          <div>
            <h2 className="text-base font-bold text-black mb-2 uppercase tracking-wide">
              Skills
            </h2>
            <div className="border-t-2 border-black pt-2">
              {data.skills.technical.length > 0 && (
                <p className="text-sm mb-2">
                  <span className="font-bold">Technical: </span>
                  {/* {data.skills.technical.join(' • ')} */}
                  {data.skills.technical
                    .map((skill) => skill.value)
                    .join(" • ")}
                </p>
              )}
              {data.skills.soft.length > 0 && (
                <p className="text-sm">
                  <span className="font-bold">Soft Skills: </span>
                  {/* {data.skills.soft.join(' • ')} */}
                  {data.skills.soft.map((skill) => skill.value).join(" • ")}
                </p>
              )}
            </div>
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
export default Classic
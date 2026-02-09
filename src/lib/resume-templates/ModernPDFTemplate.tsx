// lib/pdf-templates/ModernPDFTemplate.tsx
import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import { ResumeData } from '@/types/resume';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: 'Helvetica',
    backgroundColor: '#ffffff',
  },
  header: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    padding: 20,
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  contactInfo: {
    fontSize: 9,
    opacity: 0.9,
  },
  contactRow: {
    flexDirection: 'row',
    marginTop: 4,
    flexWrap: 'wrap',
  },
  contactItem: {
    marginRight: 12,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 8,
    textTransform: 'uppercase',
    borderBottom: 2,
    borderBottomColor: '#93c5fd',
    paddingBottom: 4,
  },
  summary: {
    fontSize: 10,
    lineHeight: 1.5,
    color: '#374151',
    textAlign: 'justify',
  },
  experienceItem: {
    marginBottom: 12,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  jobTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#111827',
  },
  company: {
    fontSize: 10,
    color: '#2563eb',
    fontWeight: 'bold',
  },
  dateLocation: {
    fontSize: 9,
    color: '#6b7280',
    fontStyle: 'italic',
  },
  description: {
    fontSize: 9,
    lineHeight: 1.4,
    color: '#4b5563',
    marginTop: 4,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillTag: {
    backgroundColor: '#dbeafe',
    color: '#1e40af',
    padding: '4 8',
    borderRadius: 3,
    fontSize: 9,
    marginRight: 6,
    marginBottom: 6,
  },
  educationItem: {
    marginBottom: 10,
  },
  degree: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#111827',
  },
  institution: {
    fontSize: 10,
    color: '#2563eb',
  },
  projectItem: {
    marginBottom: 10,
  },
  projectName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 2,
  },
  projectTech: {
    fontSize: 9,
    color: '#6b7280',
    fontStyle: 'italic',
    marginBottom: 2,
  },
});

interface PDFTemplateProps {
  data: ResumeData;
}

export const ModernPDFTemplate: React.FC<PDFTemplateProps> = ({ data }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>{data.personalInfo.fullName}</Text>
        <View style={styles.contactInfo}>
          <View style={styles.contactRow}>
            <Text style={styles.contactItem}>{data.personalInfo.email}</Text>
            <Text style={styles.contactItem}>•</Text>
            <Text style={styles.contactItem}>{data.personalInfo.phone}</Text>
            <Text style={styles.contactItem}>•</Text>
            <Text style={styles.contactItem}>{data.personalInfo.location}</Text>
          </View>
          {(data.personalInfo.linkedin || data.personalInfo.portfolio) && (
            <View style={styles.contactRow}>
              {data.personalInfo.linkedin && (
                <Text style={styles.contactItem}>{data.personalInfo.linkedin}</Text>
              )}
              {data.personalInfo.portfolio && (
                <>
                  {data.personalInfo.linkedin && <Text style={styles.contactItem}>•</Text>}
                  <Text style={styles.contactItem}>{data.personalInfo.portfolio}</Text>
                </>
              )}
            </View>
          )}
        </View>
      </View>

      {data.personalInfo.summary && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Professional Summary</Text>
          <Text style={styles.summary}>{data.personalInfo.summary}</Text>
        </View>
      )}

      {data.experience && data.experience.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experience</Text>
          {data.experience.map((exp, index) => (
            <View key={index} style={styles.experienceItem}>
              <View style={styles.jobHeader}>
                <View>
                  <Text style={styles.jobTitle}>{exp.position}</Text>
                  <Text style={styles.company}>{exp.company}</Text>
                </View>
                <Text style={styles.dateLocation}>
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </Text>
              </View>
              <Text style={styles.dateLocation}>{exp.location}</Text>
              <Text style={styles.description}>{exp.description}</Text>
            </View>
          ))}
        </View>
      )}

      {data.education && data.education.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {data.education.map((edu, index) => (
            <View key={index} style={styles.educationItem}>
              <Text style={styles.degree}>
                {edu.degree} in {edu.field}
              </Text>
              <Text style={styles.institution}>{edu.institution}</Text>
              <Text style={styles.dateLocation}>
                {edu.startDate} - {edu.endDate}
                {edu.gpa && ` • GPA: ${edu.gpa}`}
              </Text>
            </View>
          ))}
        </View>
      )}

      {data.skills && (data.skills.technical.length > 0 || data.skills.soft?.length > 0) && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills</Text>
          {data.skills.technical.length > 0 && (
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 4 }}>
                Technical:
              </Text>
              <View style={styles.skillsContainer}>
                {data.skills.technical.map((skill, index) => (
                  <Text key={index} style={styles.skillTag}>
                    {typeof skill === 'string' ? skill : skill.value}
                  </Text>
                ))}
              </View>
            </View>
          )}
          {data.skills.soft && data.skills.soft.length > 0 && (
            <View>
              <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 4 }}>
                Soft Skills:
              </Text>
              <View style={styles.skillsContainer}>
                {data.skills.soft.map((skill, index) => (
                  <Text key={index} style={styles.skillTag}>
                    {typeof skill === 'string' ? skill : skill.value}
                  </Text>
                ))}
              </View>
            </View>
          )}
        </View>
      )}

      {data.projects && data.projects.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Projects</Text>
          {data.projects.map((project, index) => (
            <View key={index} style={styles.projectItem}>
              <Text style={styles.projectName}>{project.name}</Text>
              <Text style={styles.projectTech}>{project.technologies}</Text>
              <Text style={styles.description}>{project.description}</Text>
              {project.link && (
                <Text style={{ fontSize: 9, color: '#2563eb', marginTop: 2 }}>
                  {project.link}
                </Text>
              )}
            </View>
          ))}
        </View>
      )}

      {/* Certifications */}
{data.additionalInfo?.certifications && data.additionalInfo.certifications.length > 0 && (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Certifications</Text>
    {data.additionalInfo.certifications.map((cert, index) => (
      <View key={index} style={styles.educationItem}>
        <Text style={styles.degree}>{cert.name}</Text>
        <Text style={styles.institution}>{cert.issuer}</Text>
        <Text style={styles.dateLocation}>
          {cert.date}
          {cert.credentialId && ` • ID: ${cert.credentialId}`}
        </Text>
      </View>
    ))}
  </View>
)}

{/* Awards */}
{data.additionalInfo?.awards && data.additionalInfo.awards.length > 0 && (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Awards & Achievements</Text>
    {data.additionalInfo.awards.map((award, index) => (
      <View key={index} style={styles.projectItem}>
        <Text style={styles.projectName}>{award.title}</Text>
        <Text style={styles.projectTech}>{award.issuer} • {award.date}</Text>
        {award.description && (
          <Text style={styles.description}>{award.description}</Text>
        )}
      </View>
    ))}
  </View>
)}

{/* Languages */}
{data.additionalInfo?.languages && data.additionalInfo.languages.length > 0 && (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Languages</Text>
    <View style={styles.skillsContainer}>
      {data.additionalInfo.languages.map((lang, index) => (
        <Text key={index} style={styles.skillTag}>
          {lang.name} - {lang.proficiency}
        </Text>
      ))}
    </View>
  </View>
)}

{/* Hobbies */}
{data.additionalInfo?.hobbies && data.additionalInfo.hobbies.length > 0 && (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Hobbies & Interests</Text>
    <Text style={{ fontSize: 10, lineHeight: 1.5 }}>
      {data.additionalInfo.hobbies.map(h => h.value).join(' • ')}
    </Text>
  </View>
)}

{/* References */}
{data.additionalInfo?.references && data.additionalInfo.references.length > 0 && (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>References</Text>
    {data.additionalInfo.references.map((ref, index) => (
      <View key={index} style={{ marginBottom: 8 }}>
        <Text style={styles.degree}>{ref.name}</Text>
        <Text style={{ fontSize: 10, color: '#2563eb' }}>
          {ref.position} at {ref.company}
        </Text>
        <Text style={{ fontSize: 9, color: '#6b7280' }}>
          {ref.email} • {ref.phone}
        </Text>
      </View>
    ))}
  </View>
)}
    </Page>
  </Document>
);

// Classic Template
export const ClassicPDFTemplate: React.FC<PDFTemplateProps> = ({ data }) => (
  <Document>
    <Page size="A4" style={{ ...styles.page, padding: 50 }}>
      <View style={{ textAlign: 'center', marginBottom: 20, borderBottom: 2, borderBottomColor: '#000', paddingBottom: 10 }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#000000', marginBottom: 5 }}>
          {data.personalInfo.fullName}
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'center', fontSize: 9, marginTop: 4 }}>
          <Text>{data.personalInfo.email}</Text>
          <Text style={{ marginHorizontal: 8 }}>•</Text>
          <Text>{data.personalInfo.phone}</Text>
          <Text style={{ marginHorizontal: 8 }}>•</Text>
          <Text>{data.personalInfo.location}</Text>
        </View>
      </View>

      {data.personalInfo.summary && (
        <View style={{ marginBottom: 15 }}>
          <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 5, color: '#000' }}>
            PROFESSIONAL SUMMARY
          </Text>
          <View style={{ borderTop: 1, borderTopColor: '#000', paddingTop: 5 }}>
            <Text style={{ fontSize: 10, lineHeight: 1.5 }}>{data.personalInfo.summary}</Text>
          </View>
        </View>
      )}

      {data.experience && data.experience.length > 0 && (
        <View style={{ marginBottom: 15 }}>
          <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 5, color: '#000' }}>
            PROFESSIONAL EXPERIENCE
          </Text>
          <View style={{ borderTop: 1, borderTopColor: '#000', paddingTop: 5 }}>
            {data.experience.map((exp, index) => (
              <View key={index} style={{ marginBottom: 10 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 11, fontWeight: 'bold' }}>
                    {exp.position} - {exp.company}
                  </Text>
                  <Text style={{ fontSize: 9, fontStyle: 'italic' }}>
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </Text>
                </View>
                <Text style={{ fontSize: 9, color: '#4b5563', marginBottom: 3 }}>{exp.location}</Text>
                <Text style={{ fontSize: 9, lineHeight: 1.4 }}>{exp.description}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {data.education && data.education.length > 0 && (
        <View style={{ marginBottom: 15 }}>
          <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 5, color: '#000' }}>
            EDUCATION
          </Text>
          <View style={{ borderTop: 1, borderTopColor: '#000', paddingTop: 5 }}>
            {data.education.map((edu, index) => (
              <View key={index} style={{ marginBottom: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 11, fontWeight: 'bold' }}>
                    {edu.degree} in {edu.field}
                  </Text>
                  <Text style={{ fontSize: 9, fontStyle: 'italic' }}>
                    {edu.startDate} - {edu.endDate}
                  </Text>
                </View>
                <Text style={{ fontSize: 10 }}>{edu.institution}</Text>
                {edu.gpa && <Text style={{ fontSize: 9 }}>GPA: {edu.gpa}</Text>}
              </View>
            ))}
          </View>
        </View>
      )}

      {data.skills && (data.skills.technical.length > 0 || data.skills.soft?.length > 0) && (
        <View>
          <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 5, color: '#000' }}>
            SKILLS
          </Text>
          <View style={{ borderTop: 1, borderTopColor: '#000', paddingTop: 5 }}>
            {data.skills.technical.length > 0 && (
              <Text style={{ fontSize: 10, marginBottom: 5 }}>
                <Text style={{ fontWeight: 'bold' }}>Technical: </Text>
                {data.skills.technical.map((s: any) => (typeof s === 'string' ? s : s.value)).join(' • ')}
              </Text>
            )}
            {data.skills.soft && data.skills.soft.length > 0 && (
              <Text style={{ fontSize: 10 }}>
                <Text style={{ fontWeight: 'bold' }}>Soft Skills: </Text>
                {data.skills.soft.map((s: any) => (typeof s === 'string' ? s : s.value)).join(' • ')}
              </Text>
            )}
          </View>
        </View>
      )}

      {/* Certifications */}
{data.additionalInfo?.certifications && data.additionalInfo.certifications.length > 0 && (
  <View style={{ marginBottom: 15 }}>
    <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 5, color: '#000' }}>
      CERTIFICATIONS
    </Text>
    <View style={{ borderTop: 1, borderTopColor: '#000', paddingTop: 5 }}>
      {data.additionalInfo.certifications.map((cert, index) => (
        <View key={index} style={{ marginBottom: 6 }}>
          <Text style={{ fontSize: 11, fontWeight: 'bold' }}>{cert.name}</Text>
          <Text style={{ fontSize: 10 }}>{cert.issuer} • {cert.date}</Text>
        </View>
      ))}
    </View>
  </View>
)}

{/* Awards */}
{data.additionalInfo?.awards && data.additionalInfo.awards.length > 0 && (
  <View style={{ marginBottom: 15 }}>
    <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 5, color: '#000' }}>
      AWARDS & ACHIEVEMENTS
    </Text>
    <View style={{ borderTop: 1, borderTopColor: '#000', paddingTop: 5 }}>
      {data.additionalInfo.awards.map((award, index) => (
        <View key={index} style={{ marginBottom: 6 }}>
          <Text style={{ fontSize: 11, fontWeight: 'bold' }}>{award.title}</Text>
          <Text style={{ fontSize: 10 }}>{award.issuer} • {award.date}</Text>
        </View>
      ))}
    </View>
  </View>
)}

{/* Languages */}
{data.additionalInfo?.languages && data.additionalInfo.languages.length > 0 && (
  <View style={{ marginBottom: 15 }}>
    <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 5, color: '#000' }}>
      LANGUAGES
    </Text>
    <View style={{ borderTop: 1, borderTopColor: '#000', paddingTop: 5 }}>
      <Text style={{ fontSize: 10 }}>
        {data.additionalInfo.languages.map(l => `${l.name} (${l.proficiency})`).join(' • ')}
      </Text>
    </View>
  </View>
)}

{/* Hobbies */}
{data.additionalInfo?.hobbies && data.additionalInfo.hobbies.length > 0 && (
  <View style={{ marginBottom: 15 }}>
    <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 5, color: '#000' }}>
      HOBBIES & INTERESTS
    </Text>
    <View style={{ borderTop: 1, borderTopColor: '#000', paddingTop: 5 }}>
      <Text style={{ fontSize: 10 }}>
        {data.additionalInfo.hobbies.map(h => h.value).join(' • ')}
      </Text>
    </View>
  </View>
)}
    </Page>
  </Document>
);

// Minimal Template
export const MinimalPDFTemplate: React.FC<PDFTemplateProps> = ({ data }) => (
  <Document>
    <Page size="A4" style={{ ...styles.page, padding: 60 }}>
      <View style={{ marginBottom: 25, borderLeft: 4, borderLeftColor: '#1f2937', paddingLeft: 16 }}>
        <Text style={{ fontSize: 32, fontWeight: 'bold', marginBottom: 8 }}>
          {data.personalInfo.fullName}
        </Text>
        <View style={{ flexDirection: 'row', fontSize: 9, color: '#6b7280' }}>
          <Text>{data.personalInfo.email}</Text>
          <Text style={{ marginHorizontal: 8 }}>•</Text>
          <Text>{data.personalInfo.phone}</Text>
          <Text style={{ marginHorizontal: 8 }}>•</Text>
          <Text>{data.personalInfo.location}</Text>
        </View>
      </View>

      {data.personalInfo.summary && (
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 10, lineHeight: 1.6, color: '#374151' }}>
            {data.personalInfo.summary}
          </Text>
        </View>
      )}

      {data.experience && data.experience.length > 0 && (
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 11, fontWeight: 'bold', marginBottom: 10, letterSpacing: 1 }}>
            EXPERIENCE
          </Text>
          {data.experience.map((exp, index) => (
            <View key={index} style={{ marginBottom: 12 }}>
              <Text style={{ fontSize: 11, fontWeight: 'bold', marginBottom: 2 }}>
                {exp.position}
              </Text>
              <Text style={{ fontSize: 10, color: '#4b5563', marginBottom: 1 }}>
                {exp.company} • {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.5, color: '#6b7280' }}>
                {exp.description}
              </Text>
            </View>
          ))}
        </View>
      )}

      {data.education && data.education.length > 0 && (
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 11, fontWeight: 'bold', marginBottom: 10, letterSpacing: 1 }}>
            EDUCATION
          </Text>
          {data.education.map((edu, index) => (
            <View key={index} style={{ marginBottom: 10 }}>
              <Text style={{ fontSize: 11, fontWeight: 'bold' }}>
                {edu.degree} in {edu.field}
              </Text>
              <Text style={{ fontSize: 10, color: '#4b5563' }}>
                {edu.institution} • {edu.endDate}
              </Text>
            </View>
          ))}
        </View>
      )}

      {data.skills && (data.skills.technical.length > 0 || data.skills.soft?.length > 0) && (
        <View>
          <Text style={{ fontSize: 11, fontWeight: 'bold', marginBottom: 10, letterSpacing: 1 }}>
            SKILLS
          </Text>
          <Text style={{ fontSize: 9, lineHeight: 1.6, color: '#4b5563' }}>
            {[
              ...data.skills.technical.map((s: any) => typeof s === 'string' ? s : s.value),
              ...(data.skills.soft || []).map((s: any) => typeof s === 'string' ? s : s.value)
            ].join(' • ')}
          </Text>
        </View>
      )}

{/* Certifications */}
{data.additionalInfo?.certifications && data.additionalInfo.certifications.length > 0 && (
  <View style={{ marginBottom: 20 }}>
    <Text style={{ fontSize: 11, fontWeight: 'bold', marginBottom: 10, letterSpacing: 1 }}>
      CERTIFICATIONS
    </Text>
    {data.additionalInfo.certifications.map((cert, index) => (
      <View key={index} style={{ marginBottom: 8 }}>
        <Text style={{ fontSize: 11, fontWeight: 'bold' }}>{cert.name}</Text>
        <Text style={{ fontSize: 10, color: '#4b5563' }}>{cert.issuer} • {cert.date}</Text>
      </View>
    ))}
  </View>
)}

{/* Awards */}
{data.additionalInfo?.awards && data.additionalInfo.awards.length > 0 && (
  <View style={{ marginBottom: 20 }}>
    <Text style={{ fontSize: 11, fontWeight: 'bold', marginBottom: 10, letterSpacing: 1 }}>
      AWARDS
    </Text>
    {data.additionalInfo.awards.map((award, index) => (
      <View key={index} style={{ marginBottom: 8 }}>
        <Text style={{ fontSize: 11, fontWeight: 'bold' }}>{award.title}</Text>
        <Text style={{ fontSize: 10, color: '#4b5563' }}>{award.issuer} • {award.date}</Text>
      </View>
    ))}
  </View>
)}

{/* Languages */}
{data.additionalInfo?.languages && data.additionalInfo.languages.length > 0 && (
  <View style={{ marginBottom: 20 }}>
    <Text style={{ fontSize: 11, fontWeight: 'bold', marginBottom: 10, letterSpacing: 1 }}>
      LANGUAGES
    </Text>
    <Text style={{ fontSize: 9, lineHeight: 1.6, color: '#4b5563' }}>
      {data.additionalInfo.languages.map(l => `${l.name} (${l.proficiency})`).join(' • ')}
    </Text>
  </View>
)}

{/* Hobbies */}
{data.additionalInfo?.hobbies && data.additionalInfo.hobbies.length > 0 && (
  <View>
    <Text style={{ fontSize: 11, fontWeight: 'bold', marginBottom: 10, letterSpacing: 1 }}>
      INTERESTS
    </Text>
    <Text style={{ fontSize: 9, lineHeight: 1.6, color: '#4b5563' }}>
      {data.additionalInfo.hobbies.map(h => h.value).join(' • ')}
    </Text>
  </View>
)}

    </Page>
  </Document>
);

// Add this export at the end of the file

export const ElegantPDFTemplate: React.FC<PDFTemplateProps> = ({ data }) => (
  <Document>
    <Page size="A4" style={{ padding: 0, fontFamily: 'Helvetica' }}>
      {/* Header */}
      <View style={{ 
        backgroundColor: '#1e293b', 
        padding: 30,
        color: '#ffffff'
      }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 8 }}>
          {data.personalInfo.fullName}
        </Text>
        
        <View style={{ flexDirection: 'row', fontSize: 9, color: '#cbd5e1', marginTop: 10 }}>
          <Text style={{ marginRight: 15 }}>{data.personalInfo.email}</Text>
          <Text style={{ marginRight: 15 }}>•</Text>
          <Text style={{ marginRight: 15 }}>{data.personalInfo.phone}</Text>
          <Text style={{ marginRight: 15 }}>•</Text>
          <Text>{data.personalInfo.location}</Text>
        </View>
        
        {(data.personalInfo.linkedin || data.personalInfo.portfolio) && (
          <View style={{ flexDirection: 'row', fontSize: 9, color: '#cbd5e1', marginTop: 4 }}>
            {data.personalInfo.linkedin && (
              <>
                <Text style={{ marginRight: 15 }}>{data.personalInfo.linkedin}</Text>
                {data.personalInfo.portfolio && <Text style={{ marginRight: 15 }}>•</Text>}
              </>
            )}
            {data.personalInfo.portfolio && (
              <Text>{data.personalInfo.portfolio}</Text>
            )}
          </View>
        )}
      </View>

      {/* Main Content - Two Columns */}
      <View style={{ flexDirection: 'row', padding: 30 }}>
        {/* Left Column - 65% */}
        <View style={{ width: '65%', paddingRight: 20 }}>
          {/* Summary */}
          {data.personalInfo.summary && (
            <View style={{ marginBottom: 20 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <View style={{ width: 3, height: 20, backgroundColor: '#2563eb', marginRight: 8 }} />
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#1e293b' }}>
                  Professional Summary
                </Text>
              </View>
              <Text style={{ fontSize: 9, lineHeight: 1.5, color: '#475569', textAlign: 'justify' }}>
                {data.personalInfo.summary}
              </Text>
            </View>
          )}

          {/* Experience */}
          {data.experience && data.experience.length > 0 && (
            <View style={{ marginBottom: 20 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <View style={{ width: 3, height: 20, backgroundColor: '#2563eb', marginRight: 8 }} />
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#1e293b' }}>
                  Experience
                </Text>
              </View>
              
              {data.experience.map((exp, index) => (
                <View key={index} style={{ 
                  marginBottom: 15, 
                  paddingLeft: 15,
                  borderLeft: 2,
                  borderLeftColor: '#e2e8f0'
                }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                    <View style={{ width: '65%' }}>
                      <Text style={{ fontSize: 11, fontWeight: 'bold', color: '#1e293b' }}>
                        {exp.position}
                      </Text>
                      <Text style={{ fontSize: 10, color: '#2563eb', fontWeight: 'bold' }}>
                        {exp.company}
                      </Text>
                    </View>
                    <Text style={{ fontSize: 8, color: '#64748b' }}>
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </Text>
                  </View>
                  <Text style={{ fontSize: 9, lineHeight: 1.4, color: '#475569' }}>
                    {exp.description}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Projects */}
          {data.projects && data.projects.length > 0 && (
            <View style={{ marginBottom: 20 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <View style={{ width: 3, height: 20, backgroundColor: '#2563eb', marginRight: 8 }} />
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#1e293b' }}>
                  Featured Projects
                </Text>
              </View>
              
              {data.projects.map((project, index) => (
                <View key={index} style={{ 
                  marginBottom: 10,
                  backgroundColor: '#f8fafc',
                  padding: 10,
                  borderLeft: 3,
                  borderLeftColor: '#2563eb',
                  borderRadius: 4
                }}>
                  <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#1e293b', marginBottom: 2 }}>
                    {project.name}
                  </Text>
                  <Text style={{ fontSize: 8, color: '#2563eb', marginBottom: 4 }}>
                    {project.technologies}
                  </Text>
                  <Text style={{ fontSize: 9, lineHeight: 1.4, color: '#475569' }}>
                    {project.description}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Right Column - 35% */}
        <View style={{ width: '35%' }}>
          {/* Education */}
          {data.education && data.education.length > 0 && (
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 12, 
                fontWeight: 'bold', 
                color: '#1e293b',
                marginBottom: 8,
                paddingBottom: 4,
                borderBottom: 2,
                borderBottomColor: '#e2e8f0'
              }}>
                Education
              </Text>
              {data.education.map((edu, index) => (
                <View key={index} style={{ marginBottom: 10 }}>
                  <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#1e293b' }}>
                    {edu.degree}
                  </Text>
                  <Text style={{ fontSize: 8, color: '#475569' }}>{edu.field}</Text>
                  <Text style={{ fontSize: 8, color: '#2563eb', marginTop: 2 }}>
                    {edu.institution}
                  </Text>
                  <Text style={{ fontSize: 7, color: '#64748b', marginTop: 2 }}>
                    {edu.startDate} - {edu.endDate}
                  </Text>
                  {edu.gpa && (
                    <Text style={{ fontSize: 7, color: '#475569', marginTop: 2 }}>
                      GPA: {edu.gpa}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* Skills */}
          {data.skills && (data.skills.technical.length > 0 || data.skills.soft?.length > 0) && (
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 12, 
                fontWeight: 'bold', 
                color: '#1e293b',
                marginBottom: 8,
                paddingBottom: 4,
                borderBottom: 2,
                borderBottomColor: '#e2e8f0'
              }}>
                Skills
              </Text>
              
              {data.skills.technical.length > 0 && (
                <View style={{ marginBottom: 10 }}>
                  <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#334155', marginBottom: 4 }}>
                    Technical
                  </Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                    {data.skills.technical.map((skill, index) => (
                      <Text
                        key={index}
                        style={{
                          fontSize: 7,
                          backgroundColor: '#3b82f6',
                          color: '#ffffff',
                          padding: '3 6',
                          borderRadius: 10,
                          marginRight: 4,
                          marginBottom: 4
                        }}
                      >
                        {typeof skill === 'string' ? skill : skill.value}
                      </Text>
                    ))}
                  </View>
                </View>
              )}
              
              {data.skills.soft && data.skills.soft.length > 0 && (
                <View>
                  <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#334155', marginBottom: 4 }}>
                    Soft Skills
                  </Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                    {data.skills.soft.map((skill, index) => (
                      <Text
                        key={index}
                        style={{
                          fontSize: 7,
                          backgroundColor: '#e2e8f0',
                          color: '#334155',
                          padding: '3 6',
                          borderRadius: 10,
                          marginRight: 4,
                          marginBottom: 4
                        }}
                      >
                        {typeof skill === 'string' ? skill : skill.value}
                      </Text>
                    ))}
                  </View>
                </View>
              )}
            </View>
          )}

          {/* Certifications */}
          {data.additionalInfo?.certifications && data.additionalInfo.certifications.length > 0 && (
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 12, 
                fontWeight: 'bold', 
                color: '#1e293b',
                marginBottom: 8,
                paddingBottom: 4,
                borderBottom: 2,
                borderBottomColor: '#e2e8f0'
              }}>
                Certifications
              </Text>
              {data.additionalInfo.certifications.map((cert, index) => (
                <View key={index} style={{ marginBottom: 8 }}>
                  <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#1e293b' }}>
                    {cert.name}
                  </Text>
                  <Text style={{ fontSize: 8, color: '#2563eb' }}>{cert.issuer}</Text>
                  <Text style={{ fontSize: 7, color: '#64748b' }}>{cert.date}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Awards */}
          {data.additionalInfo?.awards && data.additionalInfo.awards.length > 0 && (
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 12, 
                fontWeight: 'bold', 
                color: '#1e293b',
                marginBottom: 8,
                paddingBottom: 4,
                borderBottom: 2,
                borderBottomColor: '#e2e8f0'
              }}>
                Awards
              </Text>
              {data.additionalInfo.awards.map((award, index) => (
                <View key={index} style={{ 
                  marginBottom: 8,
                  backgroundColor: '#fef3c7',
                  padding: 6,
                  borderLeft: 2,
                  borderLeftColor: '#fbbf24',
                  borderRadius: 4
                }}>
                  <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#1e293b' }}>
                    {award.title}
                  </Text>
                  <Text style={{ fontSize: 7, color: '#475569' }}>
                    {award.issuer} • {award.date}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Languages */}
          {data.additionalInfo?.languages && data.additionalInfo.languages.length > 0 && (
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 12, 
                fontWeight: 'bold', 
                color: '#1e293b',
                marginBottom: 8,
                paddingBottom: 4,
                borderBottom: 2,
                borderBottomColor: '#e2e8f0'
              }}>
                Languages
              </Text>
              {data.additionalInfo.languages.map((lang, index) => (
                <View key={index} style={{ 
                  flexDirection: 'row', 
                  justifyContent: 'space-between',
                  marginBottom: 4
                }}>
                  <Text style={{ fontSize: 8, fontWeight: 'bold', color: '#334155' }}>
                    {lang.name}
                  </Text>
                  <Text style={{ fontSize: 7, color: '#64748b' }}>
                    {lang.proficiency}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Hobbies */}
          {data.additionalInfo?.hobbies && data.additionalInfo.hobbies.length > 0 && (
            <View>
              <Text style={{ 
                fontSize: 12, 
                fontWeight: 'bold', 
                color: '#1e293b',
                marginBottom: 8,
                paddingBottom: 4,
                borderBottom: 2,
                borderBottomColor: '#e2e8f0'
              }}>
                Interests
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {data.additionalInfo.hobbies.map((hobby, index) => (
                  <Text
                    key={index}
                    style={{
                      fontSize: 7,
                      backgroundColor: '#f1f5f9',
                      color: '#475569',
                      padding: '3 6',
                      marginRight: 4,
                      marginBottom: 4,
                      borderRadius: 3
                    }}
                  >
                    {hobby.value}
                  </Text>
                ))}
              </View>
            </View>
          )}
        </View>
      </View>

      {/* References - Full Width at Bottom */}
      {data.additionalInfo?.references && data.additionalInfo.references.length > 0 && (
        <View style={{ 
          backgroundColor: '#f8fafc', 
          padding: 20,
          borderTop: 2,
          borderTopColor: '#e2e8f0'
        }}>
          <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#1e293b', marginBottom: 10 }}>
            References
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {data.additionalInfo.references.map((ref, index) => (
              <View key={index} style={{ 
                width: '48%',
                marginRight: index % 2 === 0 ? '4%' : 0,
                backgroundColor: '#ffffff',
                padding: 8,
                marginBottom: 8,
                borderRadius: 4
              }}>
                <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#1e293b' }}>
                  {ref.name}
                </Text>
                <Text style={{ fontSize: 8, color: '#2563eb' }}>
                  {ref.position} at {ref.company}
                </Text>
                <Text style={{ fontSize: 7, color: '#64748b', marginTop: 2 }}>
                  {ref.email} • {ref.phone}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </Page>
  </Document>
);

export const ExecutiveProfessionalPDFTemplate: React.FC<PDFTemplateProps> = ({ data }) => (
  <Document>
    <Page size="A4" style={{ flexDirection: 'row', fontFamily: 'Helvetica' }}>
      {/* Left Sidebar - 35% */}
      <View style={{ 
        width: '35%', 
        backgroundColor: '#312e81',
        color: '#ffffff',
        padding: 20
      }}>
        {/* Profile */}
        <View style={{ marginBottom: 20, alignItems: 'center' }}>
          <View style={{ 
            width: 80, 
            height: 80, 
            backgroundColor: '#ffffff', 
            borderRadius: 40,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 15
          }}>
            <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#312e81' }}>
              {data.personalInfo.fullName.split(' ').map(n => n[0]).join('')}
            </Text>
          </View>
          <Text style={{ fontSize: 16, fontWeight: 'bold', textAlign: 'center' }}>
            {data.personalInfo.fullName}
          </Text>
        </View>

        {/* Contact */}
        <View style={{ marginBottom: 15 }}>
          <Text style={{ 
            fontSize: 10, 
            fontWeight: 'bold', 
            marginBottom: 8,
            paddingBottom: 4,
            borderBottom: 1,
            borderBottomColor: 'rgba(255,255,255,0.3)'
          }}>
            CONTACT
          </Text>
          <View style={{ gap: 6 }}>
            <Text style={{ fontSize: 8 }}>{data.personalInfo.email}</Text>
            <Text style={{ fontSize: 8 }}>{data.personalInfo.phone}</Text>
            <Text style={{ fontSize: 8 }}>{data.personalInfo.location}</Text>
            {data.personalInfo.linkedin && <Text style={{ fontSize: 8 }}>{data.personalInfo.linkedin}</Text>}
            {data.personalInfo.portfolio && <Text style={{ fontSize: 8 }}>{data.personalInfo.portfolio}</Text>}
          </View>
        </View>

        {/* Skills */}
        {data.skills && (data.skills.technical.length > 0 || data.skills.soft?.length > 0) && (
          <View style={{ marginBottom: 15 }}>
            <Text style={{ 
              fontSize: 10, 
              fontWeight: 'bold', 
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: 1,
              borderBottomColor: 'rgba(255,255,255,0.3)'
            }}>
              SKILLS
            </Text>
            
            {data.skills.technical.length > 0 && (
              <View style={{ marginBottom: 8 }}>
                <Text style={{ fontSize: 8, marginBottom: 4, color: '#c4b5fd' }}>TECHNICAL</Text>
                {data.skills.technical.slice(0, 8).map((skill, index) => (
                  <View key={index} style={{ marginBottom: 5 }}>
                    <Text style={{ fontSize: 7, marginBottom: 2 }}>
                      {typeof skill === 'string' ? skill : skill.value}
                    </Text>
                    <View style={{ 
                      width: '100%', 
                      height: 3, 
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      borderRadius: 2
                    }}>
                      <View style={{ 
                        width: '85%', 
                        height: 3, 
                        backgroundColor: '#c084fc',
                        borderRadius: 2
                      }} />
                    </View>
                  </View>
                ))}
              </View>
            )}

            {data.skills.soft && data.skills.soft.length > 0 && (
              <View>
                <Text style={{ fontSize: 8, marginBottom: 4, color: '#c4b5fd' }}>SOFT SKILLS</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                  {data.skills.soft.slice(0, 6).map((skill, index) => (
                    <Text
                      key={index}
                      style={{
                        fontSize: 7,
                        backgroundColor: 'rgba(255,255,255,0.1)',
                        padding: '3 6',
                        marginRight: 4,
                        marginBottom: 4,
                        borderRadius: 2,
                        // border: 1,
                        borderColor: 'rgba(255,255,255,0.2)'
                      }}
                    >
                      {typeof skill === 'string' ? skill : skill.value}
                    </Text>
                  ))}
                </View>
              </View>
            )}
          </View>
        )}

        {/* Education */}
        {data.education && data.education.length > 0 && (
          <View style={{ marginBottom: 15 }}>
            <Text style={{ 
              fontSize: 10, 
              fontWeight: 'bold', 
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: 1,
              borderBottomColor: 'rgba(255,255,255,0.3)'
            }}>
              EDUCATION
            </Text>
            {data.education.map((edu, index) => (
              <View key={index} style={{ marginBottom: 10 }}>
                <Text style={{ fontSize: 9, fontWeight: 'bold' }}>{edu.degree}</Text>
                <Text style={{ fontSize: 7, color: '#c4b5fd' }}>{edu.field}</Text>
                <Text style={{ fontSize: 7, color: '#d8b4fe', marginTop: 2 }}>{edu.institution}</Text>
                <Text style={{ fontSize: 7, color: '#e9d5ff', marginTop: 2 }}>
                  {edu.startDate} - {edu.endDate}
                </Text>
                {edu.gpa && (
                  <Text style={{ fontSize: 7, color: '#c4b5fd', marginTop: 2 }}>GPA: {edu.gpa}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Languages */}
        {data.additionalInfo?.languages && data.additionalInfo.languages.length > 0 && (
          <View style={{ marginBottom: 15 }}>
            <Text style={{ 
              fontSize: 10, 
              fontWeight: 'bold', 
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: 1,
              borderBottomColor: 'rgba(255,255,255,0.3)'
            }}>
              LANGUAGES
            </Text>
            {data.additionalInfo.languages.map((lang, index) => (
              <View key={index} style={{ marginBottom: 6 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 }}>
                  <Text style={{ fontSize: 7 }}>{lang.name}</Text>
                  <Text style={{ fontSize: 7, color: '#c4b5fd' }}>{lang.proficiency}</Text>
                </View>
                <View style={{ 
                  width: '100%', 
                  height: 2, 
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  borderRadius: 1
                }}>
                  <View style={{ 
                    width: lang.proficiency === 'Native' || lang.proficiency === 'Fluent' ? '100%' : 
                           lang.proficiency === 'Professional' ? '75%' : '50%',
                    height: 2, 
                    backgroundColor: '#c084fc',
                    borderRadius: 1
                  }} />
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Hobbies */}
        {data.additionalInfo?.hobbies && data.additionalInfo.hobbies.length > 0 && (
          <View>
            <Text style={{ 
              fontSize: 10, 
              fontWeight: 'bold', 
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: 1,
              borderBottomColor: 'rgba(255,255,255,0.3)'
            }}>
              INTERESTS
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {data.additionalInfo.hobbies.slice(0, 6).map((hobby, index) => (
                <Text
                  key={index}
                  style={{
                    fontSize: 7,
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    padding: '3 6',
                    marginRight: 4,
                    marginBottom: 4,
                    borderRadius: 2
                  }}
                >
                  {hobby.value}
                </Text>
              ))}
            </View>
          </View>
        )}
      </View>

      {/* Right Content - 65% */}
      <View style={{ width: '65%', padding: 25 }}>
        {/* Summary */}
        {data.personalInfo.summary && (
          <View style={{ marginBottom: 15 }}>
            <Text style={{ 
              fontSize: 14, 
              fontWeight: 'bold', 
              color: '#312e81',
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: 3,
              borderBottomColor: '#312e81'
            }}>
              PROFESSIONAL SUMMARY
            </Text>
            <Text style={{ fontSize: 9, lineHeight: 1.5, color: '#374151', textAlign: 'justify' }}>
              {data.personalInfo.summary}
            </Text>
          </View>
        )}

        {/* Experience */}
        {data.experience && data.experience.length > 0 && (
          <View style={{ marginBottom: 15 }}>
            <Text style={{ 
              fontSize: 14, 
              fontWeight: 'bold', 
              color: '#312e81',
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: 3,
              borderBottomColor: '#312e81'
            }}>
              EXPERIENCE
            </Text>
            {data.experience.map((exp, index) => (
              <View key={index} style={{ 
                marginBottom: 12,
                paddingLeft: 12,
                borderLeft: 2,
                borderLeftColor: '#c7d2fe'
              }}>
                <View style={{ marginBottom: 4 }}>
                  <Text style={{ fontSize: 11, fontWeight: 'bold', color: '#111827' }}>
                    {exp.position}
                  </Text>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 9, color: '#4f46e5', fontWeight: 'bold' }}>
                      {exp.company} | {exp.location}
                    </Text>
                    <Text style={{ fontSize: 8, color: '#6b7280', fontStyle: 'italic' }}>
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </Text>
                  </View>
                </View>
                <Text style={{ fontSize: 9, lineHeight: 1.4, color: '#374151' }}>
                  {exp.description}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Projects */}
        {data.projects && data.projects.length > 0 && (
          <View style={{ marginBottom: 15 }}>
            <Text style={{ 
              fontSize: 14, 
              fontWeight: 'bold', 
              color: '#312e81',
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: 3,
              borderBottomColor: '#312e81'
            }}>
              KEY PROJECTS
            </Text>
            {data.projects.map((project, index) => (
              <View key={index} style={{ 
                marginBottom: 8,
                backgroundColor: '#eef2ff',
                padding: 8,
                borderLeft: 3,
                borderLeftColor: '#4f46e5',
                borderRadius: 4
              }}>
                <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#111827', marginBottom: 2 }}>
                  {project.name}
                </Text>
                <Text style={{ fontSize: 8, color: '#4f46e5', marginBottom: 4 }}>
                  {project.technologies}
                </Text>
                <Text style={{ fontSize: 8, lineHeight: 1.4, color: '#374151' }}>
                  {project.description}
                </Text>
                {project.link && (
                  <Text style={{ fontSize: 7, color: '#4f46e5', marginTop: 2 }}>
                    {project.link}
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Certifications */}
        {data.additionalInfo?.certifications && data.additionalInfo.certifications.length > 0 && (
          <View style={{ marginBottom: 15 }}>
            <Text style={{ 
              fontSize: 14, 
              fontWeight: 'bold', 
              color: '#312e81',
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: 3,
              borderBottomColor: '#312e81'
            }}>
              CERTIFICATIONS
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {data.additionalInfo.certifications.map((cert, index) => (
                <View key={index} style={{ 
                  width: '48%',
                  marginRight: index % 2 === 0 ? '4%' : 0,
                  backgroundColor: '#fef3c7',
                  padding: 6,
                  marginBottom: 6,
                  borderLeft: 2,
                  borderLeftColor: '#f59e0b',
                  borderRadius: 3
                }}>
                  <Text style={{ fontSize: 8, fontWeight: 'bold', color: '#111827' }}>
                    {cert.name}
                  </Text>
                  <Text style={{ fontSize: 7, color: '#4f46e5' }}>{cert.issuer}</Text>
                  <Text style={{ fontSize: 7, color: '#6b7280' }}>{cert.date}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Awards */}
        {data.additionalInfo?.awards && data.additionalInfo.awards.length > 0 && (
          <View>
            <Text style={{ 
              fontSize: 14, 
              fontWeight: 'bold', 
              color: '#312e81',
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: 3,
              borderBottomColor: '#312e81'
            }}>
              AWARDS & ACHIEVEMENTS
            </Text>
            {data.additionalInfo.awards.map((award, index) => (
              <View key={index} style={{ flexDirection: 'row', marginBottom: 6 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#111827' }}>
                    {award.title}
                  </Text>
                  <Text style={{ fontSize: 7, color: '#6b7280' }}>
                    {award.issuer} • {award.date}
                  </Text>
                  {award.description && (
                    <Text style={{ fontSize: 7, color: '#374151', marginTop: 2 }}>
                      {award.description}
                    </Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}
      </View>
    </Page>
  </Document>
);
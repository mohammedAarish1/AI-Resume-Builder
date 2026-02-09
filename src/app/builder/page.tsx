// 'use client'
// import React, { useState } from 'react';
// import {
//   User, Briefcase, GraduationCap, Code, Award,
//   ChevronLeft, ChevronRight, Check, Plus, Trash2,
//   Sparkles, Save, Eye
// } from 'lucide-react';

// export default function ResumeBuilder() {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [formData, setFormData] = useState({
//     personalInfo: {
//       fullName: '',
//       email: '',
//       phone: '',
//       location: '',
//       linkedin: '',
//       portfolio: '',
//       summary: ''
//     },
//     experience: [],
//     education: [],
//     skills: {
//       technical: [],
//       soft: []
//     },
//     projects: []
//   });

//   const steps = [
//     { id: 0, name: 'Personal Info', icon: User },
//     { id: 1, name: 'Experience', icon: Briefcase },
//     { id: 2, name: 'Education', icon: GraduationCap },
//     { id: 3, name: 'Skills', icon: Code },
//     { id: 4, name: 'Projects', icon: Award }
//   ];

//   const updatePersonalInfo = (field, value) => {
//     setFormData(prev => ({
//       ...prev,
//       personalInfo: { ...prev.personalInfo, [field]: value }
//     }));
//   };

//   const addExperience = () => {
//     setFormData(prev => ({
//       ...prev,
//       experience: [...prev.experience, {
//         id: Date.now(),
//         company: '',
//         position: '',
//         location: '',
//         startDate: '',
//         endDate: '',
//         current: false,
//         description: ''
//       }]
//     }));
//   };

//   const updateExperience = (id, field, value) => {
//     setFormData(prev => ({
//       ...prev,
//       experience: prev.experience.map(exp =>
//         exp.id === id ? { ...exp, [field]: value } : exp
//       )
//     }));
//   };

//   const removeExperience = (id) => {
//     setFormData(prev => ({
//       ...prev,
//       experience: prev.experience.filter(exp => exp.id !== id)
//     }));
//   };

//   const addEducation = () => {
//     setFormData(prev => ({
//       ...prev,
//       education: [...prev.education, {
//         id: Date.now(),
//         institution: '',
//         degree: '',
//         field: '',
//         startDate: '',
//         endDate: '',
//         gpa: ''
//       }]
//     }));
//   };

//   const updateEducation = (id, field, value) => {
//     setFormData(prev => ({
//       ...prev,
//       education: prev.education.map(edu =>
//         edu.id === id ? { ...edu, [field]: value } : edu
//       )
//     }));
//   };

//   const removeEducation = (id) => {
//     setFormData(prev => ({
//       ...prev,
//       education: prev.education.filter(edu => edu.id !== id)
//     }));
//   };

//   const addProject = () => {
//     setFormData(prev => ({
//       ...prev,
//       projects: [...prev.projects, {
//         id: Date.now(),
//         name: '',
//         description: '',
//         technologies: '',
//         link: ''
//       }]
//     }));
//   };

//   const updateProject = (id, field, value) => {
//     setFormData(prev => ({
//       ...prev,
//       projects: prev.projects.map(proj =>
//         proj.id === id ? { ...proj, [field]: value } : proj
//       )
//     }));
//   };

//   const removeProject = (id) => {
//     setFormData(prev => ({
//       ...prev,
//       projects: prev.projects.filter(proj => proj.id !== id)
//     }));
//   };

//   const addSkill = (type, skill) => {
//     if (skill.trim()) {
//       setFormData(prev => ({
//         ...prev,
//         skills: {
//           ...prev.skills,
//           [type]: [...prev.skills[type], skill.trim()]
//         }
//       }));
//     }
//   };

//   const removeSkill = (type, index) => {
//     setFormData(prev => ({
//       ...prev,
//       skills: {
//         ...prev.skills,
//         [type]: prev.skills[type].filter((_, i) => i !== index)
//       }
//     }));
//   };

//   const nextStep = () => {
//     if (currentStep < steps.length - 1) {
//       setCurrentStep(currentStep + 1);
//     }
//   };

//   const prevStep = () => {
//     if (currentStep > 0) {
//       setCurrentStep(currentStep - 1);
//     }
//   };

//   const enhanceWithAI = async (text, context) => {
//     alert('AI Enhancement will be integrated with your AI API in the next phase!');
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
//               <User className="w-5 h-5 text-white" />
//             </div>
//             <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//               ResumeAI Builder
//             </span>
//           </div>
//           <div className="flex items-center gap-3">
//             <button className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2">
//               <Save className="w-4 h-4" />
//               <span className="hidden sm:inline">Save Draft</span>
//             </button>
//             <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2">
//               <Eye className="w-4 h-4" />
//               <span className="hidden sm:inline">Preview</span>
//             </button>
//           </div>
//         </div>
//       </header>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="mb-8">
//           <div className="flex items-center justify-between">
//             {steps.map((step, index) => (
//               <div key={step.id} className="flex items-center flex-1">
//                 <div className="flex flex-col items-center flex-1">
//                   <div
//                     className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
//                       index < currentStep
//                         ? 'bg-green-500 text-white'
//                         : index === currentStep
//                         ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg scale-110'
//                         : 'bg-gray-200 text-gray-500'
//                     }`}
//                   >
//                     {index < currentStep ? (
//                       <Check className="w-6 h-6" />
//                     ) : (
//                       <step.icon className="w-6 h-6" />
//                     )}
//                   </div>
//                   <span className={`mt-2 text-sm font-medium hidden sm:block ${
//                     index === currentStep ? 'text-blue-600' : 'text-gray-500'
//                   }`}>
//                     {step.name}
//                   </span>
//                 </div>
//                 {index < steps.length - 1 && (
//                   <div className={`h-1 flex-1 mx-2 rounded transition-all duration-300 ${
//                     index < currentStep ? 'bg-green-500' : 'bg-gray-200'
//                   }`} />
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="bg-white rounded-2xl shadow-xl p-8 min-h-[600px]">
//           {currentStep === 0 && (
//             <div className="space-y-6 animate-fade-in">
//               <div>
//                 <h2 className="text-3xl font-bold text-gray-900 mb-2">Personal Information</h2>
//                 <p className="text-gray-600">Let's start with your basic details</p>
//               </div>

//               <div className="grid md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Full Name <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     value={formData.personalInfo.fullName}
//                     onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                     placeholder="John Doe"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Email <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="email"
//                     value={formData.personalInfo.email}
//                     onChange={(e) => updatePersonalInfo('email', e.target.value)}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                     placeholder="john@example.com"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Phone <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="tel"
//                     value={formData.personalInfo.phone}
//                     onChange={(e) => updatePersonalInfo('phone', e.target.value)}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                     placeholder="+1 (555) 123-4567"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Location <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     value={formData.personalInfo.location}
//                     onChange={(e) => updatePersonalInfo('location', e.target.value)}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                     placeholder="New York, NY"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     LinkedIn URL
//                   </label>
//                   <input
//                     type="url"
//                     value={formData.personalInfo.linkedin}
//                     onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                     placeholder="linkedin.com/in/johndoe"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Portfolio/Website
//                   </label>
//                   <input
//                     type="url"
//                     value={formData.personalInfo.portfolio}
//                     onChange={(e) => updatePersonalInfo('portfolio', e.target.value)}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                     placeholder="johndoe.com"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <div className="flex items-center justify-between mb-2">
//                   <label className="block text-sm font-medium text-gray-700">
//                     Professional Summary <span className="text-red-500">*</span>
//                   </label>
//                   <button
//                     onClick={() => enhanceWithAI(formData.personalInfo.summary, 'summary')}
//                     className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
//                   >
//                     <Sparkles className="w-4 h-4" />
//                     Enhance with AI
//                   </button>
//                 </div>
//                 <textarea
//                   value={formData.personalInfo.summary}
//                   onChange={(e) => updatePersonalInfo('summary', e.target.value)}
//                   rows={4}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
//                   placeholder="Write a brief summary about yourself, your experience, and what you're looking for..."
//                 />
//                 <p className="text-sm text-gray-500 mt-2">2-3 sentences recommended</p>
//               </div>
//             </div>
//           )}

//           {currentStep === 1 && (
//             <div className="space-y-6 animate-fade-in">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <h2 className="text-3xl font-bold text-gray-900 mb-2">Work Experience</h2>
//                   <p className="text-gray-600">Add your professional experience</p>
//                 </div>
//                 <button
//                   onClick={addExperience}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
//                 >
//                   <Plus className="w-4 h-4" />
//                   Add Experience
//                 </button>
//               </div>

//               {formData.experience.length === 0 ? (
//                 <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
//                   <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                   <p className="text-gray-600 mb-4">No experience added yet</p>
//                   <button
//                     onClick={addExperience}
//                     className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                   >
//                     Add Your First Experience
//                   </button>
//                 </div>
//               ) : (
//                 <div className="space-y-6">
//                   {formData.experience.map((exp, index) => (
//                     <div key={exp.id} className="border border-gray-200 rounded-lg p-6 space-y-4">
//                       <div className="flex items-center justify-between">
//                         <h3 className="font-semibold text-lg text-gray-900">Experience #{index + 1}</h3>
//                         <button
//                           onClick={() => removeExperience(exp.id)}
//                           className="text-red-600 hover:text-red-700 transition-colors"
//                         >
//                           <Trash2 className="w-5 h-5" />
//                         </button>
//                       </div>

//                       <div className="grid md:grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Company Name <span className="text-red-500">*</span>
//                           </label>
//                           <input
//                             type="text"
//                             value={exp.company}
//                             onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                             placeholder="Google"
//                           />
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Position <span className="text-red-500">*</span>
//                           </label>
//                           <input
//                             type="text"
//                             value={exp.position}
//                             onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                             placeholder="Software Engineer"
//                           />
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Location
//                           </label>
//                           <input
//                             type="text"
//                             value={exp.location}
//                             onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                             placeholder="San Francisco, CA"
//                           />
//                         </div>

//                         <div className="flex gap-4">
//                           <div className="flex-1">
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
//                             <input
//                               type="month"
//                               value={exp.startDate}
//                               onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
//                               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                             />
//                           </div>
//                           <div className="flex-1">
//                             <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
//                             <input
//                               type="month"
//                               value={exp.endDate}
//                               onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
//                               disabled={exp.current}
//                               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:bg-gray-100"
//                             />
//                           </div>
//                         </div>
//                       </div>

//                       <div className="flex items-center">
//                         <input
//                           type="checkbox"
//                           checked={exp.current}
//                           onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
//                           className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                         />
//                         <label className="ml-2 text-sm text-gray-700">I currently work here</label>
//                       </div>

//                       <div>
//                         <div className="flex items-center justify-between mb-2">
//                           <label className="block text-sm font-medium text-gray-700">Description</label>
//                           <button
//                             onClick={() => enhanceWithAI(exp.description, 'experience')}
//                             className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
//                           >
//                             <Sparkles className="w-4 h-4" />
//                             Enhance with AI
//                           </button>
//                         </div>
//                         <textarea
//                           value={exp.description}
//                           onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
//                           rows={3}
//                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
//                           placeholder="Describe your responsibilities and achievements..."
//                         />
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           )}

//           {currentStep === 2 && (
//             <div className="space-y-6 animate-fade-in">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <h2 className="text-3xl font-bold text-gray-900 mb-2">Education</h2>
//                   <p className="text-gray-600">Add your educational background</p>
//                 </div>
//                 <button
//                   onClick={addEducation}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
//                 >
//                   <Plus className="w-4 h-4" />
//                   Add Education
//                 </button>
//               </div>

//               {formData.education.length === 0 ? (
//                 <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
//                   <GraduationCap className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                   <p className="text-gray-600 mb-4">No education added yet</p>
//                   <button
//                     onClick={addEducation}
//                     className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                   >
//                     Add Your Education
//                   </button>
//                 </div>
//               ) : (
//                 <div className="space-y-6">
//                   {formData.education.map((edu, index) => (
//                     <div key={edu.id} className="border border-gray-200 rounded-lg p-6 space-y-4">
//                       <div className="flex items-center justify-between">
//                         <h3 className="font-semibold text-lg text-gray-900">Education #{index + 1}</h3>
//                         <button
//                           onClick={() => removeEducation(edu.id)}
//                           className="text-red-600 hover:text-red-700 transition-colors"
//                         >
//                           <Trash2 className="w-5 h-5" />
//                         </button>
//                       </div>

//                       <div className="grid md:grid-cols-2 gap-4">
//                         <div className="md:col-span-2">
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Institution <span className="text-red-500">*</span>
//                           </label>
//                           <input
//                             type="text"
//                             value={edu.institution}
//                             onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                             placeholder="Stanford University"
//                           />
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Degree <span className="text-red-500">*</span>
//                           </label>
//                           <input
//                             type="text"
//                             value={edu.degree}
//                             onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                             placeholder="Bachelor of Science"
//                           />
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Field of Study <span className="text-red-500">*</span>
//                           </label>
//                           <input
//                             type="text"
//                             value={edu.field}
//                             onChange={(e) => updateEducation(edu.id, 'field', e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                             placeholder="Computer Science"
//                           />
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
//                           <input
//                             type="month"
//                             value={edu.startDate}
//                             onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                           />
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
//                           <input
//                             type="month"
//                             value={edu.endDate}
//                             onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                           />
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">GPA (Optional)</label>
//                           <input
//                             type="text"
//                             value={edu.gpa}
//                             onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                             placeholder="3.8/4.0"
//                           />
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           )}

//           {currentStep === 3 && (
//             <div className="space-y-6 animate-fade-in">
//               <div>
//                 <h2 className="text-3xl font-bold text-gray-900 mb-2">Skills</h2>
//                 <p className="text-gray-600">Add your technical and soft skills</p>
//               </div>

//               <div className="space-y-6">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Technical Skills
//                   </label>
//                   <div className="flex gap-2 mb-3">
//                     <input
//                       type="text"
//                       id="tech-skill-input"
//                       className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                       placeholder="e.g., React, Python, AWS"
//                       onKeyPress={(e) => {
//                         if (e.key === 'Enter') {
//                           const input = e.target;
//                           addSkill('technical', input.value);
//                           input.value = '';
//                         }
//                       }}
//                     />
//                     <button
//                       onClick={() => {
//                         const input = document.getElementById('tech-skill-input');
//                         addSkill('technical', input.value);
//                         input.value = '';
//                       }}
//                       className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                     >
//                       <Plus className="w-5 h-5" />
//                     </button>
//                   </div>
//                   <div className="flex flex-wrap gap-2">
//                     {formData.skills.technical.map((skill, index) => (
//                       <span
//                         key={index}
//                         className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-2"
//                       >
//                         {skill}
//                         <button
//                           onClick={() => removeSkill('technical', index)}
//                           className="hover:text-blue-900"
//                         >
//                           ×
//                         </button>
//                       </span>
//                     ))}
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Soft Skills
//                   </label>
//                   <div className="flex gap-2 mb-3">
//                     <input
//                       type="text"
//                       id="soft-skill-input"
//                       className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                       placeholder="e.g., Leadership, Communication"
//                       onKeyPress={(e) => {
//                         if (e.key === 'Enter') {
//                           const input = e.target;
//                           addSkill('soft', input.value);
//                           input.value = '';
//                         }
//                       }}
//                     />
//                     <button
//                       onClick={() => {
//                         const input = document.getElementById('soft-skill-input');
//                         addSkill('soft', input.value);
//                         input.value = '';
//                       }}
//                       className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                     >
//                       <Plus className="w-5 h-5" />
//                     </button>
//                   </div>
//                   <div className="flex flex-wrap gap-2">
//                     {formData.skills.soft.map((skill, index) => (
//                       <span
//                         key={index}
//                         className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-2"
//                       >
//                         {skill}
//                         <button
//                           onClick={() => removeSkill('soft', index)}
//                           className="hover:text-green-900"
//                         >
//                           ×
//                         </button>
//                       </span>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
//                   <p className="text-sm text-blue-800">
//                     💡 <strong>Tip:</strong> Press Enter or click the + button to add skills. Include both hard and soft skills relevant to your target role.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}

//           {currentStep === 4 && (
//             <div className="space-y-6 animate-fade-in">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <h2 className="text-3xl font-bold text-gray-900 mb-2">Projects</h2>
//                   <p className="text-gray-600">Showcase your personal or professional projects</p>
//                 </div>
//                 <button
//                   onClick={addProject}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
//                 >
//                   <Plus className="w-4 h-4" />
//                   Add Project
//                 </button>
//               </div>

//               {formData.projects.length === 0 ? (
//                 <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
//                   <Award className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                   <p className="text-gray-600 mb-4">No projects added yet</p>
//                   <button
//                     onClick={addProject}
//                     className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                   >
//                     Add Your First Project
//                   </button>
//                 </div>
//               ) : (
//                 <div className="space-y-6">
//                   {formData.projects.map((project, index) => (
//                     <div key={project.id} className="border border-gray-200 rounded-lg p-6 space-y-4">
//                       <div className="flex items-center justify-between">
//                         <h3 className="font-semibold text-lg text-gray-900">Project #{index + 1}</h3>
//                         <button
//                           onClick={() => removeProject(project.id)}
//                           className="text-red-600 hover:text-red-700 transition-colors"
//                         >
//                           <Trash2 className="w-5 h-5" />
//                         </button>
//                       </div>

//                       <div className="grid md:grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Project Name <span className="text-red-500">*</span>
//                           </label>
//                           <input
//                             type="text"
//                             value={project.name}
//                             onChange={(e) => updateProject(project.id, 'name', e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                             placeholder="E-commerce Platform"
//                           />
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Project Link
//                           </label>
//                           <input
//                             type="url"
//                             value={project.link}
//                             onChange={(e) => updateProject(project.id, 'link', e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                             placeholder="https://github.com/username/project"
//                           />
//                         </div>

//                         <div className="md:col-span-2">
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Technologies Used
//                           </label>
//                           <input
//                             type="text"
//                             value={project.technologies}
//                             onChange={(e) => updateProject(project.id, 'technologies', e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                             placeholder="React, Node.js, MongoDB, Tailwind CSS"
//                           />
//                         </div>

//                         <div className="md:col-span-2">
//                           <div className="flex items-center justify-between mb-2">
//                             <label className="block text-sm font-medium text-gray-700">
//                               Description <span className="text-red-500">*</span>
//                             </label>
//                             <button
//                               onClick={() => enhanceWithAI(project.description, 'project')}
//                               className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
//                             >
//                               <Sparkles className="w-4 h-4" />
//                               Enhance with AI
//                             </button>
//                           </div>
//                           <textarea
//                             value={project.description}
//                             onChange={(e) => updateProject(project.id, 'description', e.target.value)}
//                             rows={3}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
//                             placeholder="Describe what the project does, your role, and key achievements..."
//                           />
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}

//               <div className="bg-green-50 border border-green-200 rounded-lg p-4">
//                 <p className="text-sm text-green-800">
//                   🎉 <strong>Great job!</strong> You've completed all sections. Click "Generate Resume" to create your resume!
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>

//         <div className="flex items-center justify-between mt-8">
//           <button
//             onClick={prevStep}
//             disabled={currentStep === 0}
//             className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all ${
//               currentStep === 0
//                 ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
//                 : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-gray-400 hover:shadow-md'
//             }`}
//           >
//             <ChevronLeft className="w-5 h-5" />
//             Previous
//           </button>

//           <div className="flex items-center gap-2">
//             <span className="text-sm text-gray-600">
//               Step {currentStep + 1} of {steps.length}
//             </span>
//           </div>

//           {currentStep === steps.length - 1 ? (
//             <button
//               onClick={() => {
//                 console.log('Resume Data:', formData);
//                 alert('Resume generation coming next! Data logged to console.');
//               }}
//               className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-medium hover:shadow-xl transition-all flex items-center gap-2"
//             >
//               Generate Resume
//               <Check className="w-5 h-5" />
//             </button>
//           ) : (
//             <button
//               onClick={nextStep}
//               className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:shadow-xl transition-all flex items-center gap-2"
//             >
//               Next
//               <ChevronRight className="w-5 h-5" />
//             </button>
//           )}
//         </div>

//         <div className="mt-6">
//           <div className="w-full bg-gray-200 rounded-full h-2">
//             <div
//               className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all duration-500"
//               style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
//             />
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes fade-in {
//           from {
//             opacity: 0;
//             transform: translateY(10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-fade-in {
//           animation: fade-in 0.3s ease-out;
//         }
//       `}</style>
//     </div>
//   );
// }

// app/builder/page.tsx - FIXED VERSION
// "use client";

// import React, { useState } from "react";
// import { useForm, useFieldArray } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useRouter } from "next/navigation";
// import { z } from "zod";
// import {
//   User,
//   Briefcase,
//   GraduationCap,
//   Code,
//   Award,
//   ChevronLeft,
//   ChevronRight,
//   Check,
//   Plus,
//   Save,
//   Eye,
// } from "lucide-react";
// import {
//   personalInfoSchema,
//   experienceSchema,
//   educationSchema,
//   skillsSchema,
//   projectSchema,
// } from "@/lib/validations";
// import { ResumeData } from "@/types/resume";
// import { useResume } from "@/context/ResumeContext";
// import ProjectsStep from "./steps/ProjectsStep";
// import SkillsStep from "./steps/SkillsStep";
// import EducationStep from "./steps/EducationStep";
// import PersonalInfoStep from "./steps/PersonalInfoStep";
// import ExperienceStep from "./steps/ExperienceStep";

// const steps = [
//   { id: 0, name: "Personal Info", icon: User },
//   { id: 1, name: "Experience", icon: Briefcase },
//   { id: 2, name: "Education", icon: GraduationCap },
//   { id: 3, name: "Skills", icon: Code },
//   { id: 4, name: "Projects", icon: Award },
// ];

// // Full resume schema
// const fullResumeSchema = z.object({
//   personalInfo: personalInfoSchema,
//   experience: z.array(experienceSchema).min(1, "Add at least one experience"),
//   education: z.array(educationSchema).min(1, "Add at least one education"),
//   skills: skillsSchema,
//   projects: z.array(projectSchema).optional(),
// });

// export default function ResumeBuilder() {
//   const [currentStep, setCurrentStep] = useState(0);
//   const router = useRouter();
//   const { setResumeData } = useResume();

//   const {
//     register,
//     control,
//     handleSubmit,
//     watch,
//     formState: { errors },
//     trigger,
//     getValues,
//   } = useForm<ResumeData>({
//     resolver: zodResolver(fullResumeSchema),
//     defaultValues: {
//       personalInfo: {
//         fullName: "Aarish",
//         email: "iammdaarish@gmail.com",
//         phone: "9876543210",
//         location: "Noida",
//         linkedin: "",
//         portfolio: "",
//         summary:
//           "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, ",
//       },
//       experience: [],
//       education: [],
//       skills: { technical: [], soft: [] },
//       projects: [],
//     },
//     mode: "onChange",
//   });

//   const validateCurrentStep = async () => {
//     let isValid = false;
//     console.log("currentStep", currentStep);
//     switch (currentStep) {
//       case 0:
//         isValid = await trigger("personalInfo");
//         break;
//       case 1:
//         isValid = await trigger("experience");
//         if (!isValid) {
//           const exp = getValues("experience");
//           if (exp.length === 0) {
//             alert("Please add at least one work experience");
//           }
//         }
//         break;
//       case 2:
//         isValid = await trigger("education");
//         if (!isValid) {
//           const edu = getValues("education");
//           if (edu.length === 0) {
//             alert("Please add at least one education entry");
//           }
//         }
//         break;
//       // case 3:
//       //   isValid = await trigger('skills');
//       //   if (!isValid) {
//       //     const skills = getValues('skills');
//       //     if (skills.technical.length === 0) {
//       //       alert('Please add at least one technical skill');
//       //     }
//       //   }
//       //   break;
//       // case 3:
//       //   isValid = await trigger("skills");
//       //   if (!isValid) {
//       //     const skills = getValues("skills");
//       //     if (!skills.technical || skills.technical.length === 0) {
//       //       alert("Please add at least one technical skill");
//       //       return false;
//       //     }
//       //   }
//       //   break;
//       case 3:
//   const skills = getValues("skills");
//   if (!skills.technical || skills.technical.length === 0) {
//     alert("Please add at least one technical skill");
//     return false;
//   }
//   isValid = true; // THIS IS THE FIX - explicitly set to true
//   break;
//       case 4:
//         isValid = await trigger("projects");
//         break;
//       default:
//         isValid = true;
//     }

//     return isValid;
//   };

// console.log('Current Step:', currentStep);
// console.log('Steps Length:', steps.length);
// console.log('Is Last Step?', currentStep === steps.length - 1);

//   const nextStep = async () => {
//     const isValid = await validateCurrentStep();
//     console.log("currentStep", currentStep);
//     if (isValid && currentStep < steps.length - 1) {
//       setCurrentStep(currentStep + 1);
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     } else if (!isValid) {
//       // Scroll to first error
//       const firstError = document.querySelector(".border-red-500");
//       if (firstError) {
//         firstError.scrollIntoView({ behavior: "smooth", block: "center" });
//       }
//     }
//   };

//   const prevStep = () => {
//     if (currentStep > 0) {
//       setCurrentStep(currentStep - 1);
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     }
//   };

//   const onSubmit = async (data: ResumeData) => {
//     console.log("Resume Data:", data);
//     setResumeData(data);
//     router.push("/templates");
//   };

//   const saveDraft = () => {
//     const data = watch();
//     if (typeof window !== "undefined") {
//       localStorage.setItem("resumeDraft", JSON.stringify(data));
//       alert("Draft saved successfully! ✓");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       {/* Header */}
//       <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
//               <User className="w-5 h-5 text-white" />
//             </div>
//             <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//               ResumeAI Builder
//             </span>
//           </div>
//           <div className="flex items-center gap-3">
//             <button
//               type="button"
//               onClick={saveDraft}
//               className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2"
//             >
//               <Save className="w-4 h-4" />
//               <span className="hidden sm:inline">Save Draft</span>
//             </button>
//           </div>
//         </div>
//       </header>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Progress Steps */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between">
//             {steps.map((step, index) => (
//               <div key={step.id} className="flex items-center flex-1">
//                 <div className="flex flex-col items-center flex-1">
//                   <div
//                     className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
//                       index < currentStep
//                         ? "bg-green-500 text-white"
//                         : index === currentStep
//                         ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg scale-110"
//                         : "bg-gray-200 text-gray-500"
//                     }`}
//                   >
//                     {index < currentStep ? (
//                       <Check className="w-6 h-6" />
//                     ) : (
//                       <step.icon className="w-6 h-6" />
//                     )}
//                   </div>
//                   <span
//                     className={`mt-2 text-sm font-medium hidden sm:block ${
//                       index === currentStep ? "text-blue-600" : "text-gray-500"
//                     }`}
//                   >
//                     {step.name}
//                   </span>
//                 </div>
//                 {index < steps.length - 1 && (
//                   <div
//                     className={`h-1 flex-1 mx-2 rounded transition-all duration-300 ${
//                       index < currentStep ? "bg-green-500" : "bg-gray-200"
//                     }`}
//                   />
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Form Content */}
//         <form onSubmit={handleSubmit(onSubmit)}>
//           <div className="bg-white rounded-2xl shadow-xl p-8 min-h-[600px]">
//             {currentStep === 0 && (
//               <PersonalInfoStep
//                 register={register}
//                 errors={errors.personalInfo}
//                 watch={watch}
//               />
//             )}
//             {currentStep === 1 && (
//               <ExperienceStep
//                 control={control}
//                 register={register}
//                 errors={errors.experience}
//               />
//             )}
//             {currentStep === 2 && (
//               <EducationStep
//                 control={control}
//                 register={register}
//                 errors={errors.education}
//               />
//             )}
//             {currentStep === 3 && (
//               <SkillsStep
//                 control={control}
//                 register={register}
//                 errors={errors.skills}
//               />
//             )}
//             {currentStep === 4 && (
//               <ProjectsStep
//                 control={control}
//                 register={register}
//                 errors={errors.projects}
//               />
//             )}
//           </div>

//           {/* Navigation Buttons */}
//           <div className="flex items-center justify-between mt-8">
//             <button
//               type="button"
//               onClick={prevStep}
//               disabled={currentStep === 0}
//               className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all ${
//                 currentStep === 0
//                   ? "bg-gray-100 text-gray-400 cursor-not-allowed"
//                   : "bg-white text-gray-700 border-2 border-gray-300 hover:border-gray-400 hover:shadow-md"
//               }`}
//             >
//               <ChevronLeft className="w-5 h-5" />
//               Previous
//             </button>

//             <div className="flex items-center gap-2">
//               <span className="text-sm text-gray-600">
//                 Step {currentStep + 1} of {steps.length}
//               </span>
//             </div>

//             {currentStep === steps.length - 1 ? (
//               <button
//                 type="button"
//                 className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-medium hover:shadow-xl transition-all flex items-center gap-2"
//               >
//                 Generate Resume
//                 <Check className="w-5 h-5" />
//               </button>
//             ) : (
//               <button
//                 type="button"
//                 onClick={nextStep}
//                 className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:shadow-xl transition-all flex items-center gap-2"
//               >
//                 Next
//                 <ChevronRight className="w-5 h-5" />
//               </button>
//             )}
//           </div>

//           {/* Progress Bar */}
//           <div className="mt-6">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all duration-500"
//                 style={{
//                   width: `${((currentStep + 1) / steps.length) * 100}%`,
//                 }}
//               />
//             </div>
//           </div>
//         </form>
//       </div>

//       <style jsx>{`
//         @keyframes fade-in {
//           from {
//             opacity: 0;
//             transform: translateY(10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-fade-in {
//           animation: fade-in 0.3s ease-out;
//         }
//       `}</style>
//     </div>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { z } from "zod";
import {
  User,
  Briefcase,
  GraduationCap,
  Code,
  Award,
  ChevronLeft,
  ChevronRight,
  Check,
  Save,
  Plus,
} from "lucide-react";
import {
  personalInfoSchema,
  experienceSchema,
  educationSchema,
  skillsSchema,
  projectSchema,
  additionalInfoSchema,
} from "@/lib/validations";
import { ResumeData } from "@/types/resume";
import { useResume } from "@/context/ResumeContext";
import ProjectsStep from "./steps/ProjectsStep";
import SkillsStep from "./steps/SkillsStep";
import EducationStep from "./steps/EducationStep";
import PersonalInfoStep from "./steps/PersonalInfoStep";
import ExperienceStep from "./steps/ExperienceStep";
import AdditionalInfoStep from "./steps/AdditionalInfoStep";
import Link from "next/link";
import { toast } from "sonner";
import { getFontByValue } from "@/lib/fontConfig";
import FontSettings from "@/components/FontSettings";

const steps = [
  { id: 0, name: "Personal Info", icon: User },
  { id: 1, name: "Experience", icon: Briefcase },
  { id: 2, name: "Education", icon: GraduationCap },
  { id: 3, name: "Skills", icon: Code },
  { id: 4, name: "Projects", icon: Award },
  { id: 5, name: "Additional Info", icon: Plus }, // Add this
];

// Full resume schema
const fullResumeSchema = z.object({
  personalInfo: personalInfoSchema,
  experience: z.array(experienceSchema).min(1, "Add at least one experience"),
  education: z.array(educationSchema).min(1, "Add at least one education"),
  skills: skillsSchema,
  projects: z.array(projectSchema).optional(),
  additionalInfo: additionalInfoSchema.optional(), // Add this
});

export default function ResumeBuilder() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const router = useRouter();
  const [fontSize, setFontSize] = useState(14);
   const [fontFamily, setFontFamily] = useState('times-new-roman');
  const { setResumeData } = useResume();
  console.log("builder");
  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    trigger,
    getValues,
  } = useForm<ResumeData>({
    resolver: zodResolver(fullResumeSchema),
    defaultValues: {
      personalInfo: {
        fullName: "",
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        portfolio: "",
        summary: "",
      },
      experience: [],
      education: [],
      skills: { technical: [], soft: [] },
      projects: [],
      additionalInfo: {
        certifications: [],
        awards: [],
        languages: [],
        hobbies: [],
        references: [],
      },
      fontSettings: {
        baseFontSize: 14, // Add this
        fontFamily: 'times-new-roman',
      },
    },
    mode: "onChange",
    // mode: "onBlur",
  });


    // Handle font changes
  const handleFontSizeChange = (size: number) => {
    setFontSize(size);
    setValue('fontSettings', { 
      baseFontSize: size, 
      fontFamily: fontFamily 
    });
  };

  const handleFontFamilyChange = (family: string) => {
    setFontFamily(family);
    setValue('fontSettings', { 
      baseFontSize: fontSize, 
      fontFamily: family 
    });
    
    // Load Google Font if needed
    const font = getFontByValue(family);
    if (font?.importUrl) {
      const linkId = `font-${family}`;
      if (!document.getElementById(linkId)) {
        const link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = font.importUrl;
        document.head.appendChild(link);
      }
    }
  };


  // const validateCurrentStep = async () => {
  //   let isValid = false;
  //   console.log("current step:", currentStep);

  //   switch (currentStep) {
  //     case 0:
  //       isValid = await trigger("personalInfo");
  //       break;
  //     case 1:
  //       isValid = await trigger("experience");
  //       if (!isValid) {
  //         const exp = getValues("experience");
  //         if (exp.length === 0) {
  //           toast.error("Please add at least one work experience");
  //         }
  //       }
  //       break;
  //     case 2:
  //       isValid = await trigger("education");
  //       if (!isValid) {
  //         const edu = getValues("education");
  //         if (edu.length === 0) {
  //           toast.error("Please add at least one education entry");
  //         }
  //       }
  //       break;
  //     case 3:
  //       // FIX: Properly validate skills
  //       const skills = getValues("skills");
  //       if (!skills.technical || skills.technical.length === 0) {
  //         toast.error("Please add at least one technical skill");
  //         isValid = false;
  //       } else {
  //         // Trigger validation and only set true if it passes
  //         isValid = await trigger("skills");
  //       }
  //       break;
  //     case 4:
  //       // Projects are optional, so just trigger validation
  //       isValid = await trigger("projects");
  //       // If there are no projects, still allow proceeding
  //       if (!isValid) {
  //         const projects = getValues("projects");
  //         if (!projects || projects.length === 0) {
  //           isValid = true; // Projects are optional
  //         }
  //       }
  //       break;
  //     case 5:
  //       isValid = true; // All fields are optional
  //       break;
  //     default:
  //       isValid = true;
  //   }

  //   console.log("Validation result:", isValid);
  //   return isValid;
  // };

  // auto save data before moving

  const validateCurrentStep = async (stepToValidate?: number) => {
    const step = stepToValidate ?? currentStep;
    let isValid = false;
    console.log("validating step:", step);

    switch (step) {
      case 0:
        console.log('000')
        isValid = await trigger("personalInfo");
        break;
      case 1:
        isValid = await trigger("experience");
        console.log('111',isValid)
        if (!isValid) {
          const exp = getValues("experience");
          if (exp.length === 0) {
            toast.error("Please add at least one work experience");
          }
        }
        break;
      case 2:
        console.log('222')
        isValid = await trigger("education");
        if (!isValid) {
          const edu = getValues("education");
          if (edu.length === 0) {
            toast.error("Please add at least one education entry");
          }
        }
        break;
      case 3:
        const skills = getValues("skills");
        if (!skills.technical || skills.technical.length === 0) {
          toast.error("Please add at least one technical skill");
          isValid = false;
        } else {
          isValid = await trigger("skills");
        }
        break;
      case 4:
        isValid = await trigger("projects");
        if (!isValid) {
          const projects = getValues("projects");
          if (!projects || projects.length === 0) {
            isValid = true; // Projects are optional
          }
        }
        break;
      case 5:
        isValid = true; // All fields are optional
        break;
      default:
        isValid = true;
    }

    console.log("Validation result:", isValid);
    return isValid;
  };

  const autoSaveProgress = async () => {
    try {
      const currentData = getValues();

      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("resumeDraft", JSON.stringify(currentData));
        localStorage.setItem("resumeDraftStep", currentStep.toString());
        localStorage.setItem("resumeDraftTimestamp", new Date().toISOString());
      }

      // Optional: Show subtle notification
      const notification = document.createElement("div");
      notification.className =
        "fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50";
      notification.textContent = "✓ Progress saved";
      document.body.appendChild(notification);

      setTimeout(() => {
        notification.remove();
      }, 2000);

      // Optional: Save to backend (if user is logged in)
      // const token = localStorage.getItem('authToken');
      // if (token) {
      //   await fetch('/api/resume/draft', {
      //     method: 'POST',
      //     headers: {
      //       'Content-Type': 'application/json',
      //       'Authorization': `Bearer ${token}`
      //     },
      //     body: JSON.stringify({ data: currentData, step: currentStep })
      //   });
      // }
    } catch (error) {
      console.error("Auto-save failed:", error);
    }
  };

  const nextStep = async () => {
    console.log('nextt stepp')
    const isValid = await validateCurrentStep();
    console.log("Current step:", currentStep, "Valid:", isValid);

    if (isValid && currentStep < steps.length - 1) {
      // AUTO-SAVE BEFORE MOVING
      await autoSaveProgress();

      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (!isValid) {
      // Scroll to first error
      const firstError = document.querySelector(".border-red-500");
      if (firstError) {
        firstError.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const onSubmit = async (data: ResumeData) => {
      await autoSaveProgress();
    console.log("Submitting Resume Data:", data);
    setResumeData(data);
    router.push("/templates");
  };

  // handle step click
  // const handleStepClick = async (targetStep: number) => {
  //   console.log('targetStep',targetStep)
  //   // Can't go forward without validating
  //   if (targetStep > currentStep) {
  //     // Validate all steps between current and target
  //     for (let i = currentStep; i < targetStep; i++) {
  //       const tempStep = currentStep;
  //       setCurrentStep(i);
  //       const isValid = await validateCurrentStep();
  //       setCurrentStep(tempStep);

  //       if (!isValid) {
  //         toast.error(`Please complete step ${i + 1} before proceeding`);
  //         return;
  //       }
  //     }
  //   }

  //   // Can go backward freely or move forward if validated
  //   setCurrentStep(targetStep);
  //   window.scrollTo({ top: 0, behavior: "smooth" });
  // };

  const handleStepClick = async (targetStep: number) => {
    console.log("targetStep", targetStep);

    // Can't go forward without validating
    if (targetStep > currentStep) {
      // Validate all steps between current and target
      for (let i = currentStep; i < targetStep; i++) {
        const isValid = await validateCurrentStep(i);

        if (!isValid) {
          toast.error(
            `Please complete "${steps[i].name}" step before proceeding`
          );
          return; // Stop here, don't allow jump
        }
      }

      // Auto-save before jumping forward
      await autoSaveProgress();
    }

    // All validations passed or going backward - allow navigation
    setCurrentStep(targetStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // FIX: Add a separate handler for the Generate Resume button
  const handleGenerateResume = async () => {
    console.log("Generate Resume clicked");
    const isValid = await validateCurrentStep();
    if (isValid) {
      // Manually trigger form submission
      handleSubmit(onSubmit)();
    }
  };

  const saveDraft = () => {
    const data = watch();
    if (typeof window !== "undefined") {
      localStorage.setItem("resumeDraft", JSON.stringify(data));
      toast.success("Draft saved successfully! ✓");
    }
  };

  const handleEnhanceWithAI = async (text: string, context: string) => {
    console.log("text", text);
    if (!text || text.trim().length < 10) {
      toast.error("Please enter some text first (minimum 10 characters)");
      return;
    }

    setIsEnhancing(true);

    try {
      const response = await fetch("/api/ai/enhance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          context,
          jobTitle: "Software Engineer", // Optional: get from form
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Update the form field with enhanced text
        console.log("watch", watch("personalInfo.summary"));
        console.log("data.data.enhancedText", data.data.enhancedText);
        setValue("personalInfo.summary", data.data.enhancedText);
        toast.success("Text enhanced successfully!", {
          icon: "✨",
        });
      } else {
        toast.error("Enhancement failed: " + data.message);
      }
    } catch (error) {
      console.error("AI Enhancement Error:", error);
      toast.error("Failed to enhance text. Please try again.");
    } finally {
      setIsEnhancing(false);
    }
  };

  useEffect(() => {
    // Load draft on component mount
    if (typeof window !== "undefined") {
      const savedDraft = localStorage.getItem("resumeDraft");
      const savedStep = localStorage.getItem("resumeDraftStep");

      if (savedDraft) {
        try {
          const parsedData = JSON.parse(savedDraft);

          // Ask user if they want to restore
          // const restore = window.confirm(
          //   'We found a saved draft. Would you like to continue where you left off?'
          // );

          // if (restore) {
          //   // Reset form with saved data
          //   Object.keys(parsedData).forEach((key) => {
          //     setValue(key as any, parsedData[key]);
          //   });

          //   if (savedStep) {
          //     setCurrentStep(parseInt(savedStep));
          //   }

          //   alert('✓ Draft restored successfully!');
          // }

          Object.keys(parsedData).forEach((key) => {
            setValue(key as any, parsedData[key]);
          });

          if (savedStep) {
            setCurrentStep(parseInt(savedStep));
          }
        } catch (error) {
          console.error("Failed to restore draft:", error);
        }
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-gradient rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-primary-gradient bg-clip-text text-transparent">
              ResumeAI Builder
            </span>
          </Link>
          <div className="flex items-center gap-3">
             <FontSettings
              fontSize={fontSize}
              fontFamily={fontFamily}
              onFontSizeChange={handleFontSizeChange}
              onFontFamilyChange={handleFontFamilyChange}
            />
            <button
              type="button"
              onClick={saveDraft}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">Save Draft</span>
            </button>
            {/* <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">Font Size:</label>
              <select
                value={fontSize}
                onChange={(e) => {
                  const newSize = Number(e.target.value);
                  setFontSize(newSize);
                  setValue("fontSettings", { baseFontSize: newSize });
                }}
                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value={12}>Small (12px)</option>
                <option value={14}>Medium (14px)</option>
                <option value={16}>Large (16px)</option>
                <option value={18}>Extra Large (18px)</option>
              </select>
            </div> */}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div
                  className="flex flex-col items-center flex-1 cursor-pointer"
                  onClick={() => handleStepClick(index)}
                >
                  <div
                    //  onClick={() => handleStepClick(index)}
                    className={`w-12 h-12  rounded-full flex items-center justify-center transition-all duration-300 ${
                      index < currentStep
                        ? "bg-green-500 text-white"
                        : index === currentStep
                        ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg scale-110"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {index < currentStep ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      <step.icon className="w-6 h-6" />
                    )}
                  </div>
                  <span
                    className={`mt-2 text-sm font-medium hidden sm:block ${
                      index === currentStep ? "text-blue-600" : "text-gray-500"
                    }`}
                  >
                    {step.name}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 rounded transition-all duration-300 ${
                      index < currentStep ? "bg-green-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="bg-white rounded-2xl shadow-xl p-8 min-h-[600px]">
            {currentStep === 0 && (
              <PersonalInfoStep
                register={register}
                errors={errors.personalInfo}
                // watch={watch}
                getValues={getValues}
                action={handleEnhanceWithAI}
                isEnhancing={isEnhancing}
              />
            )}
            {currentStep === 1 && (
              <ExperienceStep
                control={control}
                register={register}
                // watch={watch}
                getValues={getValues}
                errors={errors.experience}
                setValue={setValue}
              />
            )}
            {currentStep === 2 && (
              <EducationStep
                control={control}
                register={register}
                errors={errors.education}
              />
            )}
            {currentStep === 3 && (
              <SkillsStep
                control={control}
                register={register}
                errors={errors.skills}
              />
            )}
            {currentStep === 4 && (
              <ProjectsStep
                control={control}
                register={register}
                errors={errors.projects}
              />
            )}
            {currentStep === 5 && (
              <AdditionalInfoStep
                control={control}
                register={register}
                errors={errors.additionalInfo}
              />
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 0}
              className={`cursor-pointer px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all ${
                currentStep === 0
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-white text-gray-700 border-2 border-gray-300 hover:border-gray-400 hover:shadow-md"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">
                Step {currentStep + 1} of {steps.length}
              </span>
            </div>

            {currentStep === steps.length - 1 ? (
              <button
                type="button"
                onClick={handleGenerateResume}
                className="px-8 cursor-pointer py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-medium hover:shadow-xl transition-all flex items-center gap-2"
              >
                Generate Resume
                <Check className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={nextStep}
                className="px-8 py-3 cursor-pointer bg-primary-gradient text-white rounded-lg font-medium hover:shadow-xl transition-all flex items-center gap-2"
              >
                Next
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-gradient h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${((currentStep + 1) / steps.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </form>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

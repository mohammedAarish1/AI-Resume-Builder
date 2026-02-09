// import { Control, UseFormRegister, FieldErrors, useFieldArray } from 'react-hook-form';
// import { Plus, Award, Sparkles } from 'lucide-react';
// import { FormInput, FormTextarea, FormSection, ArrayFieldCard, EmptyState } from '@/components/forms';
// import { Project } from '@/types/resume';

// interface ProjectsStepProps {
//   control: Control<any>;
//   register: UseFormRegister<any>;
//   errors?: FieldErrors<Project[]>;
// }

// export default function ProjectsStep({ control, register, errors }: ProjectsStepProps) {
//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: 'projects',
//   });

//   const addProject = () => {
//     append({
//       id: Date.now().toString(),
//       name: '',
//       description: '',
//       technologies: '',
//       link: '',
//     });
//   };

//   return (
//     <FormSection
//       title="Projects"
//       description="Showcase your personal or professional projects (Optional)"
//     >
//       <div className="flex justify-end mb-4">
//         <button
//           type="button"
//           onClick={addProject}
//           className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
//         >
//           <Plus className="w-4 h-4" />
//           Add Project
//         </button>
//       </div>

//       {fields.length === 0 ? (
//         <EmptyState
//           icon={Award}
//           message="No projects added yet"
//           buttonText="Add Your First Project"
//           onAdd={addProject}
//         />
//       ) : (
//         <div className="space-y-6">
//           {fields.map((field, index) => (
//             <ArrayFieldCard
//               key={field.id}
//               title="Project"
//               index={index}
//               onRemove={() => remove(index)}
//             >
//               <div className="grid md:grid-cols-2 gap-4">
//                 <FormInput
//                   label="Project Name"
//                   name={`projects.${index}.name`}
//                   placeholder="E-commerce Platform"
//                   required
//                   register={register}
//                   error={errors?.[index]?.name}
//                 />

//                 <FormInput
//                   label="Project Link"
//                   name={`projects.${index}.link`}
//                   type="url"
//                   placeholder="https://github.com/username/project"
//                   register={register}
//                   error={errors?.[index]?.link}
//                 />

//                 <div className="md:col-span-2">
//                   <FormInput
//                     label="Technologies Used"
//                     name={`projects.${index}.technologies`}
//                     placeholder="React, Node.js, MongoDB, Tailwind CSS"
//                     required
//                     register={register}
//                     error={errors?.[index]?.technologies}
//                   />
//                 </div>

//                 <div className="md:col-span-2">
//                   <div className="flex items-center justify-between mb-2">
//                     <label className="block text-sm font-medium text-gray-700">
//                       Description <span className="text-red-500">*</span>
//                     </label>
//                     <button 
//                       type="button"
//                       className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
//                     >
//                       <Sparkles className="w-4 h-4" />
//                       Enhance with AI
//                     </button>
//                   </div>
//                   <FormTextarea
//                     label=""
//                     name={`projects.${index}.description`}
//                     placeholder="Describe what the project does, your role, and key achievements..."
//                     required
//                     register={register}
//                     error={errors?.[index]?.description}
//                     rows={3}
//                   />
//                 </div>
//               </div>
//             </ArrayFieldCard>
//           ))}
//         </div>
//       )}

//       <div className="bg-green-50 border border-green-200 rounded-lg p-4">
//         <p className="text-sm text-green-800">
//           🎉 <strong>Great job!</strong> You've completed all sections. Click "Generate Resume" to create your resume!
//         </p>
//       </div>
//     </FormSection>
//   );
// }

import { Control, UseFormRegister, FieldErrors, useFieldArray } from 'react-hook-form';
import { Plus, Award, Sparkles } from 'lucide-react';
import { Project } from '@/types/resume';
import { FormSection } from '@/components/form/FormSection';
import { EmptyState } from '@/components/form/EmptyState';
import { ArrayFieldCard } from '@/components/form/ArrayFieldCard';
import { FormInput } from '@/components/form/FormInput';
import { FormTextarea } from '@/components/form/FormTextarea';

interface ProjectsStepProps {
  control: Control<any>;
  register: UseFormRegister<any>;
  errors?: FieldErrors<Project[]>;
}

export default function ProjectsStep({ control, register, errors }: ProjectsStepProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'projects',
  });

  const addProject = () => {
    append({
      id: Date.now().toString(),
      name: '',
      link: '',
      technologies: '',
      description: '',
    });
  };

  return (
    <FormSection
      title="Projects"
      description="Showcase your personal or professional projects (Optional)"
    >
      <div className="flex justify-end mb-4">
        <button
          type="button"
          onClick={addProject}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      {fields.length === 0 ? (
        <EmptyState
          icon={Award}
          message="No projects added yet"
          buttonText="Add Your First Project"
          onAdd={addProject}
        />
      ) : (
        <div className="space-y-6">
          {fields.map((field, index) => (
            <ArrayFieldCard
              key={field.id}
              title="Project"
              index={index}
              onRemove={() => remove(index)}
            >
              <div className="grid md:grid-cols-2 gap-4">
                <FormInput
                  label="Project Name"
                  name={`projects.${index}.name`}
                  placeholder="E-commerce Platform"
                  required
                  register={register}
                  error={errors?.[index]?.name}
                />

                <FormInput
                  label="Project Link"
                  name={`projects.${index}.link`}
                  type="url"
                  placeholder="https://github.com/username/project"
                  register={register}
                  error={errors?.[index]?.link}
                />

                <div className="md:col-span-2">
                  <FormInput
                    label="Technologies Used"
                    name={`projects.${index}.technologies`}
                    placeholder="React, Node.js, MongoDB, Tailwind CSS"
                    required
                    register={register}
                    error={errors?.[index]?.technologies}
                  />
                </div>

                <div className="md:col-span-2">
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Description <span className="text-red-500">*</span>
                    </label>
                    <button 
                      type="button"
                      className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      <Sparkles className="w-4 h-4" />
                      Enhance with AI
                    </button>
                  </div>
                  <FormTextarea
                    label=""
                    name={`projects.${index}.description`}
                    placeholder="Describe what the project does, your role, and key achievements..."
                    required
                    register={register}
                    error={errors?.[index]?.description}
                    rows={3}
                  />
                </div>
              </div>
            </ArrayFieldCard>
          ))}
        </div>
      )}

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-sm text-green-800">
          🎉 <strong>Great job!</strong> You've completed all sections. Click "Generate Resume" to create your resume!
        </p>
      </div>
    </FormSection>
  );
}
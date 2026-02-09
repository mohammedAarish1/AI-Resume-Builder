import { Control, UseFormRegister, FieldErrors, useFieldArray } from 'react-hook-form';
import { Plus, GraduationCap } from 'lucide-react';
import { Education } from '@/types/resume';
import { FormSection } from '@/components/form/FormSection';
import { EmptyState } from '@/components/form/EmptyState';
import { ArrayFieldCard } from '@/components/form/ArrayFieldCard';
import { FormInput } from '@/components/form/FormInput';

interface EducationStepProps {
  control: Control<any>;
  register: UseFormRegister<any>;
  errors?: FieldErrors<Education[]>;
}

export default function EducationStep({ control, register, errors }: EducationStepProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'education',
  });

  const addEducation = () => {
    append({
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      gpa: '',
    });
  };

  return (
    <FormSection
      title="Education"
      description="Add your educational background"
    >
      <div className="flex justify-end mb-4">
        <button
          type="button"
          onClick={addEducation}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Education
        </button>
      </div>

      {fields.length === 0 ? (
        <EmptyState
          icon={GraduationCap}
          message="No education added yet"
          buttonText="Add Your Education"
          onAdd={addEducation}
        />
      ) : (
        <div className="space-y-6">
          {fields.map((field, index) => (
            <ArrayFieldCard
              key={field.id}
              title="Education"
              index={index}
              onRemove={() => remove(index)}
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <FormInput
                    label="Institution"
                    name={`education.${index}.institution`}
                    placeholder="Stanford University"
                    required
                    register={register}
                    error={errors?.[index]?.institution}
                  />
                </div>

                <FormInput
                  label="Degree"
                  name={`education.${index}.degree`}
                  placeholder="Bachelor of Science"
                  required
                  register={register}
                  error={errors?.[index]?.degree}
                />

                <FormInput
                  label="Field of Study"
                  name={`education.${index}.field`}
                  placeholder="Computer Science"
                  required
                  register={register}
                  error={errors?.[index]?.field}
                />

                <FormInput
                  label="Start Date"
                  name={`education.${index}.startDate`}
                  type="month"
                  required
                  register={register}
                  error={errors?.[index]?.startDate}
                />

                <FormInput
                  label="End Date"
                  name={`education.${index}.endDate`}
                  type="month"
                  required
                  register={register}
                  error={errors?.[index]?.endDate}
                />

                <FormInput
                  label="GPA (Optional)"
                  name={`education.${index}.gpa`}
                  placeholder="3.8/4.0"
                  register={register}
                  error={errors?.[index]?.gpa}
                />
              </div>
            </ArrayFieldCard>
          ))}
        </div>
      )}
    </FormSection>
  );
}
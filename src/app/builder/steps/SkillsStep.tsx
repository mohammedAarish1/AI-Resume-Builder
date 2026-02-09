import { Control, UseFormRegister, FieldErrors, useFieldArray } from 'react-hook-form';
import { Plus, X } from 'lucide-react';
import { Skill } from '@/types/resume';
import { useState } from 'react';
import { FormSection } from '@/components/form/FormSection';

interface SkillsStepProps {
  control: Control<any>;
  register: UseFormRegister<any>;
  errors?: FieldErrors<Skill>;
}

export default function SkillsStep({ control, register, errors }: SkillsStepProps) {
  const [techSkillInput, setTechSkillInput] = useState('');
  const [softSkillInput, setSoftSkillInput] = useState('');

  const { fields: techFields, append: appendTech, remove: removeTech } = useFieldArray({
    control,
    name: 'skills.technical',
  });
// console.log('append',append)
  const { fields: softFields, append: appendSoft, remove: removeSoft } = useFieldArray({
    control,
    name: 'skills.soft',
  });

  const addTechnicalSkill = () => {
    console.log('techSkillInput',techSkillInput)
    if (techSkillInput.trim()) {
      appendTech({value:techSkillInput.trim()});
      setTechSkillInput('');
    }
  };

  const addSoftSkill = () => {
    if (softSkillInput.trim()) {
      appendSoft({value:softSkillInput.trim()});
      setSoftSkillInput('');
    }
  };

  const handleTechKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTechnicalSkill();
    }
  };

  const handleSoftKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSoftSkill();
    }
  };

  return (
    <FormSection
      title="Skills"
      description="Add your technical and soft skills"
    >
      <div className="space-y-6">
        {/* Technical Skills */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Technical Skills <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={techSkillInput}
              onChange={(e) => setTechSkillInput(e.target.value)}
              onKeyPress={handleTechKeyPress}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="e.g., React, Python, AWS"
            />
            <button
              type="button"
              onClick={addTechnicalSkill}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {techFields.map((field, index) => (
              <span
                key={field.id}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-2"
              >
                {field.value}
                <button
                  type="button"
                  onClick={() => removeTech(index)}
                  className="hover:text-blue-900"
                >
                  <X className="w-4 h-4" />
                </button>
              </span>
            ))}
          </div>
          {errors?.technical && (
            <p className="mt-1 text-sm text-red-600">{errors.technical.message}</p>
          )}
        </div>

        {/* Soft Skills */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Soft Skills
          </label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={softSkillInput}
              onChange={(e) => setSoftSkillInput(e.target.value)}
              onKeyPress={handleSoftKeyPress}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="e.g., Leadership, Communication"
            />
            <button
              type="button"
              onClick={addSoftSkill}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {softFields.map((field, index) => (
              <span
                key={field.id}
                className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-2"
              >
                {field.value}
                <button
                  type="button"
                  onClick={() => removeSoft(index)}
                  className="hover:text-green-900"
                >
                  <X className="w-4 h-4" />
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            💡 <strong>Tip:</strong> Press Enter or click the + button to add skills. Include both hard and soft skills relevant to your target role.
          </p>
        </div>
      </div>
    </FormSection>
  );
}

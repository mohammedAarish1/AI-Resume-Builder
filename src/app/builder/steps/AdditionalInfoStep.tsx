import { Control, UseFormRegister, FieldErrors, useFieldArray } from 'react-hook-form';
import { Plus, Award as AwardIcon, Languages, Heart, FileCheck, Users } from 'lucide-react';
import { ArrayFieldCard } from '@/components/form/ArrayFieldCard';
import { FormInput } from '@/components/form/FormInput';
import { FormSection } from '@/components/form/FormSection';

interface AdditionalInfoStepProps {
  control: Control<any>;
  register: UseFormRegister<any>;
  errors?: any;
}

export default function AdditionalInfoStep({ control, register, errors }: AdditionalInfoStepProps) {
  // Certifications
  const { fields: certFields, append: appendCert, remove: removeCert } = useFieldArray({
    control,
    name: 'additionalInfo.certifications',
  });

  // Awards
  const { fields: awardFields, append: appendAward, remove: removeAward } = useFieldArray({
    control,
    name: 'additionalInfo.awards',
  });

  // Languages
  const { fields: langFields, append: appendLang, remove: removeLang } = useFieldArray({
    control,
    name: 'additionalInfo.languages',
  });

  // Hobbies
  const { fields: hobbyFields, append: appendHobby, remove: removeHobby } = useFieldArray({
    control,
    name: 'additionalInfo.hobbies',
  });

  // References
  const { fields: refFields, append: appendRef, remove: removeRef } = useFieldArray({
    control,
    name: 'additionalInfo.references',
  });

  return (
    <FormSection
      title="Additional Information"
      description="Add optional sections to make your resume stand out (All sections are optional)"
    >
      <div className="space-y-8">
        {/* Certifications */}
        <div className="border-t pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Certifications</h3>
            </div>
            <button
              type="button"
              onClick={() => appendCert({ id: Date.now().toString(), name: 'Aws certificate', issuer: 'AWS', date: '', credentialId: '' })}
              className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>

          {certFields.length === 0 ? (
            <p className="text-sm text-gray-500 italic">No certifications added</p>
          ) : (
            <div className="space-y-4">
              {certFields.map((field, index) => (
                <ArrayFieldCard key={field.id} title="Certification" index={index} onRemove={() => removeCert(index)}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormInput
                      label="Certification Name"
                      name={`additionalInfo.certifications.${index}.name`}
                      placeholder="AWS Certified Solutions Architect"
                      register={register}
                      error={errors?.additionalInfo?.certifications?.[index]?.name}
                    />
                    <FormInput
                      label="Issuing Organization"
                      name={`additionalInfo.certifications.${index}.issuer`}
                      placeholder="Amazon Web Services"
                      register={register}
                      error={errors?.additionalInfo?.certifications?.[index]?.issuer}
                    />
                    <FormInput
                      label="Issue Date"
                      name={`additionalInfo.certifications.${index}.date`}
                      type="month"
                      register={register}
                      error={errors?.additionalInfo?.certifications?.[index]?.date}
                    />
                    <FormInput
                      label="Credential ID (Optional)"
                      name={`additionalInfo.certifications.${index}.credentialId`}
                      placeholder="ABC-123-XYZ"
                      register={register}
                    />
                  </div>
                </ArrayFieldCard>
              ))}
            </div>
          )}
        </div>

        {/* Awards */}
        <div className="border-t pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AwardIcon className="w-5 h-5 text-yellow-600" />
              <h3 className="text-lg font-semibold text-gray-900">Awards & Achievements</h3>
            </div>
            <button
              type="button"
              onClick={() => appendAward({ id: Date.now().toString(), title: 'Employee of the year', issuer: 'tech for', date: '', description: 'ye s e se se se se se se se se se se se se s' })}
              className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>

          {awardFields.length === 0 ? (
            <p className="text-sm text-gray-500 italic">No awards added</p>
          ) : (
            <div className="space-y-4">
              {awardFields.map((field, index) => (
                <ArrayFieldCard key={field.id} title="Award" index={index} onRemove={() => removeAward(index)}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormInput
                      label="Award Title"
                      name={`additionalInfo.awards.${index}.title`}
                      placeholder="Employee of the Year"
                      register={register}
                      error={errors?.additionalInfo?.awards?.[index]?.title}
                    />
                    <FormInput
                      label="Issuing Organization"
                      name={`additionalInfo.awards.${index}.issuer`}
                      placeholder="Company Name"
                      register={register}
                      error={errors?.additionalInfo?.awards?.[index]?.issuer}
                    />
                    <FormInput
                      label="Date"
                      name={`additionalInfo.awards.${index}.date`}
                      type="month"
                      register={register}
                      error={errors?.additionalInfo?.awards?.[index]?.date}
                    />
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
                      <textarea
                        {...register(`additionalInfo.awards.${index}.description`)}
                        rows={2}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                        placeholder="Brief description of the achievement"
                      />
                    </div>
                  </div>
                </ArrayFieldCard>
              ))}
            </div>
          )}
        </div>

        {/* Languages */}
        <div className="border-t pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Languages className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-900">Languages</h3>
            </div>
            <button
              type="button"
              onClick={() => appendLang({ id: Date.now().toString(), name: 'English', proficiency: 'Native' })}
              className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>

          {langFields.length === 0 ? (
            <p className="text-sm text-gray-500 italic">No languages added</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {langFields.map((field, index) => (
                <div key={field.id} className="border border-gray-200 rounded-lg p-4 flex items-center gap-4">
                  <div className="flex-1 grid grid-cols-2 gap-3">
                    <FormInput
                      label="Language"
                      name={`additionalInfo.languages.${index}.name`}
                      placeholder="English"
                      register={register}
                      error={errors?.additionalInfo?.languages?.[index]?.name}
                    />
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Proficiency</label>
                      <select
                        {...register(`additionalInfo.languages.${index}.proficiency`)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      >
                        <option value="">Select</option>
                        <option value="Native">Native</option>
                        <option value="Fluent">Fluent</option>
                        <option value="Professional">Professional</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Basic">Basic</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeLang(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Plus className="w-5 h-5 rotate-45" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Hobbies */}
        <div className="border-t pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-600" />
              <h3 className="text-lg font-semibold text-gray-900">Hobbies & Interests</h3>
            </div>
            <button
              type="button"
              onClick={() => appendHobby({ id: Date.now().toString(), value: 'Cricket' })}
              className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>

          {hobbyFields.length === 0 ? (
            <p className="text-sm text-gray-500 italic">No hobbies added</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-3">
              {hobbyFields.map((field, index) => (
                <div key={field.id} className="flex items-center gap-2">
                  <input
                    {...register(`additionalInfo.hobbies.${index}.value`)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="e.g., Photography"
                  />
                  <button
                    type="button"
                    onClick={() => removeHobby(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Plus className="w-5 h-5 rotate-45" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* References */}
        <div className="border-t pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" />
              <h3 className="text-lg font-semibold text-gray-900">References</h3>
            </div>
            <button
              type="button"
              onClick={() => appendRef({ id: Date.now().toString(), name: '', position: '', company: '', email: '', phone: '' })}
              className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>

          {refFields.length === 0 ? (
            <p className="text-sm text-gray-500 italic">No references added</p>
          ) : (
            <div className="space-y-4">
              {refFields.map((field, index) => (
                <ArrayFieldCard key={field.id} title="Reference" index={index} onRemove={() => removeRef(index)}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormInput
                      label="Name"
                      name={`additionalInfo.references.${index}.name`}
                      placeholder="John Smith"
                      register={register}
                    />
                    <FormInput
                      label="Position"
                      name={`additionalInfo.references.${index}.position`}
                      placeholder="Senior Manager"
                      register={register}
                    />
                    <FormInput
                      label="Company"
                      name={`additionalInfo.references.${index}.company`}
                      placeholder="Tech Corp"
                      register={register}
                    />
                    <FormInput
                      label="Email"
                      name={`additionalInfo.references.${index}.email`}
                      type="email"
                      placeholder="john@company.com"
                      register={register}
                    />
                    <FormInput
                      label="Phone"
                      name={`additionalInfo.references.${index}.phone`}
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      register={register}
                    />
                  </div>
                </ArrayFieldCard>
              ))}
            </div>
          )}
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <p className="text-sm text-purple-800">
            💡 <strong>Tip:</strong> These sections are optional but can make your resume stand out. Add only what's relevant to your target role.
          </p>
        </div>
      </div>
    </FormSection>
  );
}
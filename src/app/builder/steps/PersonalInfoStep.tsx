// import React from "react";
// import { UseFormRegister, FieldErrors, UseFormWatch } from "react-hook-form";
// import { Sparkles } from "lucide-react";
// import { PersonalInfo } from "@/types/resume";
// import { FormSection } from "@/components/form/FormSection";
// import { FormInput } from "@/components/form/FormInput";
// import { FormTextarea } from "@/components/form/FormTextarea";

// interface PersonalInfoStepProps {
//   register: UseFormRegister<any>;
//   errors?: FieldErrors<PersonalInfo>;
//   // watch: UseFormWatch<any>;
//   getValues: UseFormGetValues<any>;
//    action?: (text: string, context: string) => Promise<void>;
// }

// export default function PersonalInfoStep({
//   register,
//   errors,
//   // watch,
//   getValues,
//   action,
// }: PersonalInfoStepProps) {
//   const summary = getValues("personalInfo.summary") || "";

//   console.log('summary',summary)

//   return (
//     <FormSection
//       title="Personal Information"
//       description="Let's start with your basic details"
//     >
//       <div className="grid md:grid-cols-2 gap-6">
//         <FormInput
//           label="Full Name"
//           name="personalInfo.fullName"
//           placeholder="John Doe"
//           required
//           register={register}
//           error={errors?.fullName}
//         />

//         <FormInput
//           label="Email"
//           name="personalInfo.email"
//           type="email"
//           placeholder="john@example.com"
//           required
//           register={register}
//           error={errors?.email}
//         />

//         <FormInput
//           label="Phone"
//           name="personalInfo.phone"
//           type="tel"
//           placeholder="+1 (555) 123-4567"
//           required
//           register={register}
//           error={errors?.phone}
//         />

//         <FormInput
//           label="Location"
//           name="personalInfo.location"
//           placeholder="New York, NY"
//           required
//           register={register}
//           error={errors?.location}
//         />

//         <FormInput
//           label="LinkedIn URL"
//           name="personalInfo.linkedin"
//           type="url"
//           placeholder="linkedin.com/in/johndoe"
//           register={register}
//           error={errors?.linkedin}
//         />

//         <FormInput
//           label="Portfolio/Website"
//           name="personalInfo.portfolio"
//           type="url"
//           placeholder="johndoe.com"
//           register={register}
//           error={errors?.portfolio}
//         />
//       </div>

//       <div>
//         <div className="flex items-center justify-between mb-2">
//           <label className="block text-sm font-medium text-gray-700">
//             Professional Summary <span className="text-red-500">*</span>
//           </label>
//           <button
//             type="button"
//             onClick={()=>action(summary)}
//             className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
//           >
//             <Sparkles className="w-4 h-4" />
//             Enhance with AI
//           </button>
//         </div>
//         <FormTextarea
//           label=""
//           name="personalInfo.summary"
//           placeholder="Write a brief summary about yourself, your experience, and what you're looking for..."
//           required
//           register={register}
//           error={errors?.summary}
//           rows={4}
//           maxLength={500}
//           showCount
//           value={summary}
//         />
//         <p className="text-sm text-gray-500 mt-2">
//           50-500 characters recommended
//         </p>
//       </div>
//     </FormSection>
//   );
// }


// PersonalInfoStep.tsx (Updated for premium styling)

import React from "react";
import { UseFormRegister, FieldErrors, UseFormGetValues } from "react-hook-form";
import { Sparkles } from "lucide-react";
import { PersonalInfo } from "@/types/resume";
import { FormSection } from "@/components/form/FormSection";
import { FormInput } from "@/components/form/FormInput";
import { FormTextarea } from "@/components/form/FormTextarea";
import AIEnhanceButton from "@/components/buttons/AIEnhanceButton";

interface PersonalInfoStepProps {
  register: UseFormRegister<any>;
  errors?: FieldErrors<PersonalInfo>;
  getValues: UseFormGetValues<any>;
  action?: (text: string, context: string) => Promise<void>;
  isEnhancing:boolean
}

export default function PersonalInfoStep({
  register,
  errors,
  getValues,
  action,
  isEnhancing
}: PersonalInfoStepProps) {
  const summary = getValues("personalInfo.summary") || "";
  console.log('isEnhancing',isEnhancing)
  const handleAiAction = () => {
    if (action) {
      action(summary, "Enhance this professional resume summary for a job application.");
    }
  };

  return (
    // Assuming FormSection component implements the premium card styling
    <FormSection
      title="Personal Details" // Shortened title
      description="Let's capture your core contact and professional identity information."
    >
      <div className="grid md:grid-cols-2 gap-x-8 gap-y-6 mb-10">
        {/* All FormInput instances remain, benefiting from its new look */}
        <FormInput
          label="Full Name"
          name="personalInfo.fullName"
          placeholder="John Doe"
          required
          register={register}
          error={errors?.fullName}
        />

        <FormInput
          label="Email Address"
          name="personalInfo.email"
          type="email"
          placeholder="john.doe@example.com"
          required
          register={register}
          error={errors?.email}
        />

        <FormInput
          label="Phone Number"
          name="personalInfo.phone"
          type="tel"
          placeholder="+1 (555) 123-4567"
          required
          register={register}
          error={errors?.phone}
        />

        <FormInput
          label="Location (City, Country)"
          name="personalInfo.location"
          placeholder="New York, NY, USA"
          required
          register={register}
          error={errors?.location}
        />

        <FormInput
          label="LinkedIn URL"
          name="personalInfo.linkedin"
          type="url"
          placeholder="linkedin.com/in/johndoe"
          register={register}
          error={errors?.linkedin}
        />

        <FormInput
          label="Portfolio/Website URL"
          name="personalInfo.portfolio"
          type="url"
          placeholder="johndoe.com"
          register={register}
          error={errors?.portfolio}
        />
      </div>

      {/* Professional Summary Section - Separated by a subtle divider */}
      <hr className="border-gray-200 mb-6" />

      <div>
        <div className="flex items-end justify-between mb-3">
          <label htmlFor="personalInfo.summary" className="block text-lg font-bold text-gray-800 tracking-tight">
            Professional Summary <span className="text-red-500">*</span>
          </label>
          
          {/* AI Enhance Button: Now a premium, gradient-based button */}
          {action && (
            <AIEnhanceButton isEnhancing={isEnhancing} action={handleAiAction} />
            
          )}
        </div>
        
        <FormTextarea
          id="personalInfo.summary"
          label=""
          name="personalInfo.summary"
          placeholder="Write a powerful summary: highlight achievements, key skills, and career focus. Aim for impact and conciseness."
          required
          register={register}
          error={errors?.summary}
          rows={6} // Increased rows for more space
          maxLength={500}
          showCount
          value={summary}
        />
        <p className="text-sm text-gray-500 mt-2 italic">
          Tip: Focus on quantifiable achievements to grab a recruiter's attention.
        </p>
      </div>
    </FormSection>
  );
}
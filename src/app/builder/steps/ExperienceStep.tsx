// import {
//   Control,
//   UseFormRegister,
//   FieldErrors,
//   useFieldArray,
//   // UseFormWatch,
//   UseFormGetValues,
// } from "react-hook-form";
// import { Plus, Briefcase, Sparkles, Trash2 } from "lucide-react";
// import { Experience } from "@/types/resume";
// import { FormSection } from "@/components/form/FormSection";
// import { EmptyState } from "@/components/form/EmptyState";
// import { ArrayFieldCard } from "@/components/form/ArrayFieldCard";
// import { FormInput } from "@/components/form/FormInput";
// import { FormTextarea } from "@/components/form/FormTextarea";
// import { useState } from "react";
// import { toast } from "sonner";

// interface ExperienceStepProps {
//   control: Control<any>;
//   register: UseFormRegister<any>;
//   // watch: UseFormWatch<any>;
//   getValues: UseFormGetValues<any>;
//   errors?: FieldErrors<Experience[]>;
//   setValue: any;
// }

// export default function ExperienceStep({
//   control,
//   register,
//   // watch,
//   getValues,
//   errors,
//   setValue,
// }: ExperienceStepProps) {
//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: "experience",
//   });

//   const addExperience = () => {
//     append({
//       id: Date.now().toString(),
//       company: "",
//       position: "",
//       location: "",
//       startDate: "",
//       endDate: "",
//       current: false,
//       // description: "",
//       bulletPoints: [""], // ADD THIS
//     });
//   };

//   // In any step component (e.g., PersonalInfoStep.tsx)
//   const [isEnhancing, setIsEnhancing] = useState(false);

//   // Add at the top of the component
// const handleEnhanceExperience = async (expId: string) => {
//   console.log('expId',expId)
//   const index = fields.findIndex(f => f.id === expId);
//   const bullets = getValues(`experience.${index}.bulletPoints`) || [];

//   if (!bullets.some((b: string) => b.trim())) {
//     alert('Please add at least one bullet point first');
//     return;
//   }

//   try {
//     const response = await fetch('/api/ai/enhance-bullets', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         bulletPoints: bullets.filter((b: string) => b.trim()),
//         position: getValues(`experience.${index}.position`),
//         company: getValues(`experience.${index}.company`),
//       }),
//     });

//     const data = await response.json();

//     if (data.success && data.data.enhancedBullets) {
//       setValue(`experience.${index}.bulletPoints`, data.data.enhancedBullets);
//       alert('✨ Bullet points enhanced successfully!');
//     }
//   } catch (error) {
//     console.error('AI Enhancement Error:', error);
//     alert('Failed to enhance. Please try again.');
//   }
// };

//   const handleEnhanceWithAI = async (text: string, context: string) => {
//     if (!text || text.trim().length < 10) {
//       toast.error("Please enter some text first (minimum 10 characters)");
//       return;
//     }

//     setIsEnhancing(true);

//     try {
//       const response = await fetch("/api/ai/enhance", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           text,
//           context,
//           jobTitle: "Software Engineer", // Optional: get from form
//         }),
//       });

//       const data = await response.json();

//       if (data.success) {
//         // Update the form field with enhanced text
//         setValue("personalInfo.summary", data.data.enhancedText);
//         toast.success("✨ Text enhanced successfully!");
//       } else {
//         toast.error("Enhancement failed: " + data.message);
//       }
//     } catch (error) {
//       console.error("AI Enhancement Error:", error);
//       toast.error("Failed to enhance text. Please try again.");
//     } finally {
//       setIsEnhancing(false);
//     }
//   };

//   return (
//     <FormSection
//       title="Work Experience"
//       description="Add your professional experience"
//     >
//       <div className="flex justify-end mb-4">
//         <button
//           type="button"
//           onClick={addExperience}
//           className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
//         >
//           <Plus className="w-4 h-4" />
//           Add Experience
//         </button>
//       </div>

//       {fields.length === 0 ? (
//         <EmptyState
//           icon={Briefcase}
//           message="No experience added yet"
//           buttonText="Add Your First Experience"
//           onAdd={addExperience}
//         />
//       ) : (
//         <div className="space-y-6">
//           {fields.map((field, index) => (
//             <ArrayFieldCard
//               key={field.id}
//               title="Experience"
//               index={index}
//               onRemove={() => {
//                 console.log("field", field);
//                 remove(index);
//               }}
//             >
//               <div className="grid md:grid-cols-2 gap-4">
//                 <FormInput
//                   label="Company Name"
//                   name={`experience.${index}.company`}
//                   placeholder="Google"
//                   required
//                   register={register}
//                   error={errors?.[index]?.company}
//                 />

//                 <FormInput
//                   label="Position"
//                   name={`experience.${index}.position`}
//                   placeholder="Software Engineer"
//                   required
//                   register={register}
//                   error={errors?.[index]?.position}
//                 />

//                 <FormInput
//                   label="Location"
//                   name={`experience.${index}.location`}
//                   placeholder="San Francisco, CA"
//                   required
//                   register={register}
//                   error={errors?.[index]?.location}
//                 />

//                 <div className="flex gap-4">
//                   <FormInput
//                     label="Start Date"
//                     name={`experience.${index}.startDate`}
//                     type="month"
//                     required
//                     register={register}
//                     error={errors?.[index]?.startDate}
//                     className="flex-1"
//                   />
//                   <FormInput
//                     label="End Date"
//                     name={`experience.${index}.endDate`}
//                     type="month"
//                     register={register}
//                     error={errors?.[index]?.endDate}
//                     className="flex-1"
//                   />
//                 </div>
//               </div>

//               <div className="flex items-center">
//                 <input
//                   id={`current-${index}`}
//                   type="checkbox"
//                   {...register(`experience.${index}.current`)}
//                   className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                 />
//                 <label
//                   htmlFor={`current-${index}`}
//                   className="ml-2 text-sm text-gray-700"
//                 >
//                   I currently work here
//                 </label>
//               </div>

//               {/* <div>
//                 <div className="flex items-center justify-between mb-2">
//                   <label className="block text-sm font-medium text-gray-700">
//                     Description <span className="text-red-500">*</span>
//                   </label>

//                   <button
//                     type="button"
//                     onClick={
//                       () => console.log("watch", watch("experience"))

//                     }
//                     disabled={isEnhancing}
//                     className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
//                   >
//                     <Sparkles className="w-4 h-4" />
//                     {isEnhancing ? "Enhancing..." : "Enhance with AI"}
//                   </button>
//                 </div>
//                 <FormTextarea
//                   label=""
//                   name={`experience.${index}.description`}
//                   placeholder="Describe your responsibilities and achievements..."
//                   required
//                   register={register}
//                   error={errors?.[index]?.description}
//                   rows={3}
//                 />
//               </div> */}

//               <div>
//                 <div className="flex items-center justify-between mb-2">
//                   <label className="block text-sm font-medium text-gray-700">
//                     Job Description <span className="text-red-500">*</span>
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => handleEnhanceExperience(field.id)}
//                     className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
//                   >
//                     <Sparkles className="w-4 h-4" />
//                     Enhance with AI
//                   </button>
//                 </div>

//                 {/* Bullet Points Input */}
//                 <div className="space-y-2">
//                   {(getValues(`experience.${index}.bulletPoints`) || [""]).map(
//                     (bullet: string, bIndex: number) => (
//                       <div key={bIndex} className="flex gap-2 items-start">
//                         <span className="text-blue-600 mt-3 flex-shrink-0">
//                           •
//                         </span>
//                         <input
//                           {...register(
//                             `experience.${index}.bulletPoints.${bIndex}`
//                           )}
//                           className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
//                           placeholder="Led team of 5 developers to build microservices architecture..."
//                         />
//                         {bIndex >= 0 && (
//                           <button
//                             type="button"
//                             onClick={() => {
//                               const current =
//                                 getValues(`experience.${index}.bulletPoints`) || [];
//                               setValue(
//                                 `experience.${index}.bulletPoints`,
//                                 current.filter(
//                                   (_: any, i: number) => i !== bIndex
//                                 )
//                               );
//                             }}
//                             className="text-red-600 hover:text-red-700 mt-2"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         )}
//                       </div>
//                     )
//                   )}

//                   <button
//                     type="button"
//                     onClick={() => {
//                       const current = getValues(
//                         `experience.${index}.bulletPoints`
//                       ) || [""];
//                       setValue(`experience.${index}.bulletPoints`, [
//                         ...current,
//                         "",
//                       ]);
//                     }}
//                     className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 mt-2"
//                   >
//                     <Plus className="w-4 h-4" />
//                     Add Another Point
//                   </button>
//                 </div>

//                 <p className="text-xs text-gray-500 mt-2">
//                   💡 Tip: Write 3-5 bullet points highlighting your key
//                   achievements and responsibilities
//                 </p>
//               </div>
//             </ArrayFieldCard>
//           ))}
//         </div>
//       )}
//     </FormSection>
//   );
// }

import {
  Control,
  UseFormRegister,
  FieldErrors,
  useFieldArray,
  UseFormGetValues,
  useWatch, // Import this
  UseFormSetValue,
} from "react-hook-form";
import { Plus, Briefcase, Sparkles, Trash2, Loader } from "lucide-react";
import { Experience } from "@/types/resume";
import { FormSection } from "@/components/form/FormSection";
import { EmptyState } from "@/components/form/EmptyState";
import { ArrayFieldCard } from "@/components/form/ArrayFieldCard";
import { FormInput } from "@/components/form/FormInput";
import { useState } from "react";
import AIEnhanceButton from "../../../components/buttons/AIEnhanceButton"

interface ExperienceStepProps {
  control: Control<any>;
  register: UseFormRegister<any>;
  getValues: UseFormGetValues<any>;
  errors?: FieldErrors<Experience[]>;
  setValue: UseFormSetValue<any>;
}

// 1. Create a Sub-Component for individual Experience Cards
// This isolates re-renders. Typing in "Company" won't re-render the list or other cards.
const ExperienceItem = ({
  index,
  fieldId,
  control,
  register,
  errors,
  setValue,
  getValues,
  remove,
}: {
  index: number;
  fieldId: string;
  control: Control<any>;
  register: UseFormRegister<any>;
  errors?: any;
  setValue: any;
  getValues: any;
  remove: (index: number) => void;
}) => {
  // 2. Use useWatch here. This makes ONLY this component re-render
  // when bullet points change, not the whole form.
  const [isEnhancing, setIsEnhancing] = useState(false);
  const bulletPoints = useWatch({
    control,
    name: `experience.${index}.bulletPoints`,
    defaultValue: [""],
  });

  const handleEnhanceExperience = async () => {
    setIsEnhancing(true);
    const bullets = getValues(`experience.${index}.bulletPoints`) || [];

    if (!bullets.some((b: string) => b.trim())) {
      alert("Please add at least one bullet point first");
      return;
    }

    try {
      // Your existing API call logic
      const response = await fetch("/api/ai/enhance-bullets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bulletPoints: bullets.filter((b: string) => b.trim()),
          position: getValues(`experience.${index}.position`),
          company: getValues(`experience.${index}.company`),
        }),
      });

      const data = await response.json();

      if (data.success && data.data.enhancedBullets) {
        setValue(`experience.${index}.bulletPoints`, data.data.enhancedBullets);
        setIsEnhancing(false);
      }
    } catch (error) {
      console.error("AI Enhancement Error:", error);
    }
  };

  return (
    <ArrayFieldCard
      title="Experience"
      index={index}
      onRemove={() => remove(index)}
    >
      <div className="grid md:grid-cols-2 gap-4">
        <FormInput
          label="Company Name"
          name={`experience.${index}.company`}
          placeholder="Google"
          required
          register={register}
          error={errors?.[index]?.company}
        />

        <FormInput
          label="Position"
          name={`experience.${index}.position`}
          placeholder="Software Engineer"
          required
          register={register}
          error={errors?.[index]?.position}
        />

        <FormInput
          label="Location"
          name={`experience.${index}.location`}
          placeholder="San Francisco, CA"
          required
          register={register}
          error={errors?.[index]?.location}
        />

        <div className="flex gap-4">
          <FormInput
            label="Start Date"
            name={`experience.${index}.startDate`}
            type="month"
            required
            register={register}
            error={errors?.[index]?.startDate}
            className="flex-1"
          />
          <FormInput
            label="End Date"
            name={`experience.${index}.endDate`}
            type="month"
            register={register}
            error={errors?.[index]?.endDate}
            className="flex-1"
          />
        </div>
      </div>

      <div className="flex items-center">
        <input
          id={`current-${index}`}
          type="checkbox"
          {...register(`experience.${index}.current`)}
          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        />
        <label
          htmlFor={`current-${index}`}
          className="ml-2 text-sm text-gray-700"
        >
          I currently work here
        </label>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Job Description <span className="text-red-500">*</span>
          </label>
          <AIEnhanceButton isEnhancing={isEnhancing} action={handleEnhanceExperience}/>
          {/* <button
            type="button"
            onClick={handleEnhanceExperience}
            className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
          >
            {isEnhancing ? (
              <Loader className="animate-spin" size={20} />
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Enhance with AI
              </>
            )}
          </button> */}
        </div>

        {/* Bullet Points Input - Uses the watched variable */}
        <div className="space-y-2">
          {bulletPoints?.map((_: string, bIndex: number) => (
            <div key={bIndex} className="flex gap-2 items-start">
              <span className="text-blue-600 mt-3 flex-shrink-0">•</span>
              <input
                {...register(`experience.${index}.bulletPoints.${bIndex}`)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                placeholder="Led team of 5 developers..."
              />
              {bIndex >= 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const current =
                      getValues(`experience.${index}.bulletPoints`) || [];
                    setValue(
                      `experience.${index}.bulletPoints`,
                      current.filter((_: any, i: number) => i !== bIndex)
                    );
                  }}
                  className="text-red-600 hover:text-red-700 mt-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={() => {
              const current =
                getValues(`experience.${index}.bulletPoints`) || [];
              setValue(`experience.${index}.bulletPoints`, [...current, ""]);
            }}
            className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 mt-2"
          >
            <Plus className="w-4 h-4" />
            Add Another Point
          </button>
        </div>
      </div>
    </ArrayFieldCard>
  );
};

export default function ExperienceStep({
  control,
  register,
  getValues,
  errors,
  setValue,
}: ExperienceStepProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "experience",
  });

  const addExperience = () => {
    append({
      id: Date.now().toString(),
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      bulletPoints: [""],
    });
  };

  return (
    <FormSection
      title="Work Experience"
      description="Add your professional experience"
    >
      <div className="flex justify-end mb-4">
        <button
          type="button"
          onClick={addExperience}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Experience
        </button>
      </div>

      {fields.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          message="No experience added yet"
          buttonText="Add Your First Experience"
          onAdd={addExperience}
        />
      ) : (
        <div className="space-y-6">
          {fields.map((field, index) => (
            <ExperienceItem
              key={field.id}
              fieldId={field.id}
              index={index}
              control={control}
              register={register}
              errors={errors}
              setValue={setValue}
              getValues={getValues}
              remove={remove}
            />
          ))}
        </div>
      )}
    </FormSection>
  );
}

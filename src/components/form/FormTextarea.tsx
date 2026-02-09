// import { useEffect, useState } from "react";

// interface FormTextareaProps {
//   label: string;
//   name: string;
//   placeholder?: string;
//   required?: boolean;
//   register: UseFormRegister<any>;
//   error?: FieldError;
//   rows?: number;
//   maxLength?: number;
//   showCount?: boolean;
//   value?: string;
// }

// export const FormTextarea: React.FC<FormTextareaProps> = ({
//   label,
//   name,
//   placeholder,
//   required = false,
//   register,
//   error,
//   rows = 4,
//   maxLength,
//   showCount = false,
//   value = '',
// }) => {

//   const [charCount, setCharCount] = useState(value.length)
// const { onChange, ...registerProps } = register(name);


//  useEffect(() => {
//     setCharCount(value.length);
//   }, [value]);

//   const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//     setCharCount(e.target.value.length);
//     onChange(e); // Call react-hook-form's onChange
//   };



//   return (
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-2">
//         {label} {required && <span className="text-red-500">*</span>}
//       </label>
//       <textarea
//         // {...register(name)}
//          {...registerProps}
//         onChange={handleChange}
//         rows={rows}
//         maxLength={maxLength}
//         className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none ${
//           error ? 'border-red-500' : 'border-gray-300'
//         }`}
//         placeholder={placeholder}
//       />
//       <div className="flex justify-between mt-1">
//         {error && (
//           <p className="text-sm text-red-600">{error.message}</p>
//         )}
//         {showCount && maxLength && (
//           <p className="text-sm text-gray-500 ml-auto">
//             {charCount}/{maxLength}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };


// FormTextarea.tsx (Updated for attractive, functional design)

import React, { useEffect, useState } from "react";
import { UseFormRegister, FieldError } from "react-hook-form";

interface FormTextareaProps {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  register: UseFormRegister<any>;
  error?: FieldError;
  rows?: number;
  maxLength?: number;
  showCount?: boolean;
  value?: string;
  id?: string;
}

export const FormTextarea: React.FC<FormTextareaProps> = ({
  label,
  name,
  placeholder,
  required = false,
  register,
  error,
  rows = 4,
  maxLength,
  showCount = false,
  value = '',
  id,
}) => {

  const [charCount, setCharCount] = useState(value.length);
  const { onChange, ...registerProps } = register(name);

  useEffect(() => {
    setCharCount(value.length);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCharCount(e.target.value.length);
    onChange(e); 
  };

  return (
    <div>
      {label && (
        <label htmlFor={id || name} className="block text-sm font-semibold text-gray-700 mb-2">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      <textarea
        id={id || name}
        {...registerProps}
        onChange={handleChange}
        rows={rows}
        maxLength={maxLength}
        // Premium Styling: Matches FormInput
        className={`w-full px-4 py-3 text-gray-800 bg-gray-50 border border-gray-300 rounded-xl shadow-sm transition-all duration-300 resize-y
          focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 focus:shadow-inner outline-none 
          hover:border-indigo-300
          ${error ? 'border-red-500 bg-red-50 ring-red-100' : 'border-gray-300'}
        `}
        placeholder={placeholder}
        value={registerProps.value}
      />
      
      <div className="flex justify-between items-center mt-2 min-h-6">
        {error ? (
          <p className="text-sm text-red-700 font-medium flex items-center">
            <span className="mr-1 text-base leading-none">⚠️</span> 
            {error.message || `This field needs attention.`}
          </p>
        ) : (
          <div /> 
        )}
        
        {showCount && maxLength && (
          <p 
            className={`text-sm ml-auto font-bold tracking-wider transition-colors 
              ${charCount > maxLength ? 'text-red-600' : 'text-gray-500'}
            `}
          >
            {/* Added a custom separator for a more modern look */}
            {charCount} / <span className="text-gray-400 font-normal">{maxLength}</span>
          </p>
        )}
      </div>
    </div>
  );
};
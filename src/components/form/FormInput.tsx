// import React from 'react';
// import { UseFormRegister, FieldError } from 'react-hook-form';

// interface FormInputProps {
//   label: string;
//   name: string;
//   type?: string;
//   placeholder?: string;
//   required?: boolean;
//   register: UseFormRegister<any>;
//   error?: FieldError;
//   className?: string;
// }

// export const FormInput: React.FC<FormInputProps> = ({
//   label,
//   name,
//   type = 'text',
//   placeholder,
//   required = false,
//   register,
//   error,
//   className = '',
// }) => {
//   return (
//     <div className={className}>
//       <label className="block text-sm font-medium text-gray-700 mb-2">
//         {label} {required && <span className="text-red-500">*</span>}
//       </label>
//       <input
//         type={type}
//         {...register(name)}
//         className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
//           error ? 'border-red-500' : 'border-gray-300'
//         }`}
//         placeholder={placeholder}
//       />
//       {error && (
//         <p className="mt-1 text-sm text-red-600">{error.message}</p>
//       )}
//     </div>
//   );
// };

// FormInput.tsx (Updated for attractive, tactile design)

import React from 'react';
import { UseFormRegister, FieldError } from 'react-hook-form';

interface FormInputProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  register: UseFormRegister<any>;
  error?: FieldError;
  className?: string;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  name,
  type = 'text',
  placeholder,
  required = false,
  register,
  error,
  className = '',
}) => {
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-sm font-semibold text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={name}
        type={type}
        {...register(name)}
        // Premium Styling:
        // - Rounded-xl for softer edges
        // - Subtle outer shadow (shadow-sm)
        // - Focus adds subtle *inner* shadow (shadow-inner) for recessed effect
        // - Brighter focus ring (ring-4) with a lighter color (indigo-100)
        // - Border color is softer (gray-300)
        className={`w-full px-4 py-3.5 text-gray-800 bg-gray-50 border border-gray-300 rounded-xl shadow-sm transition-all duration-300
          focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 focus:shadow-inner outline-none 
          hover:border-indigo-300 
          ${error ? 'border-red-500 bg-red-50 ring-red-100' : 'border-gray-300'}
        `}
        placeholder={placeholder}
      />
      {error && (
        // Validation Feedback: Stronger color and icon-like spacing (via padding)
        <p className="mt-2 text-sm text-red-700 font-medium flex items-center">
          <span className="mr-1 text-base leading-none">⚠️</span> 
          {error.message || `The ${label.toLowerCase()} field needs attention.`}
        </p>
      )}
    </div>
  );
};
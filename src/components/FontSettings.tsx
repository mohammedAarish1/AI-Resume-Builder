// // components/FontSettings.tsx
// 'use client';

// import React, { useEffect } from 'react';
// import { Type, TextCursor } from 'lucide-react';
// import { FONT_OPTIONS, getFontByValue } from '@/lib/fontConfig';

// interface FontSettingsProps {
//   fontSize: number;
//   fontFamily: string;
//   onFontSizeChange: (size: number) => void;
//   onFontFamilyChange: (family: string) => void;
// }

// const FontSettings: React.FC<FontSettingsProps> = ({
//   fontSize,
//   fontFamily,
//   onFontSizeChange,
//   onFontFamilyChange,
// }) => {
//   const [isOpen, setIsOpen] = React.useState(false);


//    useEffect(() => {
//     const font = getFontByValue(fontFamily);
//     if (font?.importUrl) {
//       const linkId = `font-${fontFamily}`;
//       if (!document.getElementById(linkId)) {
//         const link = document.createElement('link');
//         link.id = linkId;
//         link.rel = 'stylesheet';
//         link.href = font.importUrl;
//         document.head.appendChild(link);
//       }
//     }
//   }, [fontFamily]);


//   return (
//     <div className="relative">
//       {/* Toggle Button */}
//       <button
//         type="button"
//         onClick={() => setIsOpen(!isOpen)}
//         className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2 border border-gray-300 rounded-lg hover:border-gray-400"
//       >
//         <Type className="w-4 h-4" />
//         <span className="hidden sm:inline">Font Settings</span>
//       </button>

//       {/* Dropdown Panel */}
//       {isOpen && (
//         <>
//           {/* Backdrop */}
//           <div 
//             className="fixed inset-0 z-40" 
//             onClick={() => setIsOpen(false)}
//           />
          
//           {/* Settings Panel */}
//           <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
//             <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
//               <h3 className="font-semibold text-gray-900 flex items-center gap-2">
//                 <Type className="w-5 h-5" />
//                 Customize Font
//               </h3>
//               <p className="text-xs text-gray-600 mt-1">
//                 Choose size and style for your resume
//               </p>
//             </div>

//             <div className="p-4 space-y-6">
//               {/* Font Size */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
//                   <TextCursor className="w-4 h-4" />
//                   Font Size
//                 </label>
//                 <div className="grid grid-cols-4 gap-2">
//                   {[10,11,12, 14, 16, 18].map((size) => (
//                     <button
//                       key={size}
//                       type="button"
//                       onClick={() => onFontSizeChange(size)}
//                       className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
//                         fontSize === size
//                           ? 'bg-blue-600 text-white shadow-lg scale-105'
//                           : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                       }`}
//                     >
//                       {size}px
//                     </button>
//                   ))}
//                 </div>
//                 <p className="text-xs text-gray-500 mt-2">
//                   Current: <span className="font-semibold">{fontSize}px</span>
//                 </p>
//               </div>

//               {/* Font Family */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Font Family
//                 </label>
//                 <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
//                   {/* Group by category */}
//                   {['professional', 'modern', 'creative'].map((category) => (
//                     <div key={category}>
//                       <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-3">
//                         {category}
//                       </h4>
//                       {FONT_OPTIONS.filter(f => f.category === category).map((font) => (
//                         <button
//                           key={font.value}
//                           type="button"
//                           onClick={() => onFontFamilyChange(font.value)}
//                           className={`w-full text-left px-3 py-2.5 rounded-lg transition-all ${
//                             fontFamily === font.value
//                               ? 'bg-blue-50 border-2 border-blue-600 shadow-sm'
//                               : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
//                           }`}
//                         >
//                           <div className="flex items-start justify-between gap-2">
//                             <div className="flex-1">
//                               <div className={`text-sm font-semibold text-gray-900 ${font.className}`}>
//                                 {font.name}
//                               </div>
//                               <div className="text-xs text-gray-500 mt-0.5">
//                                 {font.description}
//                               </div>
//                             </div>
//                             {fontFamily === font.value && (
//                               <div className="flex-shrink-0 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
//                                 <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
//                                 </svg>
//                               </div>
//                             )}
//                           </div>
//                         </button>
//                       ))}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="p-3 bg-gray-50 border-t text-center">
//               <button
//                 type="button"
//                 onClick={() => setIsOpen(false)}
//                 className="text-sm text-blue-600 hover:text-blue-700 font-medium"
//               >
//                 Done
//               </button>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default FontSettings;


// components/FontSettings.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Type, TextCursor } from 'lucide-react';
import { FONT_OPTIONS, getFontByValue } from '@/lib/fontConfig';

interface FontSettingsProps {
  fontSize: number;
  fontFamily: string;
  onFontSizeChange: (size: number) => void;
  onFontFamilyChange: (family: string) => void;
}

const MIN_FONT_SIZE = 8;
const MAX_FONT_SIZE = 24;

const FontSettings: React.FC<FontSettingsProps> = ({
  fontSize,
  fontFamily,
  onFontSizeChange,
  onFontFamilyChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [customSize, setCustomSize] = useState(fontSize.toString());

  useEffect(() => {
    const font = getFontByValue(fontFamily);
    if (font?.importUrl) {
      const linkId = `font-${fontFamily}`;
      if (!document.getElementById(linkId)) {
        const link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = font.importUrl;
        document.head.appendChild(link);
      }
    }
  }, [fontFamily]);

  // Update custom size input when fontSize prop changes
  useEffect(() => {
    setCustomSize(fontSize.toString());
  }, [fontSize]);

  const handleCustomSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomSize(value);
  };

  const handleCustomSizeBlur = () => {
    const numValue = parseInt(customSize);
    
    if (isNaN(numValue)) {
      setCustomSize(fontSize.toString());
      return;
    }

    // Clamp value between min and max
    const clampedValue = Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, numValue));
    setCustomSize(clampedValue.toString());
    
    if (clampedValue !== fontSize) {
      onFontSizeChange(clampedValue);
    }
  };

  const handleCustomSizeKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCustomSizeBlur();
      e.currentTarget.blur();
    }
  };

  return (
    <div className="relative">
      {/* Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2 border border-gray-300 rounded-lg hover:border-gray-400"
      >
        <Type className="w-4 h-4" />
        <span className="hidden sm:inline">Font Settings</span>
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Settings Panel */}
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
            <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <Type className="w-5 h-5" />
                Customize Font
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                Choose size and style for your resume
              </p>
            </div>

            <div className="p-4 space-y-6">
              {/* Font Size */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <TextCursor className="w-4 h-4" />
                  Font Size
                </label>
                
                {/* Quick Select Buttons */}
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {[10, 11, 12, 14, 16, 18].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => onFontSizeChange(size)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        fontSize === size
                          ? 'bg-blue-600 text-white shadow-lg scale-105'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {size}px
                    </button>
                  ))}
                </div>

                {/* Custom Size Input */}
                <div className="space-y-2">
                  <label className="text-xs text-gray-600">
                    Or enter custom size ({MIN_FONT_SIZE}-{MAX_FONT_SIZE}px)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={customSize}
                      onChange={handleCustomSizeChange}
                      onBlur={handleCustomSizeBlur}
                      onKeyDown={handleCustomSizeKeyDown}
                      min={MIN_FONT_SIZE}
                      max={MAX_FONT_SIZE}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                      placeholder="Enter size"
                    />
                    <span className="text-sm text-gray-500 font-medium">px</span>
                  </div>
                </div>

                <p className="text-xs text-gray-500 mt-2">
                  Current: <span className="font-semibold">{fontSize}px</span>
                </p>
              </div>

              {/* Font Family */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Font Family
                </label>
                <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                  {/* Group by category */}
                  {['professional', 'modern', 'creative'].map((category) => (
                    <div key={category}>
                      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-3">
                        {category}
                      </h4>
                      {FONT_OPTIONS.filter(f => f.category === category).map((font) => (
                        <button
                          key={font.value}
                          type="button"
                          onClick={() => onFontFamilyChange(font.value)}
                          className={`w-full text-left px-3 py-2.5 rounded-lg transition-all ${
                            fontFamily === font.value
                              ? 'bg-blue-50 border-2 border-blue-600 shadow-sm'
                              : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <div className={`text-sm font-semibold text-gray-900 ${font.className}`}>
                                {font.name}
                              </div>
                              <div className="text-xs text-gray-500 mt-0.5">
                                {font.description}
                              </div>
                            </div>
                            {fontFamily === font.value && (
                              <div className="flex-shrink-0 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              </div>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-3 bg-gray-50 border-t text-center">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Done
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default FontSettings;
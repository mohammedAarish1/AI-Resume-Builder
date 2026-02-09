// @/lib/fontConfig.ts

export interface FontOption {
  name: string;
  value: string;
  category: 'professional' | 'modern' | 'creative';
  description: string;
  className: string; // Tailwind class or custom class
  importUrl?: string; // Google Fonts URL if needed
}

export const FONT_OPTIONS: FontOption[] = [
  // Professional Fonts
  {
    name: 'Times New Roman',
    value: 'times-new-roman',
    category: 'professional',
    description: 'Classic, formal - Best for traditional industries',
    className: 'font-serif',
  },
  {
    name: 'Georgia',
    value: 'georgia',
    category: 'professional',
    description: 'Elegant serif - Great for executive roles',
    className: 'font-georgia',
  },
  {
    name: 'Garamond',
    value: 'garamond',
    category: 'professional',
    description: 'Refined serif - Perfect for legal/academic',
    className: 'font-garamond',
  },
  
  // Modern Fonts
  {
    name: 'Calibri',
    value: 'calibri',
    category: 'modern',
    description: 'Clean sans-serif - Modern professional look',
    className: 'font-calibri',
  },
  {
    name: 'Arial',
    value: 'arial',
    category: 'modern',
    description: 'Universal sans-serif - Highly readable',
    className: 'font-sans',
  },
  {
    name: 'Helvetica',
    value: 'helvetica',
    category: 'modern',
    description: 'Sleek sans-serif - Corporate standard',
    className: 'font-helvetica',
  },
  {
    name: 'Roboto',
    value: 'roboto',
    category: 'modern',
    description: 'Google\'s modern font - Tech-friendly',
    className: 'font-roboto',
    importUrl: 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap',
  },
  
  // Creative Fonts
  {
    name: 'Lato',
    value: 'lato',
    category: 'creative',
    description: 'Friendly sans-serif - Creative industries',
    className: 'font-lato',
    importUrl: 'https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&display=swap',
  },
  {
    name: 'Open Sans',
    value: 'open-sans',
    category: 'creative',
    description: 'Approachable - Startups & design',
    className: 'font-open-sans',
    importUrl: 'https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap',
  },
  {
    name: 'Montserrat',
    value: 'montserrat',
    category: 'creative',
    description: 'Bold & modern - Design/marketing roles',
    className: 'font-montserrat',
    importUrl: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700&display=swap',
  },
  {
    name: 'Dancing Script',
    value: 'dancing-script',
    category: 'creative',
    description: 'Elegant cursive - Creative/artistic roles',
    className: 'font-dancing-script',
    importUrl: 'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&display=swap',
  },
  {
    name: 'Science Gothic',
    value: 'science-gothic',
    category: 'creative',
    description: 'Elegant cursive - Creative/artistic roles',
    className: 'font-science-gothic',
    importUrl: 'https://fonts.googleapis.com/css2?family=Science+Gothic:wght@100..900&display=swap',
  },
];

export const getFontByValue = (value: string): FontOption | undefined => {
  return FONT_OPTIONS.find(font => font.value === value);
};

export const getFontClassName = (value?: string): string => {
  if (!value) return 'font-serif'; // default
  const font = getFontByValue(value);
  return font?.className || 'font-serif';
};

// Helper to get font CSS for inline styles (useful for PDF generation)
export const getFontFamilyCSS = (value?: string): string => {
  if (!value) return 'Georgia, serif';
  
  const fontMap: Record<string, string> = {
    'times-new-roman': '"Times New Roman", Times, serif',
    'georgia': 'Georgia, serif',
    'garamond': 'Garamond, serif',
    'calibri': 'Calibri, "Gill Sans", sans-serif',
    'arial': 'Arial, sans-serif',
    'helvetica': 'Helvetica, Arial, sans-serif',
    'roboto': '"Roboto", sans-serif',
    'lato': '"Lato", sans-serif',
    'open-sans': '"Open Sans", sans-serif',
    'montserrat': '"Montserrat", sans-serif',
    'dancing-script': '"Dancing Script", cursive',
    'science-gothic': '"Science Gothic", sans-serif',
  };
  
  return fontMap[value] || 'Georgia, serif';
};
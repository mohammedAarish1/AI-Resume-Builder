import ArchitecturalClarity from "@/template-designs/ArchitecturalClarity";
import AsymmetricModern from "@/template-designs/AsymmetricModern";
import ATSOptimizedProfessional from "@/template-designs/ATSOptimizedProfessional";
import Classic from "@/template-designs/Classic";
import CreativeLuxury from "@/template-designs/CreativeLuxury";
import Elegant from "@/template-designs/Elegant";
import ExecutiveGradient from "@/template-designs/ExecutiveGradient";
import ExecutiveProfessional from "@/template-designs/ExecutiveProfessional";
import Minimal from "@/template-designs/Minimal";
import MinimalProfessional from "@/template-designs/MinimalProfessional";
import Modern from "@/template-designs/Modern";
import ModernCompact from "@/template-designs/ModernCompact";
import ModernistDataPanel from "@/template-designs/ModernistDataPanel";
import StructuredGrid from "@/template-designs/StructuredGrid";


// ======== for frontend UI =============I
export const previewTemplates = [
  {
    id: "architecturalClarity",
    name: "Architectural Clarity",
    description: "Clean design with blue accents, perfect for tech roles",
    component: ArchitecturalClarity,
    color: "from-blue-600 to-indigo-600",
  },
  // {
  //   id: "modernistDataPanel",
  //   name: "Modernist Data Panel",
  //   description: "Clean design with blue accents, perfect for tech roles",
  //   component: ModernistDataPanel,
  //   color: "from-blue-600 to-indigo-600",
  // },
  // {
  //   id: "atsOptimizedProfessional",
  //   name: "ATS Optimized Professional",
  //   description: "Clean design with blue accents, perfect for tech roles",
  //   component: ATSOptimizedProfessional,
  //   color: "from-blue-600 to-indigo-600",
  // },
  {
    id: "modernCompact",
    name: "Modern Compact",
    description: "Clean design with blue accents, perfect for tech roles",
    component: ModernCompact,
    color: "from-blue-600 to-indigo-600",
  },
  // {
  //   id: "structuredGrid",
  //   name: "Structured Grid",
  //   description: "Clean design with blue accents, perfect for tech roles",
  //   component: StructuredGrid,
  //   color: "from-blue-600 to-indigo-600",
  // },
  // {
  //   id: "executiveGradient",
  //   name: "Executive Gradient",
  //   description: "Clean design with blue accents, perfect for tech roles",
  //   component: ExecutiveGradient,
  //   color: "from-blue-600 to-indigo-600",
  // },
  // {
  //   id: "asymmetricModern",
  //   name: "Asymmetric Modern",
  //   description: "Clean design with blue accents, perfect for tech roles",
  //   component: AsymmetricModern,
  //   color: "from-blue-600 to-indigo-600",
  // },
  // {
  //   id: "modern",
  //   name: "Modern Professional",
  //   description: "Clean design with blue accents, perfect for tech roles",
  //   component: Modern,
  //   color: "from-blue-600 to-indigo-600",
  // },
  // {
  //   id: "executiveProfessional",
  //   name: "Executive Professional",
  //   description: "Clean design with blue accents, perfect for tech roles",
  //   component: ExecutiveProfessional,
  //   color: "from-blue-600 to-indigo-600",
  // },
  // {
  //   id: "classic",
  //   name: "Classic Traditional",
  //   description: "Traditional format ideal for corporate positions",
  //   component: Classic,
  //   color: "from-gray-700 to-gray-900",
  // },
  // {
  //   id: "minimal",
  //   name: "Minimal Clean",
  //   description: "Minimalist design focusing on content",
  //   component: Minimal,
  //   color: "from-slate-600 to-slate-800",
  // },
  // {
  //   id: "elegant",
  //   name: "Elegant",
  //   description: "Minimalist design focusing on content",
  //   component: Elegant,
  //   color: "from-slate-600 to-slate-800",
  // },
  // {
  //   id: "elegant-minimal",
  //   name: "Elegant and  Clean",
  //   description: "Minimalist design focusing on content",
  //   component: MinimalProfessional,
  //   color: "from-slate-600 to-slate-800",
  // },
  // {
  //   id: "creative-luxury",
  //   name: "Elegant and  Clean",
  //   description: "Minimalist design focusing on content",
  //   component: CreativeLuxury,
  //   color: "from-slate-600 to-slate-800",
  // },
];

// =============== for backend route ========
export const PDFTemplates: Record<string, any> = {
  modern: Modern,
  elegant: Elegant,
  classic: Classic,
  minimal: Minimal,
  "elegant-minimal": MinimalProfessional,
  "creative-luxury": CreativeLuxury,
  executiveProfessional: ExecutiveProfessional,
  asymmetricModern: AsymmetricModern,
  executiveGradient: ExecutiveGradient,
  structuredGrid: StructuredGrid,
  modernCompact: ModernCompact,
  atsOptimizedProfessional: ATSOptimizedProfessional,
  modernistDataPanel: ModernistDataPanel,
  architecturalClarity: ArchitecturalClarity,
};

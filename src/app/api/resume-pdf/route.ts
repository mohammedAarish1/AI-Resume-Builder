// // app/api/resume-pdf/route.ts
// import { NextRequest, NextResponse } from "next/server";
// import { renderToBuffer } from "@react-pdf/renderer";
// import { ResumeData } from "@/types/resume";
// import { handleError } from "@/lib/utils/error-handler";
// import { authMiddleware } from "@/lib/auth/middleware";
// import {
//   ClassicPDFTemplate,
//   ElegantPDFTemplate,
//   ExecutiveProfessionalPDFTemplate,
//   MinimalPDFTemplate,
//   ModernPDFTemplate,
// } from "@/lib/resume-templates/ModernPDFTemplate";
// import React from "react";

// const TEMPLATES = {
//   modern: ModernPDFTemplate,
//   classic: ClassicPDFTemplate,
//   minimal: MinimalPDFTemplate,
//   elegant: ElegantPDFTemplate,
//   executiveProfessional: ExecutiveProfessionalPDFTemplate,
// };

// // import { NextRequest, NextResponse } from 'next/server';
// import puppeteer from "puppeteer";
// import { createElement } from "react";
// import AsymmetricModern from "@/template-designs/AsymmetricModern";
// import ExecutiveGradient from "@/template-designs/ExecutiveGradient";
// import StructuredGrid from "@/template-designs/StructuredGrid";
// import ModernCompact from "@/template-designs/ModernCompact";
// import ATSOptimizedProfessional from "@/template-designs/ATSOptimizedProfessional";
// import ModernistDataPanel from "@/template-designs/ModernistDataPanel";
// import ArchitecturalClarity from "@/template-designs/ArchitecturalClarity";

// export async function POST(request: NextRequest) {
//   try {
//     const { resumeData, template } = await request.json();
//     console.log("template", template);
//     // Dynamically import renderToString
//     const { renderToString } = await import("react-dom/server");

//     // Import your web template components
//     const Modern = (await import("@/template-designs/Modern")).default;
//     const Elegant = (await import("@/template-designs/Elegant")).default;
//     const Classic = (await import("@/template-designs/Classic")).default;
//     const Minimal = (await import("@/template-designs/Minimal")).default;
//     const MinimalProfessional = (
//       await import("@/template-designs/MinimalProfessional")
//     ).default;
//     const CreativeLuxury = (await import("@/template-designs/CreativeLuxury"))
//       .default;
//     const ExecutiveProfessional = (
//       await import("@/template-designs/ExecutiveProfessional")
//     ).default;

//     const templates: Record<string, any> = {
//       modern: Modern,
//       elegant: Elegant,
//       classic: Classic,
//       minimal: Minimal,
//       "elegant-minimal": MinimalProfessional,
//       "creative-luxury": CreativeLuxury,
//       executiveProfessional: ExecutiveProfessional,
//       asymmetricModern: AsymmetricModern,
//       executiveGradient: ExecutiveGradient,
//       structuredGrid: StructuredGrid,
//       modernCompact: ModernCompact,
//       atsOptimizedProfessional: ATSOptimizedProfessional,
//       modernistDataPanel: ModernistDataPanel,
//       architecturalClarity: ArchitecturalClarity,
//     };

//     const TemplateComponent = templates[template] || Modern;

//     // Use createElement instead of JSX
//     const reactElement = createElement(TemplateComponent, {
//       data: resumeData,
//       scale: 1,
//     });
//     const html = renderToString(reactElement);

//     const fullHtml = `
//   <!DOCTYPE html>
//   <html>
//     <head>
//       <meta charset="utf-8">
//       <script src="https://cdn.tailwindcss.com"></script>
//       <style>
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

//         body {
//           font-family: 'Inter', sans-serif;
//           margin: 0;
//           padding: 0;
//           -webkit-print-color-adjust: exact;
//           print-color-adjust: exact;
//         }

//         * {
//           -webkit-print-color-adjust: exact !important;
//           print-color-adjust: exact !important;
//         }

//         /* Page break handling */
//         .avoid-break {
//           page-break-inside: avoid;
//           break-inside: avoid;
//         }

//         h1, h2, h3, h4, h5, h6 {
//           page-break-after: avoid;
//           break-after: avoid;
//         }

//         /* Add space at top of each page except first */
//         .page-content {
//           padding-top: 0;
//         }

//         @media print {
//           @page {
//             size: A4;
//             margin: 0;
//           }

//           /* This creates top margin on pages after first */
//           body::before {
//             content: "";
//             display: block;
//             height: 0;
//           }
//         }
//       </style>
//     </head>
//     <body>
//       <div class="page-content">
//         ${html}
//       </div>
//     </body>
//   </html>
// `;

//     // Launch Puppeteer
//     const browser = await puppeteer.launch({
//       headless: true,
//       args: ["--no-sandbox", "--disable-setuid-sandbox"],
//     });

//     const page = await browser.newPage();
//     await page.setContent(fullHtml, { waitUntil: "networkidle0" });

//     // Generate PDF with exact styles
//     // const pdfBuffer = await page.pdf({
//     //   format: "A4",
//     //   printBackground: true,
//     //   margin: { top: 0, right: 0, bottom: 0, left: 0 },
//     //   preferCSSPageSize: true,
//     // });
//     const pdfBuffer = await page.pdf({
//   format: 'A4',
//   printBackground: true,
//   margin: {
//     top: '0mm',
//     right: '0mm',
//     bottom: '0mm',
//     left: '0mm'
//   },
//   displayHeaderFooter: true,
//   headerTemplate: '<div style="height: 20mm; width: 100%;"></div>',
//   footerTemplate: '<div></div>',
//   preferCSSPageSize: true,
// });

//     await browser.close();

//     const fileName = `${resumeData.personalInfo.fullName.replace(
//       /\s+/g,
//       "_"
//     )}_Resume.pdf`;

//     return new NextResponse(pdfBuffer, {
//       status: 200,
//       headers: {
//         "Content-Type": "application/pdf",
//         "Content-Disposition": `attachment; filename="${fileName}"`,
//       },
//     });
//   } catch (error) {
//     console.error("PDF Generation Error:", error);
//     return NextResponse.json(
//       {
//         success: false,
//         message: "PDF generation failed",
//         error: String(error),
//       },
//       { status: 500 }
//     );
//   }
// }

// // Optional: GET method to generate PDF from saved resume
// // export async function GET(request: NextRequest) {
// //   try {
// //     const user = await authMiddleware(request);
// //     if (user instanceof Response) return user;

// //     const searchParams = request.nextUrl.searchParams;
// //     const resumeId = searchParams.get('resumeId');
// //     const template = searchParams.get('template') || 'modern';

// //     if (!resumeId) {
// //       return NextResponse.json(
// //         { success: false, message: 'Resume ID is required' },
// //         { status: 400 }
// //       );
// //     }

// //     // Fetch resume from database
// //     const connectDB = (await import('@/lib/db/mongoose')).default;
// //     const Resume = (await import('@/lib/db/models/Resume')).default;

// //     await connectDB();

// //     const resume = await Resume.findOne({
// //       _id: resumeId,
// //       userId: user.userId,
// //     });

// //     if (!resume) {
// //       return NextResponse.json(
// //         { success: false, message: 'Resume not found' },
// //         { status: 404 }
// //       );
// //     }

// //     // Generate PDF
// //     const TemplateComponent = TEMPLATES[template as keyof typeof TEMPLATES] || ModernPDFTemplate;
// //     const pdfBuffer = await renderToBuffer(<TemplateComponent data={resume.toObject()} />);

// //     const fileName = `${resume.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`;

// //     return new NextResponse(pdfBuffer, {
// //       status: 200,
// //       headers: {
// //         'Content-Type': 'application/pdf',
// //         'Content-Disposition': `attachment; filename="${fileName}"`,
// //       },
// //     });
// //   } catch (error) {
// //     console.error('PDF Generation Error:', error);
// //     return handleError(error);
// //   }
// // }

// app/api/resume-pdf/route.ts
import { NextRequest, NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { ResumeData } from "@/types/resume";
import { handleError } from "@/lib/utils/error-handler";
import { authMiddleware } from "@/lib/auth/middleware";
import {
  ClassicPDFTemplate,
  ElegantPDFTemplate,
  ExecutiveProfessionalPDFTemplate,
  MinimalPDFTemplate,
  ModernPDFTemplate,
} from "@/lib/resume-templates/ModernPDFTemplate";
import React from "react";
import puppeteer from "puppeteer";
import { createElement } from "react";
import AsymmetricModern from "@/template-designs/AsymmetricModern";
import ExecutiveGradient from "@/template-designs/ExecutiveGradient";
import StructuredGrid from "@/template-designs/StructuredGrid";
import ModernCompact from "@/template-designs/ModernCompact";
import ATSOptimizedProfessional from "@/template-designs/ATSOptimizedProfessional";
import ModernistDataPanel from "@/template-designs/ModernistDataPanel";
import ArchitecturalClarity from "@/template-designs/ArchitecturalClarity";
import { PDFTemplates } from "@/lib/templates";

const getMultiPageCSS = (baseFontSize: number, fontSettings: any) => `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
    
    /* Page setup */
    @page {
      size: A4;
      // margin: 0;
    }
    
@page:first {
  margin-top: 0mm;
  margin-bottom: 0mm;
}

@page {
  margin-top: 10mm;
  // margin-bottom: 20mm;
}

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    
    body { 
      font-family: ${getFontFamilyCSS(fontSettings.fontFamily)}; 
      font-size: ${baseFontSize}px;
      margin: 0; 
      padding: 0;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    
    /* ===== MULTI-PAGE HANDLING ===== */
    
    /* Main resume container */
    .resume-container {
      width: 210mm;
      min-height: 297mm;
    }

    
    /* Right content area - flows naturally across pages */
    .right-content {
      margin-left: 35%;
      width: 65%;
      background: white;
      min-height: 100vh;
    }
    
    /* ===== PAGE BREAK CONTROL ===== */
    
    /* Prevent breaking inside these elements */
    .avoid-break {
      page-break-inside: avoid;
      break-inside: avoid;
    }
    
    /* Prevent breaking after headings */
    .avoid-break-after {
      page-break-after: avoid;
      break-after: avoid;
    }
    
    /* Experience items - try to keep together */
    .experience-item {
      page-break-inside: avoid;
      break-inside: avoid;
      margin-bottom: 1.5rem;
    }
    
    /* If experience item is too long, allow breaking but avoid orphans */
    .experience-item {
      orphans: 3;
      widows: 3;
    }
    
    /* Section titles should stay with content */
    h1, h2, h3, h4, h5, h6 {
      page-break-after: avoid;
      break-after: avoid;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    
    /* ===== SPACING ADJUSTMENTS FOR MULTI-PAGE ===== */
    
    /* Add top padding to content that appears on new pages */
    @media print {
      /* First page gets normal spacing */
      // .right-content > section:first-child {
      //   padding-top: 0;
      // }
      
      /* Adjust spacing for better page breaks */
      // section {
      //   margin-bottom: 2rem;
      // }
      
      /* Prevent large gaps at page breaks */
      // .space-y-5 > *:last-child {
      //   margin-bottom: 0;
      // }
      
      // .space-y-7 > *:last-child {
      //   margin-bottom: 0;
      // }
    }
    
    /* ===== FONT SIZES ===== */
    :root {
      --font-xs: ${baseFontSize - 2}px;
      --font-sm: ${baseFontSize}px;
      --font-md: ${baseFontSize + 1}px;
      --font-base: ${baseFontSize + 2}px;
      --font-lg: ${baseFontSize + 4}px;
      --font-xl: ${Math.round(
        baseFontSize * (fontSettings.headingScale || 1.5)
      )}px;
      --font-2xl: ${Math.round(
        baseFontSize * (fontSettings.headingScale || 1.5) * 1.2
      )}px;
      --font-3xl: ${Math.round(
        baseFontSize * (fontSettings.headingScale || 1.5) * 1.5
      )}px;
      --font-4xl: ${Math.round(
        baseFontSize * (fontSettings.headingScale || 1.5) * 2
      )}px;
    }

    .text-xs { font-size: var(--font-xs) !important; }
    .text-sm { font-size: var(--font-sm) !important; }
    .text-md { font-size: var(--font-md) !important; }
    .text-base { font-size: var(--font-base) !important; }
    .text-lg { font-size: var(--font-lg) !important; }
    .text-xl { font-size: var(--font-xl) !important; }
    .text-2xl { font-size: var(--font-2xl) !important; }
    .text-3xl { font-size: var(--font-3xl) !important; }
    .text-4xl { font-size: var(--font-4xl) !important; }
    
    /* ===== PRINT OPTIMIZATIONS ===== */
    @media print {
      /* Remove any hover effects */
      * {
        transition: none !important;
      }
      
      /* Ensure links don't break */
      a {
        text-decoration: underline;
        color: inherit;
      }
      
      /* Better list handling */
      // ul, ol {
      //   page-break-inside: avoid;
      // }
      
      // li {
      //   page-break-inside: avoid;
      // }
    }
  </style>
`;

// ADD THIS HELPER FUNCTION
const getFontImports = (fontFamily?: string) => {
  const fontImports: Record<string, string> = {
    roboto:
      "https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap",
    lato: "https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&display=swap",
    "open-sans":
      "https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap",
    montserrat:
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700&display=swap",
    "dancing-script":
      "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&display=swap",
    "science-gothic":
      "https://fonts.googleapis.com/css2?family=Science+Gothic:wght@100..900&display=swap",
  };

  return fontImports[fontFamily || ""] || "";
};

// ADD THIS HELPER FUNCTION
const getFontFamilyCSS = (fontFamily?: string): string => {
  const fontMap: Record<string, string> = {
    "times-new-roman": '"Times New Roman", Times, serif',
    georgia: "Georgia, serif",
    garamond: "Garamond, serif",
    calibri: 'Calibri, "Gill Sans", sans-serif',
    arial: "Arial, sans-serif",
    helvetica: "Helvetica, Arial, sans-serif",
    roboto: '"Roboto", sans-serif',
    lato: '"Lato", sans-serif',
    "open-sans": '"Open Sans", sans-serif',
    montserrat: '"Montserrat", sans-serif',
    "dancing-script": '"Dancing Script", cursive',
    "science-gothic": '"Science Gothic", sans-serif',
  };

  return fontMap[fontFamily || "times-new-roman"] || "Georgia, serif";
};

const TEMPLATES = {
  modern: ModernPDFTemplate,
  classic: ClassicPDFTemplate,
  minimal: MinimalPDFTemplate,
  elegant: ElegantPDFTemplate,
  executiveProfessional: ExecutiveProfessionalPDFTemplate,
};

export async function POST(request: NextRequest) {
  try {
    const { resumeData, template } = await request.json();
    console.log("template", template);

    // Extract font settings
    const fontSettings = resumeData.fontSettings || {
      baseFontSize: 14,
      fontFamily: "times-new-roman",
    };
    const baseFontSize = fontSettings.baseFontSize || 14;
    const fontFamily = fontSettings.fontFamily || "times-new-roman";

    console.log("Font Settings:", fontSettings);

    // Dynamically import renderToString
    const { renderToString } = await import("react-dom/server");

    // Import your web template components
    const Modern = (await import("@/template-designs/Modern")).default;
    const Elegant = (await import("@/template-designs/Elegant")).default;
    const Classic = (await import("@/template-designs/Classic")).default;
    const Minimal = (await import("@/template-designs/Minimal")).default;
    const MinimalProfessional = (
      await import("@/template-designs/MinimalProfessional")
    ).default;
    const CreativeLuxury = (await import("@/template-designs/CreativeLuxury"))
      .default;
    const ExecutiveProfessional = (
      await import("@/template-designs/ExecutiveProfessional")
    ).default;

    // const templates: Record<string, any> = {
    //   modern: Modern,
    //   elegant: Elegant,
    //   classic: Classic,
    //   minimal: Minimal,
    //   "elegant-minimal": MinimalProfessional,
    //   "creative-luxury": CreativeLuxury,
    //   executiveProfessional: ExecutiveProfessional,
    //   asymmetricModern: AsymmetricModern,
    //   executiveGradient: ExecutiveGradient,
    //   structuredGrid: StructuredGrid,
    //   modernCompact: ModernCompact,
    //   atsOptimizedProfessional: ATSOptimizedProfessional,
    //   modernistDataPanel: ModernistDataPanel,
    //   architecturalClarity: ArchitecturalClarity,
    // };

    const TemplateComponent = PDFTemplates[template] || Modern;

    // Use createElement instead of JSX
    const reactElement = createElement(TemplateComponent, {
      data: resumeData,
      scale: 1,
    });
    const html = renderToString(reactElement);

    // Get Google Font import if needed
    const googleFontImport = getFontImports(fontFamily);
    const fontFamilyCSS = getFontFamilyCSS(fontFamily);

    // UPDATED fullHtml with dynamic font support
    //     const fullHtml = `
    //   <!DOCTYPE html>
    //   <html>
    //     <head>
    //       <meta charset="utf-8">
    //       <script src="https://cdn.tailwindcss.com"></script>
    //       ${
    //         googleFontImport
    //           ? `<link href="${googleFontImport}" rel="stylesheet">`
    //           : ""
    //       }
    //       <style>
    //         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

    //         body {
    //           font-family: ${fontFamilyCSS};
    //           font-size: ${baseFontSize}px;
    //           margin: 0;
    //           padding: 0;
    //           -webkit-print-color-adjust: exact;
    //           print-color-adjust: exact;
    //         }

    //         * {
    //           -webkit-print-color-adjust: exact !important;
    //           print-color-adjust: exact !important;
    //         }

    //         /* Font family classes for Tailwind compatibility */
    //         .font-serif { font-family: ${
    //           fontFamily.includes("times") ||
    //           fontFamily.includes("georgia") ||
    //           fontFamily.includes("garamond")
    //             ? fontFamilyCSS
    //             : "Georgia, serif"
    //         }; }
    //         .font-sans { font-family: ${
    //           !fontFamily.includes("times") &&
    //           !fontFamily.includes("georgia") &&
    //           !fontFamily.includes("garamond")
    //             ? fontFamilyCSS
    //             : "Arial, sans-serif"
    //         }; }
    //         .font-georgia { font-family: Georgia, serif; }
    //         .font-garamond { font-family: Garamond, serif; }
    //         .font-calibri { font-family: Calibri, "Gill Sans", sans-serif; }
    //         .font-helvetica { font-family: Helvetica, Arial, sans-serif; }
    //         .font-roboto { font-family: 'Roboto', sans-serif; }
    //         .font-lato { font-family: 'Lato', sans-serif; }
    //         .font-open-sans { font-family: 'Open Sans', sans-serif; }
    //         .font-montserrat { font-family: 'Montserrat', sans-serif; }
    //         .font-dancing-script { font-family: 'Dancing Script', cursive; }
    //         .font-science-gothic { font-family: 'Science Gothic', sans-serif; }

    //         /*  - Dynamic font size overrides using CSS variables */
    // :root {
    //   --font-xs: ${baseFontSize - 2}px;
    //   --font-sm: ${baseFontSize}px;
    //   --font-md: ${baseFontSize + 1}px;
    //   --font-base: ${baseFontSize + 2}px;
    //   --font-lg: ${baseFontSize + 4}px;
    //   --font-xl: ${Math.round(baseFontSize * (fontSettings.headingScale || 1.5))}px;
    //   --font-2xl: ${Math.round(
    //     baseFontSize * (fontSettings.headingScale || 1.5) * 1.2
    //   )}px;
    //   --font-3xl: ${Math.round(
    //     baseFontSize * (fontSettings.headingScale || 1.5) * 1.5
    //   )}px;
    //   --font-4xl: ${Math.round(
    //     baseFontSize * (fontSettings.headingScale || 1.5) * 2
    //   )}px;
    // }

    // /* Override Tailwind text classes to use CSS variables */
    // .text-xs { font-size: var(--font-xs) !important; }
    // .text-sm { font-size: var(--font-sm) !important; }
    // .text-md { font-size: var(--font-md) !important; }
    // .text-base { font-size: var(--font-base) !important; }
    // .text-lg { font-size: var(--font-lg) !important; }
    // .text-xl { font-size: var(--font-xl) !important; }
    // .text-2xl { font-size: var(--font-2xl) !important; }
    // .text-3xl { font-size: var(--font-3xl) !important; }
    // .text-4xl { font-size: var(--font-4xl) !important; }

    //         /* Page break handling */
    //         .avoid-break {
    //           page-break-inside: avoid;
    //           break-inside: avoid;
    //         }

    //         h1, h2, h3, h4, h5, h6 {
    //           page-break-after: avoid;
    //           break-after: avoid;
    //         }

    //         /* Add space at top of each page except first */
    //         .page-content {
    //           padding-top: 0;
    //         }

    //         @media print {
    //           @page {
    //             size: A4;
    //             margin: 0;
    //           }

    //           /* This creates top margin on pages after first */
    //           body::before {
    //             content: "";
    //             display: block;
    //             height: 0;
    //           }
    //         }
    //       </style>
    //     </head>
    //     <body>
    //       <div class="page-content">
    //         ${html}
    //       </div>
    //     </body>
    //   </html>
    // `;

    // Use the enhanced CSS
    const fullHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <script src="https://cdn.tailwindcss.com"></script>
          ${
            googleFontImport
              ? `<link href="${googleFontImport}" rel="stylesheet">`
              : ""
          }
          ${getMultiPageCSS(baseFontSize, fontSettings)}
        </head>
        <body>
          ${html}
        </body>
      </html>
    `;

    // Launch Puppeteer
    // const browser = await puppeteer.launch({
    //   headless: true,
    //   args: ["--no-sandbox", "--disable-setuid-sandbox"],
    // });

    const browser = await puppeteer.launch({
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage", // Helps with memory issues
      ],
    });
    const page = await browser.newPage();

    // Set viewport for consistent rendering
    await page.setViewport({
      width: 794, // A4 width in pixels at 96 DPI
      height: 1123, // A4 height in pixels at 96 DPI
    });

    // Wait for fonts to load
    await page.setContent(fullHtml, {
      waitUntil: "networkidle0",
      timeout: 30000,
    });

    // Add extra wait for Google Fonts to load
    if (googleFontImport) {
      await page.evaluate(() => document.fonts.ready);
      await new Promise((resolve) => setTimeout(resolve, 500)); // Extra safety delay
    }

    // Generate PDF with exact styles
    // const pdfBuffer = await page.pdf({
    //   format: "A4",
    //   printBackground: true,
    //   margin: {
    //     top: "0mm",
    //     right: "0mm",
    //     bottom: "0mm",
    //     left: "0mm",
    //   },
    //   displayHeaderFooter: true,
    //   headerTemplate: '<div style="height: 20mm; width: 100%;"></div>',
    //   footerTemplate: "<div></div>",
    //   preferCSSPageSize: true,
    // });

    // Generate PDF with proper multi-page settings
    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: {
        top: "0mm",
        right: "0mm",
        bottom: "0mm",
        left: "0mm",
      },
      preferCSSPageSize: true,
      displayHeaderFooter: false, // Set to false for cleaner output
    });

    await browser.close();

    const fileName = `${resumeData.personalInfo.fullName.replace(
      /\s+/g,
      "_"
    )}_Resume.pdf`;

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${fileName}"`,
      },
    });
  } catch (error) {
    console.error("PDF Generation Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "PDF generation failed",
        error: String(error),
      },
      { status: 500 }
    );
  }
}

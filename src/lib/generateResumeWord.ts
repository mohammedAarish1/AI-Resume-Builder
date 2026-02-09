// lib/word-generator.ts
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  UnderlineType,
  BorderStyle,
  Table,
  TableRow,
  TableCell,
  WidthType,
  VerticalAlign,
  ShadingType,
} from "docx";

interface FontSettings {
  baseFontSize?: number;
  fontFamily?: string;
}

interface ResumeData {
  personalInfo: any;
  experience: any[];
  education: any[];
  skills: any;
  projects: any[];
  additionalInfo: any;
  fontSettings?: FontSettings;
}

// Font mapping for Word
const getFontFamily = (fontFamily?: string): string => {
  const fontMap: Record<string, string> = {
    "times-new-roman": "Times New Roman",
    georgia: "Georgia",
    garamond: "Garamond",
    calibri: "Calibri",
    arial: "Arial",
    helvetica: "Helvetica",
    roboto: "Roboto",
    lato: "Lato",
    "open-sans": "Open Sans",
    montserrat: "Montserrat",
  };
  return fontMap[fontFamily || "times-new-roman"] || "Times New Roman";
};

// Helper to format dates
const formatDate = (start: string, end?: string) => {
  const startMonth = start
    ? new Date(start).toLocaleDateString("en-US", { month: "short" })
    : "";
  const startYear = start
    ? new Date(start).toLocaleDateString("en-US", { year: "numeric" })
    : "";
  const endText =
    end && end.toLowerCase() !== "present"
      ? new Date(end).toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        })
      : "Present";
  return `${startMonth} ${startYear} — ${endText}`;
};

export const generateArchitecturalClarityWord = async (
  data: ResumeData
): Promise<Blob> => {
  const { personalInfo, experience, education, skills, projects, additionalInfo } = data;
  const fontSettings = data.fontSettings || { baseFontSize: 10, fontFamily: "times-new-roman" };
  const baseFontSize = fontSettings.baseFontSize || 10;
  const fontFamily = getFontFamily(fontSettings.fontFamily);

  // Calculate font sizes
  const fontSizes = {
    xs: (baseFontSize - 2) * 2, // Word uses half-points
    sm: baseFontSize * 2,
    md: (baseFontSize + 1) * 2,
    base: (baseFontSize + 2) * 2,
    lg: (baseFontSize + 4) * 2,
    xl: Math.round(baseFontSize * 1.5) * 2,
    "2xl": Math.round(baseFontSize * 1.8) * 2,
    "3xl": Math.round(baseFontSize * 2.4) * 2,
  };

  const sections = [];

  // Create a two-column table for layout (35% left, 65% right)
  const mainTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.NONE, size: 0 },
      bottom: { style: BorderStyle.NONE, size: 0 },
      left: { style: BorderStyle.NONE, size: 0 },
      right: { style: BorderStyle.NONE, size: 0 },
      insideHorizontal: { style: BorderStyle.NONE, size: 0 },
      insideVertical: { style: BorderStyle.NONE, size: 0 },
    },
    rows: [],
  });

  // LEFT COLUMN CONTENT
  const leftColumnContent: Paragraph[] = [];

  // Header with name and title
  leftColumnContent.push(
    new Paragraph({
      children: [
        new TextRun({
          text: personalInfo.fullName,
          bold: true,
          size: fontSizes["3xl"],
          color: "FFFFFF",
          font: fontFamily,
        }),
      ],
      spacing: { before: 200, after: 50 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: experience?.[0]?.position || "Professional Developer",
          size: fontSizes.sm,
          color: "EF4444",
          font: fontFamily,
        }),
      ],
      spacing: { after: 200 },
    })
  );

  // Contact info
  if (personalInfo.phone) {
    leftColumnContent.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `📞 ${personalInfo.phone}`,
            size: fontSizes.xs,
            color: "D1D5DB",
            font: fontFamily,
          }),
        ],
        spacing: { after: 100 },
      })
    );
  }

  if (personalInfo.email) {
    leftColumnContent.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `✉ ${personalInfo.email}`,
            size: fontSizes.xs,
            color: "D1D5DB",
            font: fontFamily,
          }),
        ],
        spacing: { after: 100 },
      })
    );
  }

  if (personalInfo.location) {
    leftColumnContent.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `📍 ${personalInfo.location}`,
            size: fontSizes.xs,
            color: "D1D5DB",
            font: fontFamily,
          }),
        ],
        spacing: { after: 100 },
      })
    );
  }

  if (personalInfo.linkedin) {
    leftColumnContent.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `🔗 ${personalInfo.linkedin.replace("www.", "").replace("linkedin.com/in/", "in/")}`,
            size: fontSizes.xs,
            color: "D1D5DB",
            font: fontFamily,
          }),
        ],
        spacing: { after: 200 },
      })
    );
  }

  // Skills section
  if (skills?.technical?.length > 0) {
    leftColumnContent.push(
      new Paragraph({
        children: [
          new TextRun({
            text: "TECHNICAL SKILLS",
            bold: true,
            size: fontSizes.sm,
            color: "FFFFFF",
            font: fontFamily,
          }),
        ],
        spacing: { before: 300, after: 150 },
        border: {
          bottom: { color: "4B5563", space: 1, size: 6, style: BorderStyle.SINGLE },
        },
      })
    );

    skills.technical.forEach((skill: string) => {
      leftColumnContent.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `• ${skill}`,
              size: fontSizes.xs,
              color: "FFFFFF",
              font: fontFamily,
            }),
          ],
          spacing: { after: 80 },
        })
      );
    });
  }

  // Education
  if (education?.length > 0) {
    leftColumnContent.push(
      new Paragraph({
        children: [
          new TextRun({
            text: "EDUCATION",
            bold: true,
            size: fontSizes.sm,
            color: "FFFFFF",
            font: fontFamily,
          }),
        ],
        spacing: { before: 300, after: 150 },
        border: {
          bottom: { color: "4B5563", space: 1, size: 6, style: BorderStyle.SINGLE },
        },
      })
    );

    education.forEach((edu: any) => {
      leftColumnContent.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `${edu.degree}${edu.field ? ` in ${edu.field}` : ""}`,
              bold: true,
              size: fontSizes.xs,
              color: "F3F4F6",
              font: fontFamily,
            }),
          ],
          spacing: { after: 50 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: edu.institution,
              size: fontSizes.xs,
              color: "EF4444",
              font: fontFamily,
            }),
          ],
          spacing: { after: 50 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: `${edu.location || ""} | ${formatDate(edu.startDate, edu.endDate)}`,
              size: fontSizes.xs,
              color: "9CA3AF",
              font: fontFamily,
            }),
          ],
          spacing: { after: edu.gpa ? 50 : 200 },
        })
      );

      if (edu.gpa) {
        leftColumnContent.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `GPA: ${edu.gpa}`,
                size: fontSizes.xs,
                color: "9CA3AF",
                font: fontFamily,
              }),
            ],
            spacing: { after: 200 },
          })
        );
      }
    });
  }

  // RIGHT COLUMN CONTENT
  const rightColumnContent: Paragraph[] = [];

  // Summary
  if (personalInfo.summary) {
    rightColumnContent.push(
      new Paragraph({
        children: [
          new TextRun({
            text: "PROFILE SUMMARY",
            bold: true,
            size: fontSizes.lg,
            color: "111827",
            font: fontFamily,
          }),
        ],
        spacing: { before: 200, after: 150 },
        border: {
          bottom: { color: "DC2626", space: 1, size: 12, style: BorderStyle.SINGLE },
        },
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: personalInfo.summary,
            size: fontSizes.sm,
            color: "374151",
            font: fontFamily,
          }),
        ],
        spacing: { after: 300 },
      })
    );
  }

  // Projects
  if (projects?.length > 0) {
    rightColumnContent.push(
      new Paragraph({
        children: [
          new TextRun({
            text: "KEY PROJECTS",
            bold: true,
            size: fontSizes.lg,
            color: "111827",
            font: fontFamily,
          }),
        ],
        spacing: { before: 200, after: 150 },
        border: {
          bottom: { color: "DC2626", space: 1, size: 12, style: BorderStyle.SINGLE },
        },
      })
    );

    projects.forEach((project: any) => {
      rightColumnContent.push(
        new Paragraph({
          children: [
            new TextRun({
              text: project.name,
              bold: true,
              size: fontSizes.sm,
              color: "111827",
              font: fontFamily,
            }),
          ],
          spacing: { before: 150, after: 50 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: project.description,
              size: fontSizes.xs,
              color: "374151",
              font: fontFamily,
            }),
          ],
          spacing: { after: 50 },
        })
      );

      if (project.technologies) {
        rightColumnContent.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `Tech: ${project.technologies}`,
                size: fontSizes.xs,
                color: "6B7280",
                italics: true,
                font: fontFamily,
              }),
            ],
            spacing: { after: 150 },
          })
        );
      }
    });
  }

  // Experience
  if (experience?.length > 0) {
    rightColumnContent.push(
      new Paragraph({
        children: [
          new TextRun({
            text: "PROFESSIONAL EXPERIENCE",
            bold: true,
            size: fontSizes.lg,
            color: "111827",
            font: fontFamily,
          }),
        ],
        spacing: { before: 300, after: 150 },
        border: {
          bottom: { color: "DC2626", space: 1, size: 12, style: BorderStyle.SINGLE },
        },
      })
    );

    experience.forEach((exp: any) => {
      rightColumnContent.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `${exp.position} at ${exp.company}`,
              bold: true,
              size: fontSizes.md,
              color: "111827",
              font: fontFamily,
            }),
          ],
          spacing: { before: 200, after: 50 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: `${exp.location} | ${formatDate(exp.startDate, exp.endDate)}`,
              size: fontSizes.xs,
              color: "DC2626",
              font: fontFamily,
            }),
          ],
          spacing: { after: 100 },
        })
      );

      if (exp.bulletPoints?.length > 0) {
        exp.bulletPoints.forEach((point: string) => {
          rightColumnContent.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: point,
                  size: fontSizes.sm,
                  color: "374151",
                  font: fontFamily,
                }),
              ],
              bullet: { level: 0 },
              spacing: { after: 80 },
            })
          );
        });
      } else if (exp.description) {
        rightColumnContent.push(
          new Paragraph({
            children: [
              new TextRun({
                text: exp.description,
                size: fontSizes.sm,
                color: "374151",
                font: fontFamily,
              }),
            ],
            spacing: { after: 150 },
          })
        );
      }
    });
  }

  // Create the two-column layout using table
  const row = new TableRow({
    children: [
      new TableCell({
        children: leftColumnContent,
        width: { size: 35, type: WidthType.PERCENTAGE },
        shading: { fill: "0F172A", type: ShadingType.SOLID },
        margins: { top: 400, bottom: 400, left: 300, right: 300 },
        verticalAlign: VerticalAlign.TOP,
      }),
      new TableCell({
        children: rightColumnContent,
        width: { size: 65, type: WidthType.PERCENTAGE },
        margins: { top: 400, bottom: 400, left: 400, right: 400 },
        verticalAlign: VerticalAlign.TOP,
      }),
    ],
  });

  mainTable.addChildElement(row);

  // Create document
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 0, right: 0, bottom: 0, left: 0 },
          },
        },
        children: [mainTable],
      },
    ],
  });

  // Generate blob
  const blob = await Packer.toBlob(doc);
  return blob;
};

// Export function to generate Word for any template
export const generateResumeWord = async (
  data: ResumeData,
  template: string
): Promise<Blob> => {
  // For now, using ArchitecturalClarity as example
  // You can add more template generators here
  switch (template) {
    case "architecturalClarity":
      return generateArchitecturalClarityWord(data);
    // Add more cases for other templates
    default:
      return generateArchitecturalClarityWord(data);
  }
};
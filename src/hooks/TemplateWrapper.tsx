// components/templates/TemplateWrapper.tsx

import React from "react";
import {
  getFontClassName,
  getFontFamilyCSS,
  getFontByValue,
} from "@/lib/fontConfig";

interface FontSettings {
  baseFontSize?: number;
  headingScale?: number;
  fontFamily?: string;
}

interface TemplateWrapperProps {
  children: React.ReactNode;
  fontSettings?: FontSettings;
  scale?: number;
}

export const useTemplateFontSettings = (fontSettings?: FontSettings) => {
  const baseFontSize = fontSettings?.baseFontSize || 14;
  const headingScale = fontSettings?.headingScale || 1.5;
  const fontFamily = fontSettings?.fontFamily || "times-new-roman";

  const fontSizes = {
    xxs: `${baseFontSize - 4}px`,
    xs: `${baseFontSize - 2}px`,
    sm: `${baseFontSize}px`,
    md: `${baseFontSize + 1}px`,
    base: `${baseFontSize + 2}px`,
    lg: `${baseFontSize + 4}px`,
    xl: `${Math.round(baseFontSize * headingScale)}px`,
    "2xl": `${Math.round(baseFontSize * headingScale * 1.2)}px`,
    "3xl": `${Math.round(baseFontSize * headingScale * 1.5)}px`,
    "4xl": `${Math.round(baseFontSize * headingScale * 2)}px`,
  };

  return {
    fontSizes,
    fontClassName: getFontClassName(fontFamily),
    fontFamilyCSS: getFontFamilyCSS(fontFamily),
  };
};

const TemplateWrapper: React.FC<TemplateWrapperProps> = ({
  children,
  fontSettings,
  scale = 1,
}) => {
  const {fontSizes, fontClassName,fontFamilyCSS } = useTemplateFontSettings(fontSettings);

  return (
    <div
      className={`bg-white min-h-screen ${fontClassName}`}
      style={{
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        width: "",
        height: "11in",
        // fontFamily: fontFamilyCSS,
         '--font-xs': fontSizes.xs,
        '--font-sm': fontSizes.sm,
        '--font-md': fontSizes.md,
        '--font-base': fontSizes.base,
        '--font-lg': fontSizes.lg,
        '--font-xl': fontSizes.xl,
        '--font-2xl': fontSizes['2xl'],
        '--font-3xl': fontSizes['3xl'],
        '--font-4xl': fontSizes['4xl'],
      }as React.CSSProperties}
    >
      {children}
    </div>
  );
};

export default TemplateWrapper;

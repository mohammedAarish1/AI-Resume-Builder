'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ResumeData } from '@/types/resume';

interface ResumeContextType {
  resumeData: ResumeData | null;
  setResumeData: (data: ResumeData) => void;
  clearResumeData: () => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resumeData, setResumeDataState] = useState<ResumeData | null>(null);

  const setResumeData = (data: ResumeData) => {
    setResumeDataState(data);
    // Also save to localStorage for persistence
    // if (typeof window !== 'undefined') {
    //   localStorage.setItem('resumeData', JSON.stringify(data));
    // }
  };

  const clearResumeData = () => {
    setResumeDataState(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('resumeData');
    }
  };

  // Load from localStorage on mount
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('resumeData');
      if (saved) {
        try {
          setResumeDataState(JSON.parse(saved));
        } catch (error) {
          console.error('Error loading resume data:', error);
        }
      }
    }
  }, []);

  return (
    <ResumeContext.Provider value={{ resumeData, setResumeData, clearResumeData }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
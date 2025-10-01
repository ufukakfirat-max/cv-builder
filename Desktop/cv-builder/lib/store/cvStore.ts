// lib/store/cvStore.ts
import { create } from 'zustand';

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  title: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface Skills {
  technical: string[];
  languages: string[];
  soft: string[];
}

export interface CVData {
  personal: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: Skills;
  selectedTemplate: 'professional' | 'modern' | null;
}

interface CVStore extends CVData {
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  addExperience: () => void;
  updateExperience: (id: string, data: Partial<Experience>) => void;
  addEducation: () => void;
  updateEducation: (id: string, data: Partial<Education>) => void;
  addSkill: (category: keyof Skills, skill: string) => void;
  removeSkill: (category: keyof Skills, index: number) => void;
  setTemplate: (template: 'professional' | 'modern') => void;
}

const initialState: CVData = {
  personal: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    title: '',
  },
  experience: [{
    id: crypto.randomUUID(),
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
  }],
  education: [{
    id: crypto.randomUUID(),
    school: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
  }],
  skills: {
    technical: [],
    languages: [],
    soft: [],
  },
  selectedTemplate: null,
};

export const useCVStore = create<CVStore>((set) => ({
  ...initialState,

  updatePersonalInfo: (info) =>
    set((state) => ({
      personal: { ...state.personal, ...info },
    })),

  addExperience: () =>
    set((state) => ({
      experience: [
        ...state.experience,
        {
          id: crypto.randomUUID(),
          company: '',
          position: '',
          startDate: '',
          endDate: '',
          current: false,
          description: '',
        },
      ],
    })),

  updateExperience: (id, data) =>
    set((state) => ({
      experience: state.experience.map((exp) =>
        exp.id === id ? { ...exp, ...data } : exp
      ),
    })),

  addEducation: () =>
    set((state) => ({
      education: [
        ...state.education,
        {
          id: crypto.randomUUID(),
          school: '',
          degree: '',
          field: '',
          startDate: '',
          endDate: '',
        },
      ],
    })),

  updateEducation: (id, data) =>
    set((state) => ({
      education: state.education.map((edu) =>
        edu.id === id ? { ...edu, ...data } : edu
      ),
    })),

  addSkill: (category, skill) =>
    set((state) => ({
      skills: {
        ...state.skills,
        [category]: [...state.skills[category], skill],
      },
    })),

  removeSkill: (category, index) =>
    set((state) => ({
      skills: {
        ...state.skills,
        [category]: state.skills[category].filter((_, i) => i !== index),
      },
    })),

  setTemplate: (template) => set({ selectedTemplate: template }),
}));
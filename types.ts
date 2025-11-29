import { ReactNode } from 'react';

export interface MindMapNode {
  id: string;
  label: string;
  type: 'root' | 'step' | 'substep';
  parent?: string;
}

export interface Assignment {
  id: number;
  title: string;
  subtitle: string;
  icon: ReactNode;
  description: string;
  marks: {
    core: number;
    bonus: number;
  };
  tasks: string[];
  bonus: string;
  mindMap: MindMapNode[];
}

// Declare GSAP on window for TypeScript
declare global {
  interface Window {
    gsap: any;
  }
}
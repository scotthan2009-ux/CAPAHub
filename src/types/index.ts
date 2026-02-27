export type UserMode = 'guided' | 'self-service';

export interface UserProgress {
  mode: UserMode;
  completedModules: string[];
  currentStep: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string; // e.g. "15 min"
  status: 'locked' | 'in_progress' | 'completed';
  order: number;
}

export interface CaseItem {
  id: string;
  title: string;
  category: 'translation' | 'dtp' | 'engineering';
  difficulty: 1 | 2 | 3 | 4 | 5;
  description: string;
  tags: string[];
}

export interface CaseDetail extends CaseItem {
  badVersion: CAPAReport;
  goodVersion: CAPAReport;
  annotations: Annotation[];
}

export interface CAPAReport {
  incident: string;
  immediateAction: string;
  rootCause: string;
  correctiveAction: string;
  preventiveAction: string;
}

export interface Annotation {
  id: string;
  targetSection: keyof CAPAReport;
  badVersionComment: string;
  goodVersionComment: string;
  severity: 'critical' | 'major' | 'minor';
}

export interface SandboxSession {
  id: string;
  projectName: string;
  status: 'draft' | 'completed' | 'exported';
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  metadata?: {
    formUpdate?: Partial<CAPAReport>;
    currentDepth?: number;
  };
}

export interface Resource {
  id: string;
  title: string;
  type: 'template' | 'glossary' | 'standard';
  description: string;
  fileUrl: string;
  version: string;
  downloadCount: number;
}

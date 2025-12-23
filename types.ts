
export enum AgentStatus {
  IDLE = 'IDLE',
  THINKING = 'THINKING',
  WORKING = 'WORKING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface ProjectFile {
  path: string;
  content: string;
  language: string;
  agent: string;
}

export interface ProjectResponse {
  projectName: string;
  description: string;
  files: ProjectFile[];
  databaseSchema: string;
  mermaidSchema: string;
  evaluation: {
    score: number;
    securityRating: number;
    performanceRating: number;
    feedback: string;
    strengths: string[];
    improvements: string[];
  };
  usageInstructions: string;
}

export interface AgentRole {
  id: string;
  name: string;
  goal: string;
  icon: string;
  status: AgentStatus;
}

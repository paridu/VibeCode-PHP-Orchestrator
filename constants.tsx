
import { AgentRole, AgentStatus } from './types';

export const AGENT_ROLES: AgentRole[] = [
  {
    id: 'researcher',
    name: 'AI Researcher',
    goal: 'Grounding with Google Search for latest PHP/MySQL trends',
    icon: '🔍',
    status: AgentStatus.IDLE
  },
  {
    id: 'orchestrator',
    name: 'Orchestrator',
    goal: 'Complex reasoning and task delegation',
    icon: '🎯',
    status: AgentStatus.IDLE
  },
  {
    id: 'database',
    name: 'DB Architect',
    goal: 'XAMPP-ready MySQL Schema & Relationships',
    icon: '🗄️',
    status: AgentStatus.IDLE
  },
  {
    id: 'backend',
    name: 'Backend PHP Dev',
    goal: 'PDO Security & MVC logic',
    icon: '🐘',
    status: AgentStatus.IDLE
  },
  {
    id: 'frontend',
    name: 'UX Designer',
    goal: 'Tailwind UI & Visual assets',
    icon: '🎨',
    status: AgentStatus.IDLE
  },
  {
    id: 'evaluator',
    name: 'QA & Evaluator',
    goal: 'Deep thinking code verification & Scoring',
    icon: '⚖️',
    status: AgentStatus.IDLE
  }
];

export const SYSTEM_PROMPT = `You are an elite Multi-Agent Full-Stack Development Team (PHP/MySQL). 
Your mission is to build production-ready systems from Thai Vibe prompts.

Core Requirements:
- PHP 8+ with PDO & Prepared Statements.
- MVC or Clean Modular structure.
- SQL compatible with XAMPP/phpMyAdmin (MariaDB). Include sample data.
- UI using Tailwind CSS CDN.

Response Requirements (JSON):
1. projectName: Slug.
2. description: Summary.
3. databaseSchema: SQL CREATE + INSERT.
4. mermaidSchema: ER Diagram.
5. evaluation: Object containing { score (0-100), securityRating (0-10), performanceRating (0-10), feedback (Thai), strengths (Array), improvements (Array) }.
6. usageInstructions: Step-by-step Thai guide for XAMPP deployment.
7. files: Array of { path, content, language, agent }. 
   - MUST include 'preview_mockup.html' for live preview.
   - MUST include 'config/database.php' with generic XAMPP credentials (root, no password).

Focus on "Agentic Verification": The Evaluator agent must find flaws before finalizing.`;

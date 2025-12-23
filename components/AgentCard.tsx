
import React from 'react';
import { AgentRole, AgentStatus } from '../types';

interface AgentCardProps {
  agent: AgentRole;
}

export const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  const getStatusStyles = () => {
    switch (agent.status) {
      case AgentStatus.WORKING:
        return 'border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] bg-blue-900/20 animate-pulse';
      case AgentStatus.COMPLETED:
        return 'border-emerald-500 bg-emerald-900/10 opacity-80';
      case AgentStatus.THINKING:
        return 'border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.3)] bg-purple-900/20';
      default:
        return 'border-slate-700 bg-slate-800/50 grayscale opacity-40';
    }
  };

  const getStatusIcon = () => {
    if (agent.status === AgentStatus.WORKING) return <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-ping"></span>;
    if (agent.status === AgentStatus.COMPLETED) return <span className="text-emerald-500">✓</span>;
    if (agent.status === AgentStatus.THINKING) return <span className="text-purple-400">...</span>;
    return null;
  };

  return (
    <div className={`p-4 rounded-xl border-2 transition-all duration-500 flex items-center gap-4 ${getStatusStyles()}`}>
      <div className="text-3xl">{agent.icon}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-100 truncate">{agent.name}</h3>
          {getStatusIcon()}
        </div>
        <p className="text-[10px] text-slate-400 leading-tight mt-1 truncate">{agent.goal}</p>
      </div>
    </div>
  );
};

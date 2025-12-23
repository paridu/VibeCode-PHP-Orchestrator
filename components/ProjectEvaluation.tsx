
import React from 'react';
import { ProjectResponse } from '../types';

interface ProjectEvaluationProps {
  project: ProjectResponse;
}

export const ProjectEvaluation: React.FC<ProjectEvaluationProps> = ({ project }) => {
  const { evaluation, usageInstructions } = project;

  return (
    <div className="space-y-6 overflow-y-auto max-h-full pb-10">
      {/* Scoring Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center">
          <div className="text-3xl font-bold text-blue-400">{evaluation.score}</div>
          <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Overall Quality</div>
        </div>
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center">
          <div className="text-3xl font-bold text-emerald-400">{evaluation.securityRating}/10</div>
          <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Security Audit</div>
        </div>
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center">
          <div className="text-3xl font-bold text-purple-400">{evaluation.performanceRating}/10</div>
          <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Performance</div>
        </div>
      </div>

      {/* Feedback & Usage */}
      <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-5">
        <h3 className="text-sm font-bold text-blue-400 mb-3 flex items-center gap-2">
          <span>📝</span> AI Evaluator Feedback
        </h3>
        <p className="text-sm text-slate-300 mb-4 leading-relaxed">{evaluation.feedback}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-xs font-bold text-emerald-500 uppercase mb-2">Strengths</h4>
            <ul className="space-y-1">
              {evaluation.strengths.map((s, i) => <li key={i} className="text-xs text-slate-400 flex items-start gap-2"><span>•</span> {s}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold text-amber-500 uppercase mb-2">Room for Growth</h4>
            <ul className="space-y-1">
              {evaluation.improvements.map((s, i) => <li key={i} className="text-xs text-slate-400 flex items-start gap-2"><span>•</span> {s}</li>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/50 border border-blue-900/30 rounded-xl p-5 border-l-4 border-l-blue-500">
        <h3 className="text-sm font-bold text-blue-400 mb-3 flex items-center gap-2">
          <span>📖</span> วิธีการนำไปใช้งาน (XAMPP)
        </h3>
        <div className="text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">
          {usageInstructions}
        </div>
      </div>
    </div>
  );
};

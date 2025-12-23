
import React, { useState, useEffect, useCallback } from 'react';
import JSZip from 'jszip';
import * as FileSaver from 'file-saver';
import { AgentRole, AgentStatus, ProjectResponse } from './types';
import { AGENT_ROLES } from './constants';
import { AgentCard } from './components/AgentCard';
import { CodeExplorer } from './components/CodeExplorer';
import { DatabaseDiagram } from './components/DatabaseDiagram';
import { LivePreview } from './components/LivePreview';
import { ProjectEvaluation } from './components/ProjectEvaluation';
import { ChatBot } from './components/ChatBot';
import { generateProject, researchWithSearch, speakText } from './services/geminiService';

const App: React.FC = () => {
  const [vibe, setVibe] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [agents, setAgents] = useState<AgentRole[]>(AGENT_ROLES);
  const [project, setProject] = useState<ProjectResponse | null>(null);
  const [currentStep, setCurrentStep] = useState<string>('Ready to start');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'code' | 'schema' | 'preview' | 'eval'>('eval');

  const updateAgentStatus = useCallback((id: string, status: AgentStatus) => {
    setAgents(prev => prev.map(agent => 
      agent.id === id ? { ...agent, status } : agent
    ));
  }, []);

  const simulateWorkflow = async (vibeText: string) => {
    setIsGenerating(true);
    setProject(null);
    setErrorMessage(null);
    setAgents(AGENT_ROLES.map(a => ({ ...a, status: AgentStatus.IDLE })));

    try {
      // 1. Researcher (Grounding)
      setCurrentStep('Researcher: Grounding with Google Search...');
      updateAgentStatus('researcher', AgentStatus.WORKING);
      const researchData = await researchWithSearch(vibeText);
      updateAgentStatus('researcher', AgentStatus.COMPLETED);

      // 2. Orchestrator (Thinking Mode)
      setCurrentStep('Orchestrator: Thinking deep about architecture...');
      updateAgentStatus('orchestrator', AgentStatus.THINKING);
      await new Promise(r => setTimeout(r, 1000));
      updateAgentStatus('orchestrator', AgentStatus.COMPLETED);

      // 3. Generation Phase
      setCurrentStep('Agents: Collaborating on Code & Assets...');
      updateAgentStatus('database', AgentStatus.WORKING);
      updateAgentStatus('backend', AgentStatus.WORKING);
      updateAgentStatus('frontend', AgentStatus.WORKING);
      
      const result = await generateProject(vibeText, researchData);
      
      updateAgentStatus('database', AgentStatus.COMPLETED);
      updateAgentStatus('backend', AgentStatus.COMPLETED);
      updateAgentStatus('frontend', AgentStatus.COMPLETED);

      // 4. Evaluator (Think + Score)
      setCurrentStep('Evaluator: Performing deep-think quality audit...');
      updateAgentStatus('evaluator', AgentStatus.THINKING);
      await new Promise(r => setTimeout(r, 1500));
      updateAgentStatus('evaluator', AgentStatus.COMPLETED);

      setProject(result);
      setCurrentStep('Success! Ready to deploy.');
      setViewMode('eval');
    } catch (error: any) {
      console.error(error);
      setErrorMessage(error.message || "An error occurred.");
      setCurrentStep('Generation Failed.');
      setAgents(prev => prev.map(a => ({ ...a, status: AgentStatus.ERROR })));
    } finally {
      setIsGenerating(false);
    }
  };

  const playAudioSummary = async () => {
    if (!project) return;
    const summary = `${project.projectName}. ${project.description}. Overall quality score is ${project.evaluation.score}.`;
    const audioData = await speakText(summary);
    if (audioData) {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
      const dataInt16 = new Int16Array(audioData.buffer);
      const buffer = audioCtx.createBuffer(1, dataInt16.length, 24000);
      const channelData = buffer.getChannelData(0);
      for (let i = 0; i < dataInt16.length; i++) {
        channelData[i] = dataInt16[i] / 32768.0;
      }
      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      source.connect(audioCtx.destination);
      source.start();
    }
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vibe.trim() || isGenerating) return;
    simulateWorkflow(vibe);
  };

  const downloadZip = async () => {
    if (!project) return;
    try {
      const zip = new JSZip();
      const folder = zip.folder(project.projectName || 'vibe-project');
      if (!folder) throw new Error("ZIP error");
      project.files.forEach(f => folder.file(f.path, f.content));
      const dbFolder = folder.folder('database');
      if (dbFolder) dbFolder.file('schema.sql', project.databaseSchema);
      folder.file('README.md', `# ${project.projectName}\n\n${project.usageInstructions}`);
      const content = await zip.generateAsync({ type: 'blob' });
      const saveFunction = (FileSaver as any).saveAs || (FileSaver as any).default || FileSaver;
      saveFunction(content, `${project.projectName}.zip`);
    } catch (err) {
      alert("ZIP Failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-4 md:p-8 max-w-7xl mx-auto space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-purple-500 to-emerald-400 bg-clip-text text-transparent">
            VibeCode PHP <span className="text-sm font-mono opacity-60 text-slate-400 px-2">v2.5 Agentic</span>
          </h1>
          <p className="text-slate-400 mt-2 text-sm font-medium">Smart Multi-Agent Workflow (Pro Thinking Mode)</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className={`h-2.5 w-2.5 rounded-full ${isGenerating ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`}></span>
            <span className="text-slate-300">{currentStep}</span>
          </div>
          {errorMessage && <span className="text-[10px] text-red-400 font-mono truncate">{errorMessage}</span>}
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span>✍️</span> Your App Vibe
            </h2>
            <form onSubmit={handleGenerate} className="space-y-4">
              <textarea
                value={vibe}
                onChange={(e) => setVibe(e.target.value)}
                placeholder="เช่น: ระบบจองคิวโรงพยาบาล มีหมอหลายแผนก..."
                className="w-full h-40 bg-slate-900/80 border border-slate-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-200 placeholder:text-slate-600 font-medium"
              />
              <button
                type="submit"
                disabled={isGenerating || !vibe.trim()}
                className={`w-full py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all transform active:scale-95 ${
                  isGenerating ? 'bg-slate-700 opacity-50' : 'bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-500/20'
                }`}
              >
                {isGenerating ? "Orchestrating AI..." : "🚀 Generate Full-Stack"}
              </button>
            </form>
          </section>

          <section className="space-y-3">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2">Workforce Activity</h2>
            <div className="grid grid-cols-1 gap-3">
              {agents.map((agent) => <AgentCard key={agent.id} agent={agent} />)}
            </div>
          </section>
        </div>

        <div className="lg:col-span-8 flex flex-col min-h-[600px]">
          {project ? (
            <div className="flex-1 flex flex-col space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="flex flex-col md:flex-row md:items-center justify-between px-2 gap-4">
                <div className="flex items-center gap-4">
                  <button onClick={playAudioSummary} className="w-10 h-10 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center hover:bg-blue-600/40 transition-colors" title="Listen to Summary">
                    🔊
                  </button>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">{project.projectName}</h2>
                    <p className="text-xs text-slate-400 mt-0.5">{project.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-slate-800 p-1 rounded-lg border border-slate-700 flex">
                    <button onClick={() => setViewMode('eval')} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${viewMode === 'eval' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>Summary</button>
                    <button onClick={() => setViewMode('preview')} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${viewMode === 'preview' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>UI Mockup</button>
                    <button onClick={() => setViewMode('code')} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${viewMode === 'code' ? 'bg-slate-600 text-white' : 'text-slate-400'}`}>Files</button>
                  </div>
                  <button onClick={downloadZip} className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-2">📦 ZIP</button>
                </div>
              </div>
              
              <div className="flex-1 overflow-hidden min-h-[500px]">
                {viewMode === 'eval' && <ProjectEvaluation project={project} />}
                {viewMode === 'preview' && <LivePreview files={project.files} />}
                {viewMode === 'code' && <CodeExplorer files={project.files} />}
                {viewMode === 'schema' && <DatabaseDiagram definition={project.mermaidSchema} />}
              </div>
            </div>
          ) : (
            <div className="flex-1 border-2 border-dashed border-slate-700 rounded-2xl flex flex-col items-center justify-center text-slate-500 bg-slate-800/20 text-center px-4">
              <div className="text-6xl mb-4 grayscale opacity-30">🧠</div>
              <p className="text-lg font-medium text-slate-300">Start your next big idea.</p>
              <p className="text-sm opacity-60 max-w-sm mt-2">Vibe Coding uses high-intelligence reasoning to build PHP scaffolds ready for XAMPP deployment.</p>
            </div>
          )}
        </div>
      </main>

      <ChatBot />
      <footer className="text-center py-8 border-t border-slate-800">
        <p className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">Powered by Gemini 3.0 Pro & Flash-Lite</p>
      </footer>
    </div>
  );
};

export default App;

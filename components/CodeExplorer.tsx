
import React, { useState } from 'react';
import { ProjectFile } from '../types';

interface CodeExplorerProps {
  files: ProjectFile[];
}

export const CodeExplorer: React.FC<CodeExplorerProps> = ({ files }) => {
  const [selectedFilePath, setSelectedFilePath] = useState<string | null>(files[0]?.path || null);

  const selectedFile = files.find(f => f.path === selectedFilePath) || files[0];

  return (
    <div className="flex h-full border border-slate-700 rounded-xl overflow-hidden bg-slate-900 shadow-2xl">
      {/* File Sidebar */}
      <div className="w-64 border-r border-slate-700 bg-slate-800/50 overflow-y-auto">
        <div className="p-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Project Files</div>
        <div className="space-y-0.5 px-2 pb-4">
          {files.map((file) => (
            <button
              key={file.path}
              onClick={() => setSelectedFilePath(file.path)}
              className={`w-full text-left px-3 py-2 rounded text-sm transition-colors flex items-center gap-2 group ${
                selectedFilePath === file.path 
                ? 'bg-blue-600 text-white' 
                : 'text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            >
              <span className="text-xs opacity-60">
                {file.path.endsWith('.php') ? '🐘' : file.path.endsWith('.sql') ? '🗄️' : '📄'}
              </span>
              <span className="truncate flex-1">{file.path}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 flex flex-col bg-slate-950 overflow-hidden">
        {selectedFile && (
          <>
            <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-blue-400">{selectedFile.path}</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[10px] text-slate-500 border border-slate-700 uppercase">
                  {selectedFile.agent}
                </span>
              </div>
              <button 
                onClick={() => navigator.clipboard.writeText(selectedFile.content)}
                className="text-[10px] px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 transition-colors"
              >
                Copy
              </button>
            </div>
            <pre className="flex-1 p-6 overflow-auto font-mono text-sm text-slate-300 leading-relaxed custom-scrollbar">
              <code>{selectedFile.content}</code>
            </pre>
          </>
        )}
        {!selectedFile && (
          <div className="flex-1 flex items-center justify-center text-slate-600">
            Select a file to view code
          </div>
        )}
      </div>
    </div>
  );
};

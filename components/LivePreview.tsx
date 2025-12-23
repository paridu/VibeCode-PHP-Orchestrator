
import React from 'react';
import { ProjectFile } from '../types';

interface LivePreviewProps {
  files: ProjectFile[];
}

export const LivePreview: React.FC<LivePreviewProps> = ({ files }) => {
  // Look for the specific preview file or fall back to any HTML-like file
  const previewFile = files.find(f => f.path.includes('preview_mockup.html')) || 
                      files.find(f => f.path.endsWith('.html')) ||
                      files.find(f => f.path.includes('index.php')) ||
                      files.find(f => f.path.includes('view'));

  if (!previewFile) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500 bg-slate-900 border border-slate-700 rounded-xl">
        <span className="text-4xl mb-4">🚫</span>
        <p>No previewable UI file found in this project.</p>
      </div>
    );
  }

  // Basic cleanup for PHP files to show them as HTML mocks
  let content = previewFile.content;
  if (previewFile.path.endsWith('.php')) {
    content = content.replace(/<\?php[\s\S]*?\?>/g, '<!-- PHP Logic Placeholder -->');
    content = content.replace(/<\?=[\s\S]*?\?>/g, '[Dynamic Content]');
  }

  const srcDoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          body { background-color: #f8fafc; color: #1e293b; }
        </style>
      </head>
      <body>
        ${content}
      </body>
    </html>
  `;

  return (
    <div className="flex flex-col h-full bg-white rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
      <div className="bg-slate-200 px-4 py-2 border-b border-slate-300 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-amber-400"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
          </div>
          <span className="ml-2 text-[10px] font-mono text-slate-500 truncate max-w-[200px]">
            Previewing: ${previewFile.path}
          </span>
        </div>
        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">UI Mockup</div>
      </div>
      <iframe
        title="Live Preview"
        srcDoc={srcDoc}
        className="w-full h-full border-none"
        sandbox="allow-scripts"
      />
    </div>
  );
};

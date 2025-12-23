
import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface DatabaseDiagramProps {
  definition: string;
}

export const DatabaseDiagram: React.FC<DatabaseDiagramProps> = ({ definition }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'dark',
      securityLevel: 'loose',
      er: {
        useMaxWidth: true,
      },
    });
  }, []);

  useEffect(() => {
    if (containerRef.current && definition) {
      containerRef.current.innerHTML = `<div class="mermaid">${definition}</div>`;
      mermaid.contentLoaded();
    }
  }, [definition]);

  return (
    <div className="bg-slate-900 rounded-xl p-6 border border-slate-700 overflow-x-auto min-h-[300px] flex items-center justify-center">
      <div ref={containerRef} className="w-full"></div>
    </div>
  );
};

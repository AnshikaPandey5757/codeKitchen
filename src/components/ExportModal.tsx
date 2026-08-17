'use client';

import React, { useState } from 'react';
import { GeneratedPitchData } from '@/types/pitch';
import { X, FileText, Download, Copy, Check, Sparkles, FileCode, Printer } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  pitchData: GeneratedPitchData;
}

export default function ExportModal({ isOpen, onClose, pitchData }: ExportModalProps) {
  const [copiedMd, setCopiedMd] = useState(false);

  if (!isOpen) return null;

  const generateMarkdown = () => {
    let md = `# ${pitchData.title}\n> ${pitchData.tagline}\n\n`;
    md += `## Executive Summary\n${pitchData.problem}\n\n`;
    
    pitchData.pitchSections?.forEach((sec) => {
      md += `### ${sec.title}\n${sec.content}\n`;
      if (sec.bulletPoints) {
        sec.bulletPoints.forEach(bp => md += `- ${bp}\n`);
      }
      if (sec.keyMetric) md += `**Key Stat**: ${sec.keyMetric}\n`;
      md += `\n`;
    });

    return md;
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(generateMarkdown());
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const handleDownloadJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(pitchData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${pitchData.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_pitch.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Download className="h-5 w-5 text-indigo-400" />
            <h3 className="text-lg font-bold text-white font-sans">
              Export Pitch Deck & Content
            </h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Export Options List */}
        <div className="space-y-3">
          
          {/* Option 1: PDF / Print Presentation */}
          <div 
            onClick={handlePrintPDF}
            className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/40 cursor-pointer transition group"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Printer className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200 group-hover:text-indigo-300">
                  Print / Export to PDF
                </h4>
                <p className="text-xs text-slate-400">
                  Generate printable slide deck or save as PDF
                </p>
              </div>
            </div>
            <Printer className="h-4 w-4 text-slate-500 group-hover:text-indigo-400" />
          </div>

          {/* Option 2: Copy Markdown */}
          <div 
            onClick={handleCopyMarkdown}
            className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/40 cursor-pointer transition group"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200 group-hover:text-emerald-300">
                  Copy as Markdown Document
                </h4>
                <p className="text-xs text-slate-400">
                  Perfect for Notion, Y-Combinator forms, or emails
                </p>
              </div>
            </div>
            {copiedMd ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-slate-500 group-hover:text-emerald-400" />}
          </div>

          {/* Option 3: Download JSON */}
          <div 
            onClick={handleDownloadJSON}
            className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/40 cursor-pointer transition group"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                <FileCode className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200 group-hover:text-violet-300">
                  Download Structured JSON Data
                </h4>
                <p className="text-xs text-slate-400">
                  Backup full pitch schema & slides
                </p>
              </div>
            </div>
            <Download className="h-4 w-4 text-slate-500 group-hover:text-violet-400" />
          </div>

        </div>

      </div>
    </div>
  );
}

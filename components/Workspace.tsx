
import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Terminal, CheckCircle, Plus, X } from 'lucide-react';
import { Assignment } from '../types';

interface WorkspaceProps {
  assignment: Assignment;
  onClose: () => void;
}

interface CodeFile {
  name: string;
  content: string;
  isReadOnly: boolean; // Main.java cannot be deleted
}

const Workspace: React.FC<WorkspaceProps> = ({ assignment, onClose }) => {
  const [showToast, setShowToast] = useState(false);
  
  // Generate dynamic template based on assignment
  const generateTemplate = () => `public class Main {

  // TODO: Implement ${assignment.title} logic here
  // Task: ${assignment.description}

  public static void main(String[] args) {
    // Your code starts here...
    
    System.out.println("System Initialized...");
  }
}`;

  // Initial State: One Main.java file
  const [files, setFiles] = useState<CodeFile[]>([
    { name: 'Main.java', content: generateTemplate(), isReadOnly: true }
  ]);
  
  const [activeFileIndex, setActiveFileIndex] = useState(0);

  // Reset code when assignment changes
  useEffect(() => {
    setFiles([{ name: 'Main.java', content: generateTemplate(), isReadOnly: true }]);
    setActiveFileIndex(0);
  }, [assignment]);

  const handleSubmit = async () => {
    try {
      const JSZipModule = await import('jszip');
      const JSZip = JSZipModule.default || JSZipModule;
      const zip = new JSZip();

      files.forEach(file => {
        zip.file(file.name, file.content);
      });

      const blob = await zip.generateAsync({ type: 'blob' });
      const safeTitle = assignment.title ? assignment.title.replace(/\s+/g, '_').toLowerCase() : 'assignment';
      const fileName = `${safeTitle}_${Date.now()}.zip`;

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (err) {
      console.error('Failed to generate download:', err);
      alert('Failed to prepare download. See console for details.');
    }
  };

  const handleReset = () => {
    if (window.confirm("Are you sure? This will delete all extra files and reset Main.java.")) {
      setFiles([{ name: 'Main.java', content: generateTemplate(), isReadOnly: true }]);
      setActiveFileIndex(0);
    }
  };

  const handleAddFile = () => {
    const rawName = window.prompt("Enter class name (e.g. Robot):");
    if (!rawName) return;

    // Ensure .java extension
    const cleanName = rawName.trim();
    const fileName = cleanName.endsWith('.java') ? cleanName : `${cleanName}.java`;
    const className = fileName.replace('.java', '');

    // Check duplicates
    if (files.some(f => f.name === fileName)) {
      alert("File with this name already exists.");
      return;
    }

    const newFile: CodeFile = {
      name: fileName,
      content: `public class ${className} {\n  public ${className}() {\n    // Constructor\n  }\n}`,
      isReadOnly: false
    };

    setFiles([...files, newFile]);
    setActiveFileIndex(files.length); // Switch to new file
  };

  const handleDeleteFile = (e: React.MouseEvent, index: number) => {
    e.stopPropagation(); // Prevent tab switching
    if (files[index].isReadOnly) return;

    if (window.confirm(`Delete ${files[index].name}?`)) {
      const newFiles = files.filter((_, i) => i !== index);
      setFiles(newFiles);
      // Adjust active index if necessary
      if (activeFileIndex >= index) {
        setActiveFileIndex(Math.max(0, activeFileIndex - 1));
      }
    }
  };

  const updateActiveFileContent = (newContent: string) => {
    setFiles(prev => prev.map((file, i) => 
      i === activeFileIndex ? { ...file, content: newContent } : file
    ));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      const value = e.currentTarget.value;
      
      // Insert 2 spaces for tab
      const newValue = value.substring(0, start) + "  " + value.substring(end);
      updateActiveFileContent(newValue);
      
      // Move caret
      setTimeout(() => {
        if (e.target instanceof HTMLTextAreaElement) {
          e.target.selectionStart = e.target.selectionEnd = start + 2;
        }
      }, 0);
    }
  };

  const activeFile = files[activeFileIndex];
  const lineCount = activeFile.content.split('\n').length;

  return (
    <div className="fixed inset-0 z-[70] overflow-hidden bg-[#050505] text-[#E6DEC7] flex flex-col animate-in relative">
      
      {/* Toast Notification */}
      {showToast && (
        <div 
          className="absolute top-10 left-1/2 transform -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-3 bg-[#111] border border-[#FFD600] rounded-full shadow-[0_0_20px_rgba(255,214,0,0.3)]"
          style={{ animation: 'fadeIn 0.4s ease-out forwards' }}
        >
          <CheckCircle className="w-5 h-5 text-[#FFD600]" />
          <span className="font-bold text-white text-sm tracking-wide">Assignment Submitted Successfully</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-[#333] bg-[#0a0a0a]">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 hover:bg-[#333] rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-[#FFD600]" />
          </button>
          <h2 className="text-xl font-bold text-[#FFD600] tracking-widest uppercase flex items-center gap-2">
            <Terminal className="w-5 h-5" />
            {assignment.title}: WORKSPACE
          </h2>
        </div>
        <div className="flex gap-4 text-xs font-mono text-gray-500">
          <span className="px-2 py-1 bg-[#111] rounded border border-gray-800">CORE: {assignment.marks.core}pts</span>
          <span className="px-2 py-1 bg-[#111] rounded border border-gray-800">BONUS: {assignment.marks.bonus}pts</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Sidebar: Objectives */}
        <div className="w-full md:w-1/3 p-8 border-r border-[#333] overflow-y-auto bg-[#0a0a0a]">
          <h3 className="text-2xl font-bold text-white mb-6">Objectives</h3>
          <ul className="list-disc pl-5 space-y-4 text-gray-400 mb-10">
            {assignment.tasks.map((task, idx) => (
              <li key={idx} className="leading-relaxed">{task}</li>
            ))}
          </ul>
          
          <div className="p-6 bg-[#111] border border-[#FFD600]/30 rounded-lg mb-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <h4 className="text-[#FFD600] font-bold mb-3 flex items-center gap-2">
              <Terminal className="w-4 h-4" /> Bonus Challenge
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">{assignment.bonus}</p>
          </div>
        </div>

        {/* Editor Area */}
        <div className="w-full md:w-2/3 bg-[#080808] p-8 flex flex-col">
          
          {/* File Tabs */}
          <div className="flex items-center mb-0 w-full overflow-x-auto border-b border-[#333]">
            {files.map((file, index) => (
              <div 
                key={index}
                onClick={() => setActiveFileIndex(index)}
                className={`
                  group flex items-center gap-2 px-4 py-2 text-sm font-mono cursor-pointer transition-colors border-t border-x rounded-t-lg mr-1 select-none
                  ${activeFileIndex === index 
                    ? 'bg-[#050505] border-[#333] text-[#FFD600] border-b-0 relative top-[1px] z-10' 
                    : 'bg-[#151515] border-[#333] text-gray-500 hover:bg-[#1a1a1a] hover:text-gray-300'}
                `}
              >
                <span>{file.name}</span>
                {!file.isReadOnly && (
                  <button 
                    onClick={(e) => handleDeleteFile(e, index)}
                    className="p-0.5 rounded-full hover:bg-red-500/20 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
            
            <button 
              onClick={handleAddFile}
              className="ml-2 p-1.5 rounded hover:bg-[#222] text-gray-500 hover:text-[#FFD600] transition-colors"
              title="Add New Class"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          {/* Code Editor Container */}
          <div className="flex-1 flex font-mono text-sm leading-6 p-0 border border-[#333] border-t-0 bg-[#050505] relative overflow-hidden shadow-inner">
            {/* Line Numbers */}
            <div className="w-12 bg-[#0a0a0a] border-r border-[#333] flex flex-col items-end pr-3 pt-4 text-gray-600 select-none font-mono text-xs shrink-0 h-full overflow-hidden">
              {Array.from({length: Math.max(25, lineCount)}).map((_, i) => <div key={i} className="leading-6">{i+1}</div>)}
            </div>
            
            {/* Editable Area */}
            <textarea 
              value={activeFile.content}
              onChange={(e) => updateActiveFileContent(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              className="flex-1 bg-transparent text-gray-300 p-4 outline-none resize-none border-none font-mono leading-6 whitespace-pre h-full w-full"
              style={{ tabSize: 2 }}
            />
          </div>
          
          <div className="mt-6 flex justify-end gap-4">
            <button 
              onClick={handleReset}
              className="px-6 py-3 bg-[#222] text-white rounded hover:bg-[#333] transition-colors font-mono text-sm border border-transparent hover:border-gray-700"
            >
              Reset Workspace
            </button>
            <button 
              onClick={handleSubmit}
              className="px-6 py-3 bg-[#FFD600] text-black font-bold rounded hover:bg-white transition-colors shadow-lg shadow-[#FFD600]/20 active:scale-95 transform duration-100"
            >
              Submit Assignment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Workspace;

import React from 'react';
import { Code2, Brain } from 'lucide-react';

export function SkillsSection() {
  const currentSkills = ["React", "TypeScript", "Next.js", "Python", "Java", "Data Science", "Tailwind CSS", "UI/UX"];
  const learning = ["Three.js", "WebGL", "Advanced Machine Learning", "Go", "Cloud Architecture"];

  return (
    <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Current Skills Card */}
      <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-[0_0_40px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition-transform duration-300">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-[#7ec8e3]/20 rounded-xl text-[#7ec8e3] border border-[#7ec8e3]/30 shadow-lg shadow-[#7ec8e3]/10">
            <Code2 className="w-8 h-8" />
          </div>
          <h3 className="text-3xl font-bold text-white tracking-tight">Current Skills</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {currentSkills.map(skill => (
            <span key={skill} className="px-4 py-2 font-medium rounded-full bg-white/5 border border-white/10 text-white/90 hover:bg-[#7ec8e3]/20 hover:text-[#7ec8e3] hover:border-[#7ec8e3]/30 transition-all cursor-default">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Learning Card */}
      <div className="bg-gradient-to-bl from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-[0_0_40px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition-transform duration-300">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-[#f0abfc]/20 rounded-xl text-[#f0abfc] border border-[#f0abfc]/30 shadow-lg shadow-[#f0abfc]/10">
            <Brain className="w-8 h-8" />
          </div>
          <h3 className="text-3xl font-bold text-white tracking-tight">Currently Learning</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {learning.map(skill => (
            <span key={skill} className="px-4 py-2 font-medium rounded-full bg-white/5 border border-white/10 text-white/90 hover:bg-[#f0abfc]/20 hover:text-[#f0abfc] hover:border-[#f0abfc]/30 transition-all cursor-default">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

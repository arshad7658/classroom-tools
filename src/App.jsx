import React from 'react';

const tools = [
  {
    title: "Basic Mathematics for Physics",
    description: "Foundational mathematical tools, vectors, and calculus primers required for advanced mechanics.",
    url: "https://physics-basics.vercel.app",
    category: "Math & Foundations",
  },
  // Add future topics here as you build them
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#09111e] text-slate-200 font-sans selection:bg-cyan-900 selection:text-white p-6 md:p-16">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <header className="mb-16 border-b border-slate-800 pb-8">
          <h1 className="text-3xl md:text-4xl font-light tracking-tight text-white mb-3">
            Computational Physics Index
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed">
            A curated directory of interactive simulations, pedagogical modules, and mathematical toolsets designed for rigorous physical analysis.
          </p>
        </header>

        {/* Grid of Tools */}
        <main className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map((tool, index) => (
            <a
              key={index}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-[#0f1a2e] border border-slate-800/80 rounded-xl p-6 transition-all duration-300 hover:border-slate-600 hover:bg-[#121f37]"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs tracking-wider uppercase text-cyan-400 font-medium">
                  {tool.category}
                </span>
                <span className="text-slate-600 group-hover:text-cyan-400 transition-colors">
                  ↗
                </span>
              </div>
              <h2 className="text-xl font-medium text-white mb-2 group-hover:text-cyan-200 transition-colors">
                {tool.title}
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                {tool.description}
              </p>
            </a>
          ))}
        </main>

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t border-slate-900 text-xs text-slate-600 flex justify-between items-center">
          <span>Built for rigorous instruction.</span>
          <span>{new Date().getFullYear()}</span>
        </footer>

      </div>
    </div>
  );
}
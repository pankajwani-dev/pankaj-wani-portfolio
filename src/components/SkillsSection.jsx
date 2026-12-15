import React from 'react';
import { Cpu, Smartphone, CreditCard, Users } from 'lucide-react';

const icons = [Cpu, Smartphone, CreditCard, Users];

export default function SkillsSection({ skills }) {
  return (
    <section id="skills" className="py-20 border-b border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
            Technical Stack & AI-Driven Engineering
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((group, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={group.category}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg">{group.category}</h3>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {group.badge}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

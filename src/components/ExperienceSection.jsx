import React from 'react';
import { Building2, MapPin } from 'lucide-react';

export default function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="py-20 border-b border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Career Journey
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
            Work Experience & Leadership
          </h2>
        </div>

        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 sm:ml-4 space-y-10">
          {experience.map((item) => (
            <div key={item.company + item.period} className="relative pl-7 sm:pl-9">
              <span
                className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 ${
                  item.current
                    ? 'bg-indigo-600 border-indigo-300 dark:border-indigo-900 ring-4 ring-indigo-500/20'
                    : 'bg-slate-300 dark:bg-slate-700 border-white dark:border-slate-950'
                }`}
              />

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5" /> {item.location}
                  </span>
                </div>

                <h3 className="text-xl font-bold mt-3">{item.role}</h3>
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300 mt-1">
                  <Building2 className="w-4 h-4 text-slate-400" />
                  {item.company}
                </div>

                <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
                  {item.highlights.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

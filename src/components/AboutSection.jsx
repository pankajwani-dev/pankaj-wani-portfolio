import React from 'react';
import {
  ArrowUpRight,
  Compass,
  ShieldCheck,
  Lightbulb,
  Sparkles,
  GraduationCap,
  CheckCircle2,
} from 'lucide-react';

const pillarIcons = [ShieldCheck, Lightbulb, Sparkles];

export default function AboutSection({ about, onOpenHire }) {
  return (
    <section
      id="about"
      className="py-20 border-b border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header — matches Work, Experience & Skills */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
              {about.primaryLine}{' '}
              <span className="text-slate-400 dark:text-slate-500">
                {about.secondaryLine}
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenHire}
            className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-sm transition-all"
          >
            <span>{about.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Main Bento Grid — matches Skills & Contact card surfaces */}
        <div className="grid lg:grid-cols-12 gap-6 mb-6">
          {/* Left Narrative Card */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Compass className="w-3.5 h-3.5" />
                {about.approachLabel}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                {about.heading}
              </h3>

              <div className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {about.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {about.approachPrefix}{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  {about.approachHighlight}
                </strong>
              </p>
            </div>
          </div>

          {/* Right Profile Highlights Card */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Engineering Snapshot</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Background & Focus Areas
                  </p>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300 pt-2">
                {about.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Education
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                  {about.education}
                </div>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                14+ Yrs Exp
              </span>
            </div>
          </div>
        </div>

        {/* Bottom 3 Pillar Cards — matches WorkSection 3-column card grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {about.pillars.map((item, idx) => {
            const Icon = pillarIcons[idx % pillarIcons.length];
            return (
              <div
                key={item.num}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 space-y-3 hover:border-indigo-500/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {item.num}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

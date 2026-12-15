import React, { useState } from 'react';
import { Mail, Phone, Copy, Check, Send, Briefcase, Linkedin, ExternalLink } from 'lucide-react';

export default function ContactSection({ profile }) {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    engagement: 'Freelance App Build (MVP / Full Product)',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setSending(true);
    setError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '02a08cf8-9219-48da-b728-2e2b94ccfce7',
          subject: `New Freelance Inquiry (${form.engagement}) from ${form.name}`,
          from_name: form.name,
          email: form.email,
          engagement_type: form.engagement,
          message: form.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        setError('Could not send message right now. Please try again or email directly.');
      }
    } catch {
      setError('Network error. Please try again or email directly.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-indigo-600/10 via-white to-emerald-500/10 dark:from-indigo-950/60 dark:via-slate-900 dark:to-emerald-950/30 p-8 sm:p-10 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Briefcase className="w-4 h-4" /> Open for Freelance & Consulting
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Need a Senior Mobile Architect for your next app?
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Available for end-to-end React Native & Android MVP builds, AI-accelerated feature delivery, legacy app modernization, and technical leadership consulting.
              </p>
            </div>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-sm shrink-0 hover:opacity-90 transition-opacity"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Email Copied!' : profile.email}
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xl font-bold">Direct Contact</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Reach out directly via email, phone, or send your project brief using the form.
            </p>

            <div className="space-y-3 pt-2 text-sm">
              <div className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
                <Mail className="w-4 h-4 text-indigo-500" />
                <span>{profile.email}</span>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
                <Phone className="w-4 h-4 text-indigo-500" />
                <span>{profile.phone}</span>
              </div>
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-[#0A66C2]/50 transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                    <span className="font-medium group-hover:text-[#0A66C2] dark:group-hover:text-sky-400 transition-colors">
                      LinkedIn Public Profile
                    </span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0A66C2]" />
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-3">
            {submitted ? (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center space-y-3">
                <Check className="w-10 h-10 text-emerald-500 mx-auto" />
                <h4 className="text-xl font-bold">Inquiry Sent</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Thank you, {form.name}. Your freelance inquiry has been delivered—Pankaj will respond within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ ...form, message: '' });
                  }}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Your Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Alex Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">Engagement Type</label>
                  <select
                    value={form.engagement}
                    onChange={(e) => setForm({ ...form, engagement: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:border-indigo-500"
                  >
                    <option>AI-Accelerated App Build (Rapid MVP / Full Product)</option>
                    <option>AI Feature & LLM Integration into Existing App</option>
                    <option>React Native / Android Feature Sprint</option>
                    {/* <option>Technical Consulting / Architecture Audit</option> */}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">Project Details</label>
                  <textarea
                    rows="4"
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your app idea, target platforms (iOS/Android), and timeline..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-rose-500">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold text-sm transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {sending ? 'Sending Inquiry...' : 'Send Freelance Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

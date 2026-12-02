import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Download, Copy, Check, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface ContactSectionProps {
  onCopyNotice: (text: string) => void;
  onDownloadResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onCopyNotice,
  onDownloadResume
}) => {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    onCopyNotice(`Copied ${label} to clipboard!`);
    setTimeout(() => setCopiedItem(null), 2500);
  };

  return (
    <section id="contact" className="relative scroll-mt-28 mb-16 sm:mb-20">
      <div className="crystal-panel relative rounded-[28px] sm:rounded-[32px] p-5 sm:p-10 lg:p-12 overflow-hidden">
        
        {/* Top inner glossy highlight */}
        <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-slate-300/80 dark:via-white/30 to-transparent pointer-events-none" />

        <div className="max-w-4xl mx-auto min-w-0">
          {/* Section Header */}
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 dark:bg-white/[0.04] border border-blue-500/20 dark:border-white/[0.1] text-xs font-medium text-blue-700 dark:text-blue-200/90 mb-3">
              <span>Get In Touch</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-[#F5F6F7] tracking-tight mb-2 sm:mb-3 break-words">
              Let's Connect & Collaborate
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-[#AEB4BD] px-2 break-words">
              Feel free to reach out for software engineering opportunities, collaborative projects, or professional networking.
            </p>
          </div>

          {/* Contact Methods Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-6 sm:mb-8">
            {/* Email Card */}
            <div className="crystal-card-inner rounded-2xl p-4 sm:p-5 flex flex-col justify-between group transition-all min-w-0">
              <div className="min-w-0">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-white/90 mb-3 group-hover:border-slate-300 dark:group-hover:border-white/20">
                  <Mail className="w-5 h-5 stroke-[1.8]" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD] mb-1">
                  Email
                </p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white hover:underline break-all block"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <div className="pt-4 mt-auto flex items-center gap-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="crystal-btn text-xs px-3 py-1.5 rounded-full inline-flex items-center gap-1.5"
                >
                  <Send className="w-3 h-3" />
                  <span>Send Mail</span>
                </a>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'Email')}
                  className="p-1.5 text-slate-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                  title="Copy Email"
                  aria-label="Copy Email"
                >
                  {copiedItem === 'Email' ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="crystal-card-inner rounded-2xl p-4 sm:p-5 flex flex-col justify-between group transition-all min-w-0">
              <div className="min-w-0">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-white/90 mb-3 group-hover:border-slate-300 dark:group-hover:border-white/20">
                  <Phone className="w-5 h-5 stroke-[1.8]" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD] mb-1">
                  Phone
                </p>
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white hover:underline block break-words"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>
              <div className="pt-4 mt-auto flex items-center gap-2">
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                  className="crystal-btn text-xs px-3 py-1.5 rounded-full inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3 h-3" />
                  <span>Call Directly</span>
                </a>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'Phone')}
                  className="p-1.5 text-slate-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                  title="Copy Phone"
                  aria-label="Copy Phone"
                >
                  {copiedItem === 'Phone' ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className="crystal-card-inner rounded-2xl p-4 sm:p-5 flex flex-col justify-between group transition-all min-w-0">
              <div className="min-w-0">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-white/90 mb-3 group-hover:border-slate-300 dark:group-hover:border-white/20">
                  <MapPin className="w-5 h-5 stroke-[1.8]" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD] mb-1">
                  Location
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white break-words">
                  {PERSONAL_INFO.location}
                </p>
              </div>
              <div className="pt-4 mt-auto">
                <span className="text-xs text-slate-500 dark:text-[#AEB4BD]/80">
                  Tamil Nadu, India
                </span>
              </div>
            </div>
          </div>

          {/* Social Profiles & Resume CTA Bar (Mobile Stacked / Desktop Inline) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-slate-50/90 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
              <span className="text-xs text-slate-600 dark:text-[#AEB4BD] font-medium mr-1 sm:mr-2">
                Official Profiles:
              </span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="crystal-btn flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="crystal-btn flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                <span>LinkedIn</span>
              </a>
            </div>

            <button
              onClick={onDownloadResume}
              className="crystal-btn-primary flex items-center justify-center gap-2 px-5 py-2.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold w-full sm:w-auto cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume (PDF)</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Mail, Phone, MapPin, Check, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface ContactQuickPanelProps {
  onCopyNotice?: (text: string) => void;
}

export const ContactQuickPanel: React.FC<ContactQuickPanelProps> = ({ onCopyNotice }) => {
  const [copiedItem, setCopiedItem] = React.useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    if (onCopyNotice) {
      onCopyNotice(`Copied ${label} to clipboard!`);
    }
    setTimeout(() => setCopiedItem(null), 2000);
  };

  return (
    <div className="w-full max-w-md lg:max-w-[350px] xl:max-w-[380px] mx-auto py-2 min-w-0">
      <div className="crystal-panel relative rounded-[26px] p-5 sm:p-6 group transition-all duration-300 min-w-0">
        
        {/* Subtle top inner reflection */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-slate-300/80 dark:via-white/30 to-transparent pointer-events-none" />

        <div className="space-y-4 sm:space-y-4.5">
          {/* Email Item */}
          <div className="flex items-start gap-2.5 sm:gap-3.5 group/item min-w-0">
            <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.12] flex items-center justify-center text-slate-700 dark:text-white/85 group-hover/item:border-slate-300 dark:group-hover/item:border-white/30 group-hover/item:text-slate-900 dark:group-hover/item:text-white transition-colors shrink-0 mt-0.5 shadow-sm">
              <Mail className="w-4 h-4 stroke-[1.8]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD]/85 mb-0.5">
                Email
              </p>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-[11px] sm:text-[12.5px] xl:text-[13px] font-normal text-slate-900 dark:text-[#F5F6F7] hover:text-blue-700 dark:hover:text-white transition-colors block leading-snug hover:underline break-all"
                title={PERSONAL_INFO.email}
              >
                {PERSONAL_INFO.email}
              </a>
            </div>
            <button
              onClick={() => handleCopy(PERSONAL_INFO.email, 'Email')}
              title="Copy Email"
              aria-label="Copy Email"
              className="opacity-70 sm:opacity-0 group-hover/item:opacity-100 p-1 text-slate-400 dark:text-white/50 hover:text-slate-800 dark:hover:text-white transition-opacity shrink-0 cursor-pointer"
            >
              {copiedItem === 'Email' ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="h-[1px] bg-slate-200/80 dark:bg-white/[0.07]" />

          {/* Phone Item */}
          <div className="flex items-start gap-3.5 group/item min-w-0">
            <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.12] flex items-center justify-center text-slate-700 dark:text-white/85 group-hover/item:border-slate-300 dark:group-hover/item:border-white/30 group-hover/item:text-slate-900 dark:group-hover/item:text-white transition-colors shrink-0 mt-0.5 shadow-sm">
              <Phone className="w-4 h-4 stroke-[1.8]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD]/85 mb-0.5">
                Phone
              </p>
              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                className="text-xs sm:text-[13px] font-normal text-slate-900 dark:text-[#F5F6F7] hover:text-blue-700 dark:hover:text-white transition-colors block leading-tight hover:underline break-words"
              >
                {PERSONAL_INFO.phone}
              </a>
            </div>
            <button
              onClick={() => handleCopy(PERSONAL_INFO.phone, 'Phone')}
              title="Copy Phone"
              aria-label="Copy Phone"
              className="opacity-70 sm:opacity-0 group-hover/item:opacity-100 p-1.5 text-slate-400 dark:text-white/50 hover:text-slate-800 dark:hover:text-white transition-opacity shrink-0 cursor-pointer"
            >
              {copiedItem === 'Phone' ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="h-[1px] bg-slate-200/80 dark:bg-white/[0.07]" />

          {/* Location Item */}
          <div className="flex items-start gap-3.5 group/item min-w-0">
            <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.12] flex items-center justify-center text-slate-700 dark:text-white/85 group-hover/item:border-slate-300 dark:group-hover/item:border-white/30 group-hover/item:text-slate-900 dark:group-hover/item:text-white transition-colors shrink-0 mt-0.5 shadow-sm">
              <MapPin className="w-4 h-4 stroke-[1.8]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD]/85 mb-0.5">
                Location
              </p>
              <p className="text-xs sm:text-[13px] font-normal text-slate-900 dark:text-[#F5F6F7] leading-tight break-words">
                {PERSONAL_INFO.locationShort}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

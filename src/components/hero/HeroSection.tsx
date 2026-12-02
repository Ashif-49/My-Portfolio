import React from 'react';
import { ProfileCard } from './ProfileCard';
import { IntroCard } from './IntroCard';
import { ContactQuickPanel } from './ContactQuickPanel';

interface HeroSectionProps {
  onContactClick: () => void;
  onDownloadResume: () => void;
  onCopyNotice?: (text: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onContactClick,
  onDownloadResume,
  onCopyNotice
}) => {
  return (
    <section 
      id="home" 
      className="relative pt-24 sm:pt-32 lg:pt-40 pb-10 sm:pb-20 px-4 sm:px-6 max-w-[1340px] mx-auto w-full z-10"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-7 sm:gap-10 lg:gap-6 xl:gap-8 w-full min-w-0">
        {/* 1. Profile Photograph Frame (Centered on Mobile / Left Column on Desktop) */}
        <div className="w-full max-w-full min-w-0 lg:w-[320px] xl:w-[360px] shrink-0 flex justify-center lg:justify-start">
          <ProfileCard />
        </div>

        {/* 2. Main Introduction & Action Buttons (Centered on Mobile / Centre Column on Desktop) */}
        <div className="flex-1 w-full max-w-full min-w-0 flex justify-center lg:justify-start">
          <IntroCard 
            onContactClick={onContactClick}
            onDownloadResume={onDownloadResume}
          />
        </div>

        {/* 3. Floating Contact Glass Panel (Centered on Mobile / Right Column on Desktop) */}
        <div className="w-full max-w-full min-w-0 lg:w-[350px] xl:w-[380px] shrink-0 flex justify-center lg:justify-end">
          <ContactQuickPanel onCopyNotice={onCopyNotice} />
        </div>
      </div>
    </section>
  );
};

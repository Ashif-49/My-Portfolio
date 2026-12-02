import React from 'react';
import { ExperienceOverview } from './ExperienceOverview';
import { CertificationsOverview } from './CertificationsOverview';
import { EducationOverview } from './EducationOverview';

interface SecondRowProps {
  onNavigateSection: (sectionId: string) => void;
}

export const SecondRow: React.FC<SecondRowProps> = ({ onNavigateSection }) => {
  return (
    <section className="relative px-4 sm:px-6 max-w-[1340px] mx-auto mb-16 sm:mb-24 z-10 w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch w-full min-w-0">
        {/* Panel 1: Experience */}
        <div className="w-full min-w-0">
          <ExperienceOverview onViewDetails={() => onNavigateSection('experience')} />
        </div>

        {/* Panel 2: Certifications */}
        <div className="w-full min-w-0">
          <CertificationsOverview onViewAll={() => onNavigateSection('certifications')} />
        </div>

        {/* Panel 3: Education */}
        <div className="w-full min-w-0">
          <EducationOverview onViewAll={() => onNavigateSection('education')} />
        </div>
      </div>
    </section>
  );
};

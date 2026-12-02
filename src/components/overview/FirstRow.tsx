import React from 'react';
import { AboutOverview } from './AboutOverview';
import { SkillsOverview } from './SkillsOverview';
import { ProjectsOverview } from './ProjectsOverview';
import { Project } from '../../types/portfolio';

interface FirstRowProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectProject: (project: Project) => void;
}

export const FirstRow: React.FC<FirstRowProps> = ({
  onNavigateSection,
  onSelectProject
}) => {
  return (
    <section className="relative px-4 sm:px-6 max-w-[1340px] mx-auto mb-8 sm:mb-10 z-10 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch w-full min-w-0">
        {/* Panel 1: About Me (4 cols on desktop) */}
        <div className="w-full min-w-0 lg:col-span-4">
          <AboutOverview onKnowMore={() => onNavigateSection('about')} />
        </div>

        {/* Panel 2: Technical Skills (3.2 cols on desktop) */}
        <div className="w-full min-w-0 lg:col-span-3">
          <SkillsOverview onExploreSkills={() => onNavigateSection('skills')} />
        </div>

        {/* Panel 3: Featured Projects (4.8 cols on desktop) */}
        <div className="w-full min-w-0 lg:col-span-5">
          <ProjectsOverview 
            onViewAll={() => onNavigateSection('projects')}
            onSelectProject={onSelectProject}
          />
        </div>
      </div>
    </section>
  );
};

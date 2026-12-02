import React from 'react';
import { 
  User, 
  Rocket, 
  Briefcase, 
  Award, 
  GraduationCap, 
  ExternalLink, 
  Github, 
  CheckCircle2,
  Calendar,
  Sparkles,
  Cpu,
  ShieldCheck
} from 'lucide-react';
import { 
  PERSONAL_INFO, 
  ABOUT_HIGHLIGHTS, 
  SKILLS_DATA, 
  PROJECTS_DATA, 
  EXPERIENCE_DATA, 
  CERTIFICATIONS_DATA, 
  EDUCATION_DATA 
} from '../../data/portfolioData';
import { Project } from '../../types/portfolio';
import { TechBadge } from '../common/TechBadge';
import { ContactSection } from './ContactSection';

interface DetailedSectionsProps {
  onSelectProject: (project: Project) => void;
  onCopyNotice: (text: string) => void;
  onDownloadResume: () => void;
}

export const DetailedSections: React.FC<DetailedSectionsProps> = ({
  onSelectProject,
  onCopyNotice,
  onDownloadResume
}) => {
  return (
    <div className="relative px-4 sm:px-6 max-w-[1340px] mx-auto w-full z-10 space-y-16 sm:space-y-24">
      {/* 1. DETAILED ABOUT SECTION */}
      <section id="about" className="scroll-mt-24 sm:scroll-mt-28">
        <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-800 dark:text-white shrink-0">
            <User className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              About Me
            </h2>
            <p className="text-[11px] sm:text-xs lg:text-sm text-slate-600 dark:text-[#AEB4BD]">
              Academic trajectory, technical enthusiasm, and personal strengths
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Main Narrative Card */}
          <div className="lg:col-span-7 crystal-panel rounded-[24px] sm:rounded-[28px] p-5 sm:p-8 flex flex-col justify-between min-w-0">
            <div className="space-y-3.5 sm:space-y-4 text-xs sm:text-sm lg:text-[15px] leading-relaxed text-slate-700 dark:text-[#D1D5DB] break-words">
              <p>
                I am a dedicated Computer Science and Engineering student at{' '}
                <span className="text-slate-950 dark:text-white font-semibold">{PERSONAL_INFO.college}</span>. My journey in technology is driven by a genuine passion for understanding how systems operate and crafting reliable, high-performance software.
              </p>
              <p>
                With a rigorous focus on object-oriented programming, data structures, and algorithms in Java, I consistently strive to bridge foundational theoretical concepts with real-world applications. From designing responsive full-stack applications to exploring enterprise cloud technologies, I approach every challenge with curiosity and persistence.
              </p>
              <p>
                I am actively seeking software engineering internships and career opportunities where I can apply my development skills, contribute to meaningful projects, and continuously grow alongside experienced engineering teams.
              </p>
            </div>

            <div className="pt-5 sm:pt-6 mt-5 sm:mt-6 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-xs text-slate-500 dark:text-[#AEB4BD] font-medium w-full sm:w-auto">Core Attributes:</span>
              <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-[11px] sm:text-xs text-slate-800 dark:text-white/90">Quick Learner</span>
              <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-[11px] sm:text-xs text-slate-800 dark:text-white/90">Time Management</span>
              <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-[11px] sm:text-xs text-slate-800 dark:text-white/90">Teamwork & Communication</span>
            </div>
          </div>

          {/* Strength Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-3 sm:gap-4 min-w-0">
            {ABOUT_HIGHLIGHTS.map((item, index) => (
              <div 
                key={index} 
                className="crystal-panel rounded-2xl p-4 sm:p-5 transition-all min-w-0"
              >
                <div className="flex items-center gap-3 mb-1.5 sm:mb-2">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-500/10 dark:bg-white/[0.06] border border-blue-500/20 dark:border-white/10 flex items-center justify-center text-blue-600 dark:text-blue-200 shrink-0">
                    <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tracking-wide break-words">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-[#AEB4BD] break-words">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DETAILED SKILLS SECTION */}
      <section id="skills" className="scroll-mt-24 sm:scroll-mt-28">
        <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-800 dark:text-white shrink-0">
            <Cpu className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Technical Skills
            </h2>
            <p className="text-[11px] sm:text-xs lg:text-sm text-slate-600 dark:text-[#AEB4BD]">
              Comprehensive overview of programming languages, databases, and frameworks
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Programming Languages */}
          <div className="crystal-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-w-0">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD] mb-3 sm:mb-4">
                Programming Languages
              </p>
              <div className="flex flex-wrap gap-2">
                {SKILLS_DATA.programming.map((skill) => (
                  <TechBadge key={skill} name={skill} size="md" variant="glass" />
                ))}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-[#AEB4BD]/60 mt-5 pt-3.5 border-t border-slate-200/80 dark:border-white/[0.06]">
              Object-oriented programming, data structures, algorithms
            </p>
          </div>

          {/* Database Systems */}
          <div className="crystal-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-w-0">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD] mb-3 sm:mb-4">
                Database & Storage
              </p>
              <div className="flex flex-wrap gap-2">
                {SKILLS_DATA.database.map((skill) => (
                  <TechBadge key={skill} name={skill} size="md" variant="glass" />
                ))}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-[#AEB4BD]/60 mt-5 pt-3.5 border-t border-slate-200/80 dark:border-white/[0.06]">
              Relational schemas, queries, CRUD operations
            </p>
          </div>

          {/* Web Technologies */}
          <div className="crystal-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-w-0">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD] mb-3 sm:mb-4">
                Web & Frameworks
              </p>
              <div className="flex flex-wrap gap-2">
                {SKILLS_DATA.technologies.map((skill) => (
                  <TechBadge key={skill} name={skill} size="md" variant="glass" />
                ))}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-[#AEB4BD]/60 mt-5 pt-3.5 border-t border-slate-200/80 dark:border-white/[0.06]">
              Modern component UI, RESTful backends, responsive design
            </p>
          </div>

          {/* Core Fundamentals */}
          <div className="crystal-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-w-0">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD] mb-3 sm:mb-4">
                Core Engineering Concepts
              </p>
              <div className="flex flex-wrap gap-2">
                {SKILLS_DATA.coreConcepts.map((skill) => (
                  <TechBadge key={skill} name={skill} size="md" variant="glass" />
                ))}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-[#AEB4BD]/60 mt-5 pt-3.5 border-t border-slate-200/80 dark:border-white/[0.06]">
              OOP principles, Cloud fundamentals, Networking
            </p>
          </div>
        </div>
      </section>

      {/* 3. DETAILED PROJECTS SECTION */}
      <section id="projects" className="scroll-mt-24 sm:scroll-mt-28">
        <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-800 dark:text-white shrink-0">
            <Rocket className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Projects
            </h2>
            <p className="text-[11px] sm:text-xs lg:text-sm text-slate-600 dark:text-[#AEB4BD]">
              Real-world full stack applications and academic engineering builds
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PROJECTS_DATA.map((project) => (
            <div
              key={project.id}
              className="crystal-panel rounded-[24px] sm:rounded-[26px] p-5 sm:p-6 flex flex-col justify-between group transition-all min-w-0"
            >
              <div className="min-w-0">
                {/* Thumbnail */}
                <div 
                  onClick={() => onSelectProject(project)}
                  className="w-full h-40 sm:h-44 rounded-xl overflow-hidden bg-slate-900 dark:bg-black/50 border border-slate-200 dark:border-white/10 mb-4 cursor-pointer relative"
                >
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F15]/75 dark:from-[#0B0F15]/90 via-transparent to-transparent pointer-events-none" />
                  
                  <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-black/60 backdrop-blur-md border border-slate-200 dark:border-white/15 text-[10px] font-semibold text-slate-900 dark:text-white">
                    {project.status || "Completed"}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-1 group-hover:text-blue-700 dark:group-hover:text-blue-200 transition-colors break-words">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-[#AEB4BD] font-medium mb-2.5 break-words">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-[#9CA3AF] leading-relaxed mb-4 line-clamp-3 break-words">
                  {project.description}
                </p>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-[10px] font-medium text-slate-700 dark:text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.04] text-[10px] text-slate-600 dark:text-[#AEB4BD]">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between gap-2">
                <button
                  onClick={() => onSelectProject(project)}
                  className="text-xs font-semibold text-slate-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-200 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Explore Architecture</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/70 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-white/10 transition-colors shrink-0"
                    title="View GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DETAILED EXPERIENCE SECTION */}
      <section id="experience" className="scroll-mt-24 sm:scroll-mt-28">
        <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-800 dark:text-white shrink-0">
            <Briefcase className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Internship Experience
            </h2>
            <p className="text-[11px] sm:text-xs lg:text-sm text-slate-600 dark:text-[#AEB4BD]">
              Practical industry training and algorithm engineering
            </p>
          </div>
        </div>

        <div className="crystal-panel rounded-[24px] sm:rounded-[28px] p-5 sm:p-9 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 sm:mb-6 pb-5 sm:pb-6 border-b border-slate-200/80 dark:border-white/[0.08]">
            <div className="min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-300">
                Internship
              </span>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mt-0.5 break-words">
                {EXPERIENCE_DATA[0].company}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#AEB4BD] font-medium">
                {EXPERIENCE_DATA[0].role}
              </p>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-[#AEB4BD] w-fit shrink-0">
              <Calendar className="w-3.5 h-3.5" />
              <span>{EXPERIENCE_DATA[0].period}</span>
            </div>
          </div>

          <div className="space-y-3.5 sm:space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD]">
              Core Responsibilities & Technical Learnings:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
              {EXPERIENCE_DATA[0].highlights.map((item, idx) => (
                <div 
                  key={idx}
                  className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-50/90 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.06] min-w-0"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-[#D1D5DB] leading-relaxed break-words">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. DETAILED CERTIFICATIONS SECTION */}
      <section id="certifications" className="scroll-mt-24 sm:scroll-mt-28">
        <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-800 dark:text-white shrink-0">
            <Award className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Certifications
            </h2>
            <p className="text-[11px] sm:text-xs lg:text-sm text-slate-600 dark:text-[#AEB4BD]">
              Verified professional credentials and official cloud architecture training
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {CERTIFICATIONS_DATA.map((cert) => {
            const isCredly = cert.platform.includes('Credly');
            const isSAP = cert.id.includes('sap');
            const isEducate = cert.id.includes('101');

            return (
              <div
                key={cert.id}
                className="crystal-panel rounded-[24px] sm:rounded-[26px] p-5 sm:p-7 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden min-w-0"
              >
                {/* Top specular glare highlight */}
                <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-slate-300/80 dark:via-white/30 to-transparent pointer-events-none" />

                <div className="min-w-0">
                  {/* Top Bar: Platform & Credential Badge */}
                  <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${
                        isSAP 
                          ? 'bg-[#0070F2]/10 border-[#0070F2]/25 text-[#0070F2] dark:text-[#70B4FF]' 
                          : isEducate 
                            ? 'bg-amber-500/10 border-amber-500/25 text-amber-600 dark:text-[#FFB84D]' 
                            : 'bg-sky-500/10 border-sky-500/25 text-sky-600 dark:text-[#38BDF8]'
                      }`}>
                        {isSAP ? (
                          <ShieldCheck className="w-4 h-4 stroke-[2]" />
                        ) : isEducate ? (
                          <Award className="w-4 h-4 stroke-[2]" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 stroke-[2]" />
                        )}
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-[#AEB4BD] break-words">
                        {cert.platform}
                      </span>
                    </div>

                    <span className={`inline-flex items-center gap-1 text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full border shrink-0 ${
                      isCredly 
                        ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-700 dark:border-emerald-500/20 dark:text-emerald-400' 
                        : 'bg-sky-500/10 border-sky-500/25 text-sky-700 dark:border-sky-500/20 dark:text-sky-300'
                    }`}>
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{cert.badgeLabel}</span>
                    </span>
                  </div>

                  {/* Certification Title */}
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-snug my-2 group-hover:text-blue-700 dark:group-hover:text-blue-200 transition-colors break-words">
                    {cert.title}
                  </h3>

                  {/* Category / Issuer Information */}
                  <p className="text-xs text-slate-600 dark:text-[#9CA3AF] leading-relaxed mt-1 break-words">
                    Issued by <span className="text-slate-900 dark:text-[#F5F6F7] font-medium">{cert.issuer}</span> • {cert.category}
                  </p>
                </div>

                {/* Bottom Action Button: Clickable Credential / Training Link */}
                <div className="pt-5 mt-6 border-t border-slate-200/80 dark:border-white/[0.08]">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="crystal-btn flex items-center justify-center gap-2 w-full py-2.5 sm:py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold group/btn transition-all shadow-sm cursor-pointer"
                  >
                    <span>{cert.buttonLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. DETAILED EDUCATION SECTION */}
      <section id="education" className="scroll-mt-24 sm:scroll-mt-28">
        <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-800 dark:text-white shrink-0">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Education History
            </h2>
            <p className="text-[11px] sm:text-xs lg:text-sm text-slate-600 dark:text-[#AEB4BD]">
              Academic foundation and computer science engineering studies
            </p>
          </div>
        </div>

        <div className="space-y-3.5 sm:space-y-4">
          {EDUCATION_DATA.map((edu, index) => (
            <div
              key={index}
              className="crystal-panel rounded-2xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 transition-all min-w-0"
            >
              <div className="space-y-1 min-w-0">
                <h3 className="text-sm sm:text-base lg:text-lg font-bold text-slate-900 dark:text-white tracking-tight break-words">
                  {edu.degree}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-[#AEB4BD] font-medium break-words">
                  {edu.institution}
                </p>
                {edu.details && (
                  <p className="text-xs text-slate-500 dark:text-[#9CA3AF] max-w-2xl pt-1 break-words">
                    {edu.details}
                  </p>
                )}
              </div>

              <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-200/80 dark:border-white/[0.06]">
                <span className="px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 dark:border-emerald-500/20 text-xs sm:text-[13px] font-bold text-emerald-700 dark:text-emerald-400">
                  {edu.score}
                </span>
                <span className="text-xs text-slate-600 dark:text-[#AEB4BD] font-medium">
                  {edu.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. DETAILED CONTACT SECTION */}
      <ContactSection 
        onCopyNotice={onCopyNotice}
        onDownloadResume={onDownloadResume}
      />
    </div>
  );
};

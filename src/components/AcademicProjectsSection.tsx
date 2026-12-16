import React, { useState } from 'react';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { ACADEMIC_PROJECTS, AcademicProject } from '../data/academicAndPersonalData';
import { AcademicCaseStudyModal } from './AcademicCaseStudyModal';

function AcademicProjectVisualThumb({ project }: { project: AcademicProject }) {
  const { palette } = project;

  return (
    <div
      className="relative flex min-h-[190px] flex-col justify-between rounded-xl border p-5 transition-transform duration-200 group-hover:-translate-y-0.5"
      style={{
        backgroundColor: palette.bg,
        borderColor: palette.border,
        color: palette.text,
      }}
    >
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-medium" style={{ color: palette.accent }}>
          {project.academicLabel}
        </span>
        <span className="tabular-nums" style={{ color: palette.muted }}>
          {project.number}
        </span>
      </div>

      <div className="my-4">
        <p className="font-serif text-xl font-semibold leading-snug">{project.title}</p>
        <p className="mt-1.5 text-xs leading-relaxed" style={{ color: palette.muted }}>
          {project.subtitle}
        </p>
      </div>

      {/* Mini domain-specific visual preview inside thumbnail */}
      {project.mediaTable && (
        <div className="space-y-1.5 border-t pt-3" style={{ borderColor: palette.border }}>
          {project.mediaTable.slice(0, 3).map((row) => (
            <div key={row.channel} className="flex items-center gap-2 text-[11px]">
              <span className="w-28 truncate" style={{ color: palette.muted }}>
                {row.channel}
              </span>
              <div
                className="h-1.5 flex-1 rounded-full overflow-hidden"
                style={{ backgroundColor: palette.border }}
              >
                <div
                  className="h-full rounded-full"
                  style={{ width: `${row.sharePercent}%`, backgroundColor: palette.accent }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {project.ga4Funnel && (
        <div
          className="grid grid-cols-2 gap-2 border-t pt-3 text-[10px] font-mono"
          style={{ borderColor: palette.border }}
        >
          {project.ga4Funnel.slice(0, 2).map((step) => (
            <div
              key={step.step}
              className="rounded border px-2 py-1.5 truncate"
              style={{ backgroundColor: palette.surface, borderColor: palette.border }}
            >
              {step.event}
            </div>
          ))}
        </div>
      )}

      {!project.mediaTable && !project.ga4Funnel && (
        <div
          className="flex items-center justify-between border-t pt-3 text-[11px]"
          style={{ borderColor: palette.border, color: palette.muted }}
        >
          <span>{project.deliverableSlides.length} Slide Deliverables</span>
          <span style={{ color: palette.accent }}>Brand Strategy Deck</span>
        </div>
      )}
    </div>
  );
}

export function AcademicProjectsSection() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const activeIndex = ACADEMIC_PROJECTS.findIndex((p) => p.id === activeProjectId);
  const activeProject = activeIndex >= 0 ? ACADEMIC_PROJECTS[activeIndex] : null;

  return (
    <section id="academic" className="py-16 lg:py-24 bg-[#F4E6E6]/30">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-4 border-b border-[#E6D5D5] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#6E1D32]">
              <GraduationCap className="h-4 w-4" />
              <span>Nagindas Khandwala College × IIDE – The Digital School</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#2B2121] sm:text-4xl">
              ACADEMIC PROJECTS &amp; CREATIVE CAMPAIGNS
            </h2>
          </div>
          <p className="max-w-md font-serif text-base italic text-[#5C4949]">
            Where classroom concepts meet creative thinking and strategic execution.
          </p>
        </div>

        {/* 6 Academic Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ACADEMIC_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-5 transition-transform duration-200 hover:-translate-y-1 shadow-[0_6px_24px_rgba(43,33,33,0.03)]"
            >
              <div>
                {/* Quiet Metadata Header */}
                <div className="flex items-center justify-between gap-2 text-xs text-[#6E1D32]">
                  <span className="font-medium">Academic Project</span>
                  <span className="tabular-nums text-[#856A6A]">Project {project.number}</span>
                </div>

                <div className="mt-3">
                  <AcademicProjectVisualThumb project={project} />
                </div>

                <p className="mt-4 text-xs text-[#856A6A]">{project.category}</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#2B2121]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C4949]">
                  {project.overview}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E6D5D5] pt-4">
                <span className="text-xs text-[#856A6A]">Digital Business Coursework</span>
                <button
                  type="button"
                  onClick={() => setActiveProjectId(project.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#6E1D32] px-3.5 py-2 text-xs font-medium text-[#FBF8F6] transition-colors hover:bg-[#551425] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1D32]"
                >
                  Open Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Detailed Academic Case Study Modal */}
      {activeProject && (
        <AcademicCaseStudyModal
          project={activeProject}
          onClose={() => setActiveProjectId(null)}
          onPrev={() => {
            const prevIdx =
              (activeIndex - 1 + ACADEMIC_PROJECTS.length) % ACADEMIC_PROJECTS.length;
            setActiveProjectId(ACADEMIC_PROJECTS[prevIdx].id);
          }}
          onNext={() => {
            const nextIdx = (activeIndex + 1) % ACADEMIC_PROJECTS.length;
            setActiveProjectId(ACADEMIC_PROJECTS[nextIdx].id);
          }}
        />
      )}
    </section>
  );
}

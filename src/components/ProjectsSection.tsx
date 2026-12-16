import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCaseStudy, ProjectFilterGroup } from '../data/portfolioData';
import { SampleVisualBoard } from './SampleVisualBoard';
import { CaseStudyModal } from './CaseStudyModal';
import { LightboxModal } from './LightboxModal';

const FILTERS: { id: ProjectFilterGroup; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'client', label: 'Client & Agency' },
  { id: 'performance', label: 'SEO & Paid Ads' },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilterGroup>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    project: ProjectCaseStudy;
    sampleIndex: number;
  } | null>(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  const selectedProjectIndex = PROJECTS.findIndex((p) => p.id === selectedProjectId);
  const selectedProject = selectedProjectIndex >= 0 ? PROJECTS[selectedProjectIndex] : null;

  return (
    <section id="projects" className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Heading + Filter Controls */}
        <div className="flex flex-col gap-6 border-b border-[#E6D5D5] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-[#6E1D32]">Selected Works &amp; Case Studies</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#2B2121] sm:text-4xl">
              Portfolio &amp; Campaign Showcase
            </h2>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E6D5D5] bg-[#FFFFFF] p-1"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1D32] ${
                    active
                      ? 'bg-[#6E1D32] text-[#FBF8F6]'
                      : 'text-[#5C4949] hover:text-[#2B2121] hover:bg-[#F4E6E6]/60'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Bento Grid of Projects */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const isWide = filter === 'all' && project.id === 'fitness-factory';

            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-6 transition-transform duration-200 hover:-translate-y-0.5 shadow-[0_6px_24px_rgba(43,33,33,0.03)] ${
                  isWide ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  {/* Quiet Metadata Header (Zero-Pill Discipline) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#856A6A]">
                    <span>
                      <span className="tabular-nums font-medium text-[#6E1D32]">
                        {project.number}
                      </span>{' '}
                      · {project.category}
                    </span>
                    <span className="text-[#856A6A]">{project.workType}</span>
                  </div>

                  {/* Title + Summary */}
                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="max-w-2xl">
                      <h3 className="font-serif text-2xl font-semibold text-[#2B2121]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5C4949]">
                        {project.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8BEBE] bg-[#FBF8F6] px-4 py-2 text-xs font-medium text-[#2B2121] transition-colors hover:border-[#6E1D32] hover:bg-[#6E1D32] hover:text-[#FBF8F6] whitespace-nowrap shrink-0 self-start focus-visible:outline-2 focus-visible:outline-[#6E1D32]"
                    >
                      Read Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Visual Direction Boards */}
                  <div
                    className={`mt-6 grid gap-4 ${
                      isWide && project.samples.length >= 2
                        ? project.samples.length === 3
                          ? 'grid-cols-1 md:grid-cols-3'
                          : 'grid-cols-1 md:grid-cols-2'
                        : 'grid-cols-1'
                    }`}
                  >
                    {(isWide ? project.samples : project.samples.slice(0, 1)).map(
                      (sample, sampleIdx) => (
                        <SampleVisualBoard
                          key={sample.id}
                          sample={sample}
                          compact={!isWide}
                          onInspect={() =>
                            setLightboxState({ project, sampleIndex: sampleIdx })
                          }
                        />
                      )
                    )}
                  </div>
                </div>

                {/* Focus Areas Footer */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6D5D5] pt-4 text-xs text-[#6B5757]">
                  <p className="truncate">
                    Focus: {project.focusAreas.slice(0, 3).join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(project.id)}
                    className="font-medium text-[#6E1D32] hover:underline whitespace-nowrap shrink-0"
                  >
                    View all {project.samples.length}{' '}
                    {project.samples.length === 1 ? 'board' : 'boards'} &amp; insights
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
          onPrevProject={() => {
            const prevIdx = (selectedProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
            setSelectedProjectId(PROJECTS[prevIdx].id);
          }}
          onNextProject={() => {
            const nextIdx = (selectedProjectIndex + 1) % PROJECTS.length;
            setSelectedProjectId(PROJECTS[nextIdx].id);
          }}
          onOpenLightbox={(sampleIndex) =>
            setLightboxState({ project: selectedProject, sampleIndex })
          }
        />
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxState && (
        <LightboxModal
          samples={lightboxState.project.samples}
          activeIndex={lightboxState.sampleIndex}
          projectTitle={lightboxState.project.title}
          onClose={() => setLightboxState(null)}
          onNavigate={(newIndex) =>
            setLightboxState((prev) => (prev ? { ...prev, sampleIndex: newIndex } : null))
          }
        />
      )}
    </section>
  );
}

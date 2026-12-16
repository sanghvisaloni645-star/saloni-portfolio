import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';
import { SampleVisualBoard } from './SampleVisualBoard';

interface CaseStudyModalProps {
  project: ProjectCaseStudy;
  onClose: () => void;
  onPrevProject: () => void;
  onNextProject: () => void;
  onOpenLightbox: (sampleIndex: number) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onPrevProject,
  onNextProject,
  onOpenLightbox,
}: CaseStudyModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-40 overflow-y-auto bg-[#1F1616]/75 p-4 sm:p-6 lg:p-10 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${project.title}`}
      onClick={onClose}
    >
      <div
        className="mx-auto max-w-4xl rounded-2xl border border-[#E6D5D5] bg-[#FBF8F6] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Sticky Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E6D5D5] bg-[#FBF8F6]/95 px-6 py-4 backdrop-blur-sm sm:px-8">
          <div className="min-w-0">
            <p className="text-xs text-[#6E1D32] truncate">
              Project {project.number} · {project.workType} · {project.organisation}
            </p>
            <h3 className="font-serif text-xl font-semibold text-[#2B2121] truncate sm:text-2xl">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6D5D5] bg-white text-[#2B2121] hover:bg-[#F4E6E6] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1D32]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Case Study Body */}
        <div className="space-y-8 p-6 sm:p-8 lg:p-10">
          {/* Authenticity & Category Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6D5D5] pb-5">
            <div>
              <p className="text-sm font-medium text-[#5C4949]">{project.category}</p>
              {project.tagline && (
                <p className="mt-1 font-serif text-base italic text-[#6E1D32]">
                  &ldquo;{project.tagline}&rdquo;
                </p>
              )}
            </div>
            <div className="flex items-center gap-2" aria-label="Brand colour palette">
              <span className="text-xs text-[#856A6A]">Palette:</span>
              {project.brandPalette.map((hex) => (
                <span
                  key={hex}
                  title={hex}
                  className="h-4 w-4 rounded-full border border-[#D8BEBE]"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>

          {/* 1-4 Strategic Overview Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#E6D5D5] bg-white p-5">
              <p className="text-xs font-medium text-[#6E1D32]">01. Brand Introduction</p>
              <p className="mt-2 text-sm leading-relaxed text-[#3D3030]">{project.brandIntro}</p>
            </div>
            <div className="rounded-xl border border-[#E6D5D5] bg-white p-5">
              <p className="text-xs font-medium text-[#6E1D32]">02. Project Objective</p>
              <p className="mt-2 text-sm leading-relaxed text-[#3D3030]">{project.objective}</p>
            </div>
            <div className="rounded-xl border border-[#E6D5D5] bg-white p-5">
              <p className="text-xs font-medium text-[#6E1D32]">03. Target Audience</p>
              <p className="mt-2 text-sm leading-relaxed text-[#3D3030]">{project.targetAudience}</p>
            </div>
            <div className="rounded-xl border border-[#E6D5D5] bg-white p-5">
              <p className="text-xs font-medium text-[#6E1D32]">04. Marketing Challenge</p>
              <p className="mt-2 text-sm leading-relaxed text-[#3D3030]">{project.challenge}</p>
            </div>
          </div>

          {/* 5. Creative Strategy */}
          <div className="rounded-xl border border-[#E6D5D5] bg-[#F4E6E6]/45 p-6">
            <p className="text-xs font-medium text-[#6E1D32]">05. Creative Strategy</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#2B2121]">
              {project.creativeStrategy}
            </p>
          </div>

          {/* 6 & 7. Role & Execution */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h4 className="font-serif text-lg font-medium text-[#2B2121]">
                06. My Role &amp; Contribution
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#3D3030]">
                {project.roleAndContribution.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 rounded-full bg-[#6E1D32] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-lg font-medium text-[#2B2121]">
                07. Campaign Execution
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#3D3030]">
                {project.executionHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 rounded-full bg-[#C07D87] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 8. Creative Samples & Lightbox Gallery */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h4 className="font-serif text-lg font-medium text-[#2B2121]">
                  08. Creative Samples &amp; Direction Boards
                </h4>
                <p className="mt-0.5 text-xs text-[#6B5757]">
                  Select any board to inspect in fullscreen lightbox view.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
              {project.samples.map((sample, idx) => (
                <div key={sample.id} className="space-y-2">
                  <SampleVisualBoard
                    sample={sample}
                    onInspect={() => onOpenLightbox(idx)}
                  />
                  <div className="px-1">
                    <p className="text-sm font-medium text-[#2B2121]">{sample.title}</p>
                    <p className="text-xs text-[#6B5757]">{sample.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 9. Key Learnings */}
          <div className="border-t border-[#E6D5D5] pt-6">
            <h4 className="font-serif text-lg font-medium text-[#2B2121]">09. Key Learnings</h4>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#3D3030]">
              {project.keyLearnings.map((learning) => (
                <li key={learning} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 rounded-full bg-[#6E1D32] shrink-0" aria-hidden="true" />
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-lg border border-[#E6D5D5] bg-white px-4 py-3 text-xs leading-relaxed text-[#6B5757]">
              {project.authenticityNote}
            </p>
          </div>
        </div>

        {/* Footer Case Study Switcher */}
        <div className="flex items-center justify-between gap-4 border-t border-[#E6D5D5] bg-white px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onPrevProject}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E6D5D5] px-4 py-2 text-xs font-medium text-[#2B2121] hover:bg-[#F4E6E6] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous Project
          </button>
          <button
            type="button"
            onClick={onNextProject}
            className="inline-flex items-center gap-2 rounded-lg bg-[#6E1D32] px-4 py-2 text-xs font-medium text-[#FBF8F6] hover:bg-[#551425] transition-colors whitespace-nowrap shrink-0"
          >
            Next Project
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

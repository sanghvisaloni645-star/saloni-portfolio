import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, BarChart3, Calendar, Presentation, X } from 'lucide-react';
import { AcademicProject } from '../data/academicAndPersonalData';

interface AcademicCaseStudyModalProps {
  project: AcademicProject;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function AcademicCaseStudyModal({
  project,
  onClose,
  onPrev,
  onNext,
}: AcademicCaseStudyModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const { palette } = project;
  const isDark = project.id === 'mercedes-maybach';

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#1F1616]/80 p-4 sm:p-6 lg:p-10 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Academic Project: ${project.title}`}
      onClick={onClose}
    >
      <div
        className="mx-auto max-w-4xl rounded-2xl border shadow-2xl overflow-hidden"
        style={{
          backgroundColor: palette.bg,
          borderColor: palette.border,
          color: palette.text,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Header */}
        <div
          className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b px-6 py-4 backdrop-blur-md sm:px-8"
          style={{
            backgroundColor: isDark ? 'rgba(18,18,20,0.92)' : 'rgba(255,255,255,0.92)',
            borderColor: palette.border,
          }}
        >
          <div className="min-w-0">
            <p className="text-xs font-medium truncate" style={{ color: palette.accent }}>
              {project.academicLabel} · {project.number} · {project.courseContext}
            </p>
            <h3 className="font-serif text-xl font-semibold truncate sm:text-2xl">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close academic project case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors shrink-0"
            style={{
              backgroundColor: palette.surface,
              borderColor: palette.border,
              color: palette.text,
            }}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="space-y-8 p-6 sm:p-8 lg:p-10">
          {/* Intro Banner */}
          <div
            className="rounded-xl border p-6"
            style={{
              backgroundColor: palette.surface,
              borderColor: palette.border,
            }}
          >
            <p className="text-xs font-medium" style={{ color: palette.accent }}>
              {project.category}
            </p>
            <p className="mt-2 font-serif text-xl italic" style={{ color: palette.text }}>
              {project.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: palette.muted }}>
              {project.overview}
            </p>
          </div>

          {/* Core Sections Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {project.sections.map((sec, idx) => (
              <div
                key={sec.heading}
                className="rounded-xl border p-5"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                }}
              >
                <p className="text-xs font-medium" style={{ color: palette.accent }}>
                  0{idx + 1}. {sec.heading}
                </p>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: palette.text }}>
                  {sec.content}
                </p>
              </div>
            ))}
          </div>

          {/* Media Planning Table & Chart (Nykaa Pink Sale & ICICI Premium Card) */}
          {project.mediaTable && (
            <div
              className="rounded-xl border p-6"
              style={{
                backgroundColor: palette.surface,
                borderColor: palette.border,
              }}
            >
              <div className="flex items-center justify-between gap-2 border-b pb-4" style={{ borderColor: palette.border }}>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" style={{ color: palette.accent }} />
                  <h4 className="font-serif text-lg font-medium">
                    Digital Media Channels &amp; Budget Allocation Framework
                  </h4>
                </div>
                <span className="text-xs" style={{ color: palette.muted }}>
                  Academic Planning Structure
                </span>
              </div>

              {/* Table */}
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b text-xs" style={{ borderColor: palette.border, color: palette.muted }}>
                      <th className="py-2.5 pr-4 font-medium">Channel</th>
                      <th className="py-2.5 pr-4 font-medium">Funnel Role</th>
                      <th className="py-2.5 pr-4 font-medium">Formats</th>
                      <th className="py-2.5 font-medium">Planned Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: palette.border }}>
                    {project.mediaTable.map((row) => (
                      <tr key={row.channel}>
                        <td className="py-3 pr-4 font-medium">{row.channel}</td>
                        <td className="py-3 pr-4" style={{ color: palette.muted }}>
                          {row.roleInFunnel}
                        </td>
                        <td className="py-3 pr-4 text-xs" style={{ color: palette.muted }}>
                          {row.format}
                        </td>
                        <td className="py-3 min-w-[160px]">
                          <div className="flex items-center gap-2">
                            <div
                              className="h-2 flex-1 rounded-full overflow-hidden"
                              style={{ backgroundColor: palette.bg }}
                            >
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${row.sharePercent}%`,
                                  backgroundColor: palette.accent,
                                }}
                              />
                            </div>
                            <span className="text-xs tabular-nums font-medium">
                              ~{row.sharePercent}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs" style={{ color: palette.muted }}>
                Note: Percentages indicate structural channel weight for academic planning; insert exact classroom budget figures when presenting.
              </p>
            </div>
          )}

          {/* Campaign Scheduling Timeline (Nykaa Pink Sale) */}
          {project.timelinePhases && (
            <div
              className="rounded-xl border p-6"
              style={{
                backgroundColor: palette.surface,
                borderColor: palette.border,
              }}
            >
              <div className="flex items-center gap-2 border-b pb-4" style={{ borderColor: palette.border }}>
                <Calendar className="h-4 w-4" style={{ color: palette.accent }} />
                <h4 className="font-serif text-lg font-medium">Campaign Scheduling Timeline</h4>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                {project.timelinePhases.map((item) => (
                  <div
                    key={item.phase}
                    className="rounded-lg border p-4"
                    style={{ backgroundColor: palette.bg, borderColor: palette.border }}
                  >
                    <p className="text-xs font-semibold" style={{ color: palette.accent }}>
                      {item.phase}
                    </p>
                    <p className="mt-1 text-xs font-medium" style={{ color: palette.muted }}>
                      {item.window}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed">{item.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GA4 Voice Shopping Funnel Diagram */}
          {project.ga4Funnel && (
            <div
              className="rounded-xl border p-6"
              style={{
                backgroundColor: palette.surface,
                borderColor: palette.border,
              }}
            >
              <div className="flex items-center justify-between gap-2 border-b pb-4" style={{ borderColor: palette.border }}>
                <h4 className="font-serif text-lg font-medium">
                  Voice-to-Checkout Customer Journey &amp; GA4 Event Schema
                </h4>
                <span className="text-xs font-mono" style={{ color: palette.accent }}>
                  GA4 Funnel
                </span>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {project.ga4Funnel.map((stage) => (
                  <div
                    key={stage.step}
                    className="rounded-lg border p-4"
                    style={{ backgroundColor: palette.bg, borderColor: palette.border }}
                  >
                    <p className="text-xs font-semibold" style={{ color: palette.accent }}>
                      {stage.step}
                    </p>
                    <p className="mt-1.5 font-mono text-xs font-medium">{stage.event}</p>
                    <p className="mt-2 text-xs leading-relaxed" style={{ color: palette.muted }}>
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* KPIs & What Was Researched / Learned */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div
              className="rounded-xl border p-5"
              style={{ backgroundColor: palette.surface, borderColor: palette.border }}
            >
              <h4 className="font-serif text-lg font-medium">
                Researched, Planned &amp; Learned
              </h4>
              <ul className="mt-3 space-y-2 text-sm">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: palette.accent }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.kpis && (
              <div
                className="rounded-xl border p-5"
                style={{ backgroundColor: palette.surface, borderColor: palette.border }}
              >
                <h4 className="font-serif text-lg font-medium">KPIs &amp; Measurement</h4>
                <ul className="mt-3 space-y-2 text-sm">
                  {project.kpis.map((kpi) => (
                    <li key={kpi} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: palette.accent }}
                        aria-hidden="true"
                      />
                      <span>{kpi}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Presentation Slides & Deliverables Gallery */}
          <div>
            <div className="flex items-center gap-2">
              <Presentation className="h-4 w-4" style={{ color: palette.accent }} />
              <h4 className="font-serif text-lg font-medium">
                Presentation Slides &amp; Deliverable Slots
              </h4>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.deliverableSlides.map((slide) => (
                <div
                  key={slide.id}
                  className="rounded-xl border border-dashed p-5"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                  }}
                >
                  <p className="text-xs font-medium" style={{ color: palette.accent }}>
                    {slide.slideType}
                  </p>
                  <h5 className="mt-1.5 font-serif text-base font-medium">{slide.title}</h5>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: palette.muted }}>
                    {slide.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Authenticity Disclaimer */}
          <p
            className="rounded-lg border px-4 py-3 text-xs leading-relaxed"
            style={{
              backgroundColor: palette.surface,
              borderColor: palette.border,
              color: palette.muted,
            }}
          >
            {project.authenticityDisclaimer}
          </p>
        </div>

        {/* Footer Navigation */}
        <div
          className="flex items-center justify-between gap-4 border-t px-6 py-4 sm:px-8"
          style={{ backgroundColor: palette.surface, borderColor: palette.border }}
        >
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            style={{ borderColor: palette.border, color: palette.text }}
          >
            <ArrowLeft className="h-4 w-4" />
            Previous Academic Project
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
            style={{ backgroundColor: palette.accent }}
          >
            Next Academic Project
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

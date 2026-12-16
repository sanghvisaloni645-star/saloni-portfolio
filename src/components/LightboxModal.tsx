import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CreativeSampleBoard } from '../data/portfolioData';
import { SampleVisualBoard } from './SampleVisualBoard';

interface LightboxModalProps {
  samples: CreativeSampleBoard[];
  activeIndex: number;
  projectTitle: string;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function LightboxModal({
  samples,
  activeIndex,
  projectTitle,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const sample = samples[activeIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && activeIndex > 0) onNavigate(activeIndex - 1);
      if (e.key === 'ArrowRight' && activeIndex < samples.length - 1) onNavigate(activeIndex + 1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, samples.length, onClose, onNavigate]);

  if (!sample) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1616]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} creative preview`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl border border-[#E6D5D5] bg-[#FBF8F6] p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E6D5D5] pb-4">
          <div>
            <p className="text-xs text-[#6E1D32]">
              {projectTitle} · {sample.format}
            </p>
            <h4 className="mt-1 font-serif text-xl font-semibold text-[#2B2121]">
              {sample.title}
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6D5D5] bg-white text-[#2B2121] hover:bg-[#F4E6E6] transition-colors focus-visible:outline-2 focus-visible:outline-[#6E1D32]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Board Preview */}
        <div className="mt-5">
          <div className="min-h-[300px] sm:min-h-[340px]">
            <SampleVisualBoard sample={sample} />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#4E3B3B]">{sample.caption}</p>
        </div>

        {/* Navigation footer */}
        {samples.length > 1 && (
          <div className="mt-6 flex items-center justify-between border-t border-[#E6D5D5] pt-4">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => onNavigate(activeIndex - 1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6D5D5] bg-white px-3.5 py-2 text-xs font-medium text-[#2B2121] disabled:opacity-40 hover:bg-[#F4E6E6] transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>
            <span className="text-xs text-[#856A6A] tabular-nums">
              {activeIndex + 1} / {samples.length}
            </span>
            <button
              type="button"
              disabled={activeIndex === samples.length - 1}
              onClick={() => onNavigate(activeIndex + 1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6D5D5] bg-white px-3.5 py-2 text-xs font-medium text-[#2B2121] disabled:opacity-40 hover:bg-[#F4E6E6] transition-colors"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

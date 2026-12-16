import React, { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILLS,
} from '../data/portfolioData';

interface ResumeModalProps {
  onClose: () => void;
}

export function ResumeModal({ onClose }: ResumeModalProps) {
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

  const handleDownloadHtmlResume = () => {
    const htmlContent = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${PROFILE.name} — Resume</title>
<style>
  body { font-family: Georgia, serif; color: #2B2121; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0; font-size: 28px; color: #6E1D32; }
  h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 1px; color: #6E1D32; border-bottom: 1px solid #E6D5D5; padding-bottom: 4px; margin-top: 24px; }
  p, li { font-family: Arial, sans-serif; font-size: 13px; }
  ul { padding-left: 18px; }
</style>
</head>
<body>
  <h1>${PROFILE.name}</h1>
  <p><strong>${PROFILE.identity}</strong><br/>${PROFILE.email} · ${PROFILE.tagline}</p>
  <p>${PROFILE.brandStatement}</p>
  <h2>Education</h2>
  <p><strong>${EDUCATION.institution}</strong> — ${EDUCATION.degree} (${EDUCATION.years})<br/>Focus: ${EDUCATION.focusAreas.join(', ')}</p>
  <h2>Professional Experience</h2>
  ${EXPERIENCES.map(
    (e) =>
      `<p><strong>${e.organisation}</strong> — ${e.designation} (${e.context})</p><ul>${e.responsibilities
        .map((r) => `<li>${r}</li>`)
        .join('')}</ul>`
  ).join('')}
  <h2>Skills</h2>
  ${SKILLS.map((s) => `<p><strong>${s.category}:</strong> ${s.items.join(', ')}</p>`).join('')}
  <h2>Certifications</h2>
  <ul>${CERTIFICATIONS.map((c) => `<li><strong>${c.title}</strong> (${c.issuer}) — ${c.focus}</li>`).join('')}</ul>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Saloni_Sanghvi_Resume.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#1F1616]/80 p-4 sm:p-6 lg:p-10 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Saloni Sanghvi Resume"
      onClick={onClose}
    >
      <div
        className="mx-auto max-w-3xl rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Actions */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#E6D5D5] bg-[#FBF8F6] px-6 py-4">
          <p className="font-serif text-lg font-semibold text-[#2B2121]">
            Resume Preview — {PROFILE.name}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8BEBE] bg-white px-3.5 py-2 text-xs font-medium text-[#2B2121] hover:bg-[#F4E6E6] transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadHtmlResume}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#6E1D32] px-3.5 py-2 text-xs font-medium text-[#FBF8F6] hover:bg-[#551425] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Download File
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6D5D5] bg-white text-[#2B2121] hover:bg-[#F4E6E6]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="space-y-6 p-7 sm:p-10 text-[#2B2121]">
          <div className="border-b border-[#E6D5D5] pb-5">
            <h2 className="font-serif text-3xl font-semibold text-[#6E1D32]">{PROFILE.name}</h2>
            <p className="mt-1 text-sm font-medium text-[#4E3B3B]">{PROFILE.identity}</p>
            <p className="mt-1 text-xs text-[#6B5757]">
              {PROFILE.email} · {PROFILE.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#3D3030]">
              {PROFILE.brandStatement}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-[#6E1D32]">Education</h3>
            <p className="mt-1.5 text-sm font-medium text-[#2B2121]">
              {EDUCATION.institution} — {EDUCATION.degree} ({EDUCATION.years})
            </p>
            <p className="mt-0.5 text-xs text-[#5C4949]">
              Focus Areas: {EDUCATION.focusAreas.join(' · ')}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-[#6E1D32]">Experience</h3>
            <div className="mt-2 space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-[#2B2121]">
                      {exp.organisation} — {exp.designation}
                    </p>
                    <span className="text-xs text-[#6B5757]">{exp.context}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E3B3B]">{exp.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 border-t border-[#E6D5D5] pt-5">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#6E1D32]">Core Skills</h3>
              <div className="mt-2 space-y-2 text-xs text-[#3D3030]">
                {SKILLS.map((s) => (
                  <p key={s.category}>
                    <span className="font-semibold text-[#2B2121]">{s.category}:</span>{' '}
                    {s.items.join(', ')}
                  </p>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#6E1D32]">Certifications</h3>
              <ul className="mt-2 space-y-1.5 text-xs text-[#3D3030]">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.title}>
                    <span className="font-semibold text-[#2B2121]">{c.title}</span> — {c.issuer}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

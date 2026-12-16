import React, { useState } from 'react';
import { Check, Copy, FileText, Instagram, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { BlossomIcon } from './EditorialOrnaments';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#F4E6E6]/45">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-8 sm:p-12 lg:p-14 shadow-[0_14px_40px_rgba(43,33,33,0.05)]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Call to Action */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-medium text-[#6E1D32]">
                <BlossomIcon className="h-4 w-4 text-[#C07D87]" />
                <span>Let&apos;s Collaborate</span>
              </div>

              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#2B2121] sm:text-4xl lg:text-[2.65rem] leading-tight">
                HAVE A PROJECT OR OPPORTUNITY IN MIND?
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C4949]">
                Always happy to connect, collaborate and explore new creative opportunities across
                digital marketing, brand strategy, social media, and content creation.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6E1D32] px-5 py-3 text-sm font-medium text-[#FBF8F6] transition-colors hover:bg-[#551425] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D32]"
                >
                  <Mail className="h-4 w-4" />
                  Email Me
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D8BEBE] bg-[#FBF8F6] px-5 py-3 text-sm font-medium text-[#2B2121] transition-colors hover:border-[#6E1D32] hover:bg-[#F4E6E6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1D32]"
                >
                  <FileText className="h-4 w-4 text-[#6E1D32]" />
                  Download Resume
                </button>
              </div>
            </div>

            {/* Right Direct Links & Email */}
            <div className="lg:col-span-5 space-y-4 border-t border-[#E6D5D5] pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div className="rounded-xl border border-[#E6D5D5] bg-[#FBF8F6] p-4">
                <p className="text-xs text-[#856A6A]">Direct Email</p>
                <div className="mt-1.5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-[#2B2121] hover:text-[#6E1D32] truncate"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-md border border-[#E6D5D5] bg-white px-2.5 py-1 text-xs font-medium text-[#4E3B3B] hover:bg-[#F4E6E6] shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#6E1D32]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#E6D5D5] bg-white px-4 py-3.5 text-sm font-medium text-[#2B2121] transition-colors hover:border-[#6E1D32] hover:bg-[#F4E6E6]/40"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-[#6E1D32]" />
                    LinkedIn Profile
                  </span>
                  <span className="text-xs text-[#856A6A]">Connect</span>
                </a>

                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#E6D5D5] bg-white px-4 py-3.5 text-sm font-medium text-[#2B2121] transition-colors hover:border-[#6E1D32] hover:bg-[#F4E6E6]/40"
                >
                  <span className="flex items-center gap-2.5">
                    <Instagram className="h-4 w-4 text-[#6E1D32]" />
                    Instagram Profile
                  </span>
                  <span className="text-xs text-[#856A6A]">Follow</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

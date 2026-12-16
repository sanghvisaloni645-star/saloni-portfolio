import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import { BlossomIcon, SparkleIcon } from './EditorialOrnaments';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-14 lg:pt-16 lg:pb-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7 py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#6E1D32]">
                {PROFILE.identity}
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.75rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-tight text-[#2B2121]">
                {PROFILE.heroHeadline}
              </h1>

              <p className="mt-5 max-w-xl font-serif text-2xl italic leading-snug text-[#4E3B3B] lg:text-[1.75rem]">
                {PROFILE.heroStatement}
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C4949]">
                {PROFILE.heroSupport}
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#6B5757]">
                {PROFILE.brandStatement}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6E1D32] px-6 py-3 text-sm font-medium text-[#FBF8F6] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#551425] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D32]"
                >
                  View My Work
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D8BEBE] bg-[#FFFFFF] px-6 py-3 text-sm font-medium text-[#2B2121] transition-colors duration-150 hover:border-[#6E1D32] hover:bg-[#F4E6E6]/60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D32]"
                >
                  Let&apos;s Connect
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Handwritten-style editorial signature */}
            <div className="mt-10 flex items-center gap-3 border-t border-[#E6D5D5] pt-6">
              <BlossomIcon className="h-5 w-5 text-[#C07D87] shrink-0" />
              <p className="font-serif text-lg italic text-[#6E1D32]">
                &ldquo;{PROFILE.handwrittenNote}&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Framed Photograph */}
          <div className="lg:col-span-5 flex">
            <figure className="relative flex w-full flex-col rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-3.5 shadow-[0_14px_40px_rgba(43,33,33,0.06)]">
              <div className="relative aspect-[6/7] w-full overflow-hidden rounded-xl bg-[#F4E6E6]">
                {!imgError ? (
                  <img
                    src={PROFILE.photoUrl}
                    alt="Saloni Sanghvi smiling outdoors in warm afternoon sunlight"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-[50%_65%] scale-[1.35] origin-[50%_65%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4E6E6] p-8 text-center">
                    <BlossomIcon className="h-8 w-8 text-[#6E1D32]" />
                    <p className="mt-3 font-serif text-xl text-[#2B2121]">{PROFILE.name}</p>
                    <p className="mt-1 text-xs text-[#6B5757]">{PROFILE.tagline}</p>
                  </div>
                )}
              </div>

              <figcaption className="mt-3 flex items-center justify-between gap-4 px-1 pt-1 pb-0.5">
                <span className="font-serif text-sm italic text-[#2B2121]">
                  {PROFILE.tagline}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#856A6A]">
                  <SparkleIcon className="h-3.5 w-3.5 text-[#C07D87]" />
                  Portfolio Edition
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Credentials Strip Below Split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#E6D5D5] rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="p-5">
            <p className="text-xs font-medium text-[#856A6A]">Academic Track</p>
            <p className="mt-1.5 font-serif text-base font-medium text-[#2B2121]">
              {EDUCATION.degree}
            </p>
            <p className="mt-0.5 text-xs text-[#6B5757]">{EDUCATION.years}</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#856A6A]">Institution</p>
            <p className="mt-1.5 font-serif text-base font-medium text-[#2B2121]">
              Nagindas Khandwala × IIDE
            </p>
            <p className="mt-0.5 text-xs text-[#6B5757]">The Digital School</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#856A6A]">Hands-On Focus</p>
            <p className="mt-1.5 font-serif text-base font-medium text-[#2B2121]">
              Social, Content &amp; SEO
            </p>
            <p className="mt-0.5 text-xs text-[#6B5757]">Agency, Freelance &amp; Brand Work</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#856A6A]">Industries Drawn To</p>
            <p className="mt-1.5 font-serif text-base font-medium text-[#2B2121]">
              Beauty, Fashion &amp; Lifestyle
            </p>
            <p className="mt-0.5 text-xs text-[#6B5757]">Food, Culture &amp; Storytelling</p>
          </div>
        </div>
      </div>

      {/* Subtle Animated Editorial Marquee Ribbon */}
      <div className="mt-12 border-y border-[#E6D5D5] bg-[#F4E6E6]/60 py-3 overflow-hidden">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 px-4 text-xs tracking-wide text-[#5C4949]">
              <span className="font-serif italic text-sm text-[#6E1D32]">
                Creative Thinking. Strategic Execution.
              </span>
              <span aria-hidden="true">·</span>
              <span>Digital Marketing</span>
              <span aria-hidden="true">·</span>
              <span>Brand Strategy</span>
              <span aria-hidden="true">·</span>
              <span>Social Media Management</span>
              <span aria-hidden="true">·</span>
              <span>Content Storytelling</span>
              <span aria-hidden="true">·</span>
              <span>SEO &amp; Paid Social</span>
              <span aria-hidden="true">·</span>
              <span>Campaign Ideation</span>
              <span aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

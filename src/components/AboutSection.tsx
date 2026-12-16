import React from 'react';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';
import { BlossomIcon } from './EditorialOrnaments';

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-[#E6D5D5] pb-6">
          <div>
            <p className="text-xs font-medium text-[#6E1D32]">Personal Introduction</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#2B2121] sm:text-4xl">
              {ABOUT_CONTENT.heading}
            </h2>
          </div>
          <p className="max-w-sm text-sm italic font-serif text-[#6B5757]">
            Where brand curiosity meets everyday aesthetics.
          </p>
        </div>

        {/* Main About Split */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left: Personal Brand Note + Core Interests */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-7">
              <p className="text-xs font-medium text-[#6E1D32]">Personal Perspective</p>
              <p className="mt-3 font-serif text-2xl italic leading-snug text-[#2B2121]">
                &ldquo;Creativity is in the smallest details — from a campaign line to the mood of a feed.&rdquo;
              </p>
              <p className="mt-4 text-xs text-[#856A6A]">
                {PROFILE.identity}
              </p>
            </div>

            {/* Core Areas of Interest */}
            <div className="rounded-2xl border border-[#E6D5D5] bg-[#F4E6E6]/45 p-6">
              <h3 className="font-serif text-lg font-medium text-[#2B2121]">
                Core Areas of Interest
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-sm text-[#4E3B3B]">
                {[
                  'Digital Marketing',
                  'Brand Strategy',
                  'Social Media Management',
                  'Content Strategy',
                  'Advertising & Campaigns',
                  'Influencer Marketing',
                  'Creative Ideation',
                  'SEO & Digital Advertising',
                ].map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#6E1D32] shrink-0" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Editorial Bio + What I Love */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4 text-[15px] leading-[1.75] text-[#3D3030]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-serif text-xl leading-relaxed text-[#2B2121]'
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* A Little More About What I Love */}
            <div className="border-t border-[#E6D5D5] pt-8">
              <h3 className="font-serif text-2xl font-medium text-[#2B2121]">
                A Little More About What I Love
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {ABOUT_CONTENT.whatILove.map((item) => (
                  <div key={item.title} className="border-b border-[#E6D5D5]/70 pb-4">
                    <p className="font-medium text-sm text-[#6E1D32]">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#5C4949]">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Things That Make Me, Me — Scrapbook Grid */}
        <div className="mt-16">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-serif text-2xl font-medium text-[#2B2121]">
              Things That Make Me, Me
            </h3>
            <span className="text-xs text-[#856A6A]">Personal Creative Notes</span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_CONTENT.scrapbookTraits.map((trait, index) => (
              <div
                key={trait.title}
                className={`group rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-6 transition-transform duration-200 hover:-translate-y-1 ${trait.tilt} hover:rotate-0`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xs italic text-[#856A6A] tabular-nums">
                    0{index + 1}
                  </span>
                  <BlossomIcon className="h-4 w-4 text-[#C07D87] transition-transform duration-200 group-hover:scale-110" />
                </div>
                <h4 className="mt-3 font-serif text-lg font-medium text-[#2B2121]">
                  {trait.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#5C4949]">
                  {trait.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

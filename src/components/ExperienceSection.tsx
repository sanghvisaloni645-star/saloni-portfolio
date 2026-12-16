import React, { useState } from 'react';
import { EXPERIENCES } from '../data/portfolioData';
import { SparkleIcon } from './EditorialOrnaments';

export function ExperienceSection() {
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[0].id);
  const [activeBrandIdx, setActiveBrandIdx] = useState<number>(0);

  const activeExp = EXPERIENCES.find((exp) => exp.id === activeId) ?? EXPERIENCES[0];

  const handleSelectExp = (id: string) => {
    setActiveId(id);
    setActiveBrandIdx(0);
  };

  return (
    <section id="experience" className="py-16 lg:py-24 bg-[#F4E6E6]/35">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-[#E6D5D5] pb-6">
          <div>
            <p className="text-xs font-medium text-[#6E1D32]">Professional Journey</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#2B2121] sm:text-4xl">
              Practical Industry Experience
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5C4949]">
            Agency, content, SEO, campaign coordination, and freelance paid-social roles across diverse brands.
          </p>
        </div>

        {/* Editorial Timeline Selector + Detail Panel */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Timeline Index */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#E6D5D5] border-y border-[#E6D5D5]">
            {EXPERIENCES.map((exp, index) => {
              const isActive = exp.id === activeExp.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => handleSelectExp(exp.id)}
                  className={`group flex w-full items-start justify-between gap-4 py-5 px-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#6E1D32] ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#2B2121]'
                      : 'hover:bg-[#FFFFFF]/60 text-[#4E3B3B]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 text-xs text-[#856A6A]">
                      <span className="tabular-nums">0{index + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.context}</span>
                    </div>
                    <h3
                      className={`mt-1 font-serif text-xl font-medium transition-colors ${
                        isActive ? 'text-[#6E1D32]' : 'text-[#2B2121]'
                      }`}
                    >
                      {exp.organisation}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#5C4949]">{exp.designation}</p>
                  </div>
                  <span
                    className={`mt-2 text-xs font-medium transition-opacity whitespace-nowrap shrink-0 ${
                      isActive ? 'text-[#6E1D32] opacity-100' : 'text-[#856A6A] opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {isActive ? 'Viewing' : 'Explore'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Experience Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-7 lg:p-9 shadow-[0_10px_30px_rgba(43,33,33,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6D5D5] pb-5">
                <div>
                  <p className="text-xs font-medium text-[#6E1D32]">{activeExp.context}</p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#2B2121] sm:text-3xl">
                    {activeExp.organisation}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#5C4949]">{activeExp.designation}</p>
                </div>
                <SparkleIcon className="h-5 w-5 text-[#C07D87]" />
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-[#3D3030]">
                {activeExp.summary}
              </p>

              {/* Multi-brand tabs for Keynextdoor */}
              {activeExp.brands && activeExp.brands.length > 0 && (
                <div className="mt-7">
                  <p className="text-xs font-medium text-[#856A6A]">Brands Managed</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeExp.brands.map((brand, idx) => (
                      <button
                        key={brand.name}
                        type="button"
                        onClick={() => setActiveBrandIdx(idx)}
                        className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1D32] ${
                          activeBrandIdx === idx
                            ? 'bg-[#6E1D32] text-[#FBF8F6]'
                            : 'bg-[#F4E6E6]/70 text-[#4E3B3B] hover:bg-[#F4E6E6]'
                        }`}
                      >
                        {brand.name}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 rounded-xl border border-[#E6D5D5] bg-[#FBF8F6] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-serif text-lg font-medium text-[#2B2121]">
                        {activeExp.brands[activeBrandIdx].name}
                      </h4>
                      <span className="text-xs text-[#6E1D32]">
                        {activeExp.brands[activeBrandIdx].focus}
                      </span>
                    </div>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-[#4E3B3B]">
                      {activeExp.brands[activeBrandIdx].points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 rounded-full bg-[#6E1D32] shrink-0" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Responsibilities */}
              <div className="mt-7">
                <p className="text-xs font-medium text-[#856A6A]">My Responsibilities</p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-sm text-[#3D3030]">
                  {activeExp.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 rounded-full bg-[#C07D87] shrink-0" aria-hidden="true" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools if applicable */}
              {activeExp.tools && (
                <div className="mt-7 border-t border-[#E6D5D5] pt-5">
                  <p className="text-xs text-[#856A6A]">
                    Tools Used:{' '}
                    <span className="font-medium text-[#2B2121]">
                      {activeExp.tools.join(' · ')}
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, SKILLS } from '../data/portfolioData';
import { SparkleIcon } from './EditorialOrnaments';

export function SkillsEducationSection() {
  return (
    <section id="skills" className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Skills Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-[#E6D5D5] pb-6">
          <div>
            <p className="text-xs font-medium text-[#6E1D32]">Capabilities &amp; Toolset</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#2B2121] sm:text-4xl">
              Skills, Education &amp; Certifications
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5C4949]">
            Combining creative ideation and storytelling with hands-on digital marketing tools.
          </p>
        </div>

        {/* 3-Column Skills Matrix */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILLS.map((group, idx) => (
            <div
              key={group.category}
              className="rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-xs italic text-[#856A6A] tabular-nums">
                  0{idx + 1}
                </span>
                <SparkleIcon className="h-4 w-4 text-[#C07D87]" />
              </div>
              <h3 className="mt-3 font-serif text-2xl font-medium text-[#2B2121]">
                {group.category}
              </h3>
              <p className="mt-1.5 text-sm text-[#5C4949]">{group.description}</p>

              <ul className="mt-6 divide-y divide-[#E6D5D5]/70 border-t border-[#E6D5D5]/70">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="py-2.5 text-sm font-medium text-[#3D3030] flex items-center justify-between"
                  >
                    <span>{skill}</span>
                    <span className="h-1 w-1 rounded-full bg-[#C07D87]" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Education & Certifications Split */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <div className="lg:col-span-6 rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-7 lg:p-8">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#6E1D32]">
              <GraduationCap className="h-4 w-4" />
              <span>Education</span>
            </div>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#2B2121]">
              {EDUCATION.institution}
            </h3>
            <p className="mt-2 text-base font-medium text-[#4E3B3B]">
              {EDUCATION.degree} · <span className="tabular-nums text-[#6E1D32]">{EDUCATION.years}</span>
            </p>

            <div className="mt-6 border-t border-[#E6D5D5] pt-5">
              <p className="text-xs font-medium text-[#856A6A]">Focus Areas</p>
              <p className="mt-2 text-sm leading-relaxed text-[#3D3030]">
                {EDUCATION.focusAreas.join(' · ')}
              </p>
            </div>
          </div>

          {/* Certifications Card */}
          <div className="lg:col-span-6 rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-7 lg:p-8">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#6E1D32]">
              <Award className="h-4 w-4" />
              <span>Certifications &amp; Communities</span>
            </div>
            <div className="mt-4 divide-y divide-[#E6D5D5]">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="py-3.5 first:pt-1 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-serif text-lg font-medium text-[#2B2121]">
                      {cert.title}
                    </h4>
                    <span className="text-xs text-[#6E1D32]">{cert.issuer}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#5C4949]">{cert.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Code, Sparkles, Compass, GraduationCap, ShieldCheck, Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const About: React.FC = () => {
  const stats = [
    { label: 'Projects', value: String(portfolioData.projects.length) },
    { label: 'Technologies', value: String(portfolioData.skills.length) },
    { label: 'Training Hours', value: '210' },
  ];

  const { availability, featureCards, focusBanner } = portfolioData.personal;

  return (
    <section
      id="about"
      className="py-24 px-6 sm:px-10 lg:px-16 bg-[#f8f9fa] border-b border-gray-200/70"
    >
      <div className="max-w-6xl mx-auto">
        {/* Eyebrow Label */}
        <div className="mb-3">
          <span className="text-xs font-sans uppercase tracking-[0.08em] text-gray-500 font-semibold">
            ABOUT ME
          </span>
        </div>

        {/* Two-tone Section Heading */}
        <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-neutral-900 mb-12">
          Turning ideas into <span className="text-gray-400">digital experiences.</span>
        </h2>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Narrative, Stats & Availability */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <p className="font-serif text-base sm:text-lg text-gray-600 font-light leading-relaxed">
              {portfolioData.personal.aboutP1}
            </p>

            <p className="font-serif text-sm sm:text-base text-gray-500 font-light leading-relaxed">
              {portfolioData.personal.aboutP2}
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 pt-6 mt-2 border-t border-gray-200">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="spec-card p-5 text-center flex flex-col justify-center items-center"
                >
                  <span className="font-serif font-bold text-2xl sm:text-3xl text-neutral-900 mb-1">
                    {stat.value}
                  </span>
                  <span className="text-xs font-serif font-light text-gray-500 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Scannable Personal & Availability Info */}
            <div className="spec-card p-5 space-y-3">
              <div className="flex items-start gap-3 text-xs sm:text-sm">
                <GraduationCap className="w-4 h-4 text-neutral-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-sans font-semibold text-neutral-900">Education: </span>
                  <span className="font-serif text-gray-600 font-light">{availability.education}</span>
                </div>
              </div>
              <div className="flex items-start gap-3 text-xs sm:text-sm">
                <ShieldCheck className="w-4 h-4 text-neutral-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-sans font-semibold text-neutral-900">Military service: </span>
                  <span className="font-serif text-gray-600 font-light">{availability.militaryService}</span>
                </div>
              </div>
              <div className="flex items-start gap-3 text-xs sm:text-sm">
                <Briefcase className="w-4 h-4 text-neutral-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-sans font-semibold text-neutral-900">Open to: </span>
                  <span className="font-serif text-gray-600 font-light">{availability.openTo}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 2 Small Spec Cards + Wide Black Card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Small Card 1 */}
            <div className="spec-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center shrink-0">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-neutral-900 mb-1">
                  {featureCards[0].title}
                </h3>
                <p className="font-serif text-xs text-gray-500 font-light leading-relaxed">
                  {featureCards[0].desc}
                </p>
              </div>
            </div>

            {/* Small Card 2 */}
            <div className="spec-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-neutral-900 mb-1">
                  {featureCards[1].title}
                </h3>
                <p className="font-serif text-xs text-gray-500 font-light leading-relaxed">
                  {featureCards[1].desc}
                </p>
              </div>
            </div>

            {/* Wide Black Card */}
            <div className="spec-card-dark p-6 sm:p-7 flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-3">
                <Compass className="w-4 h-4 text-gray-400" />
                <span className="text-[11px] font-sans uppercase tracking-[0.08em] text-gray-400">
                  {focusBanner.eyebrow}
                </span>
              </div>
              <p className="font-serif font-bold text-lg sm:text-xl text-white leading-snug">
                {focusBanner.heading}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

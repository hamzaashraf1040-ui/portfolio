import React, { useState } from 'react';
import { 
  SiAngular, 
  SiTypescript, 
  SiJavascript, 
  SiBootstrap, 
  SiHtml5, 
  SiCss, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiGit, 
  SiGithub, 
  SiPostman,
  SiVite,
  SiMongoose
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap: Record<string, { icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; brandColor: string }> = {
  SiAngular: { icon: SiAngular, brandColor: '#DD0031' },
  SiTypescript: { icon: SiTypescript, brandColor: '#3178C6' },
  SiJavascript: { icon: SiJavascript, brandColor: '#F7DF1E' },
  SiBootstrap: { icon: SiBootstrap, brandColor: '#7952B3' },
  SiHtml5: { icon: SiHtml5, brandColor: '#E34F26' },
  SiCss: { icon: SiCss, brandColor: '#1572B6' },
  SiNodedotjs: { icon: SiNodedotjs, brandColor: '#5FA04E' },
  SiExpress: { icon: SiExpress, brandColor: '#000000' },
  TbApi: { icon: TbApi, brandColor: '#2563EB' },
  SiMongodb: { icon: SiMongodb, brandColor: '#47A248' },
  SiMongoose: { icon: SiMongoose, brandColor: '#880000' },
  SiGit: { icon: SiGit, brandColor: '#F05032' },
  SiGithub: { icon: SiGithub, brandColor: '#181717' },
  SiPostman: { icon: SiPostman, brandColor: '#FF6C37' },
  SiVite: { icon: SiVite, brandColor: '#646CFF' },
};

export const Skills: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

  const filteredSkills = filter === 'All' 
    ? portfolioData.skills 
    : portfolioData.skills.filter(s => s.category === filter);

  return (
    <section
      id="skills"
      className="py-24 px-6 sm:px-10 lg:px-16 bg-white border-b border-gray-200/70"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-sans uppercase tracking-[0.08em] text-gray-500 font-semibold block mb-3">
              MY SKILLS
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.02em] text-neutral-900 leading-tight mb-4">
              Tools I use to <span className="text-gray-400">build.</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-gray-500 font-normal leading-relaxed max-w-xl">
              A collection of technologies and tools I use to create responsive, modern and user-friendly web applications across the full stack.
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-xs font-mono px-3.5 py-1.5 rounded-full transition-all border ${
                  filter === cat
                    ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm'
                    : 'bg-gray-100 text-gray-600 border-gray-200/60 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column / 4-Column Grid of Tech Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 mb-14">
          {filteredSkills.map((tech, idx) => {
            const mapped = iconMap[tech.iconName] || { icon: TbApi, brandColor: '#2563EB' };
            const IconComp = mapped.icon;
            return (
              <div
                key={idx}
                className="spec-card p-5 sm:p-6 flex flex-col justify-between group cursor-default"
              >
                {/* Top Row: Tech Logo */}
                <div className="flex items-start justify-between mb-4">
                  <div className="skill-icon w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center p-2.5 transition-transform group-hover:scale-110 shadow-xs">
                    <IconComp className="w-full h-full" style={{ color: mapped.brandColor }} />
                  </div>
                </div>

                {/* Bottom Row: Name + Small Descriptor */}
                <div>
                  <h3 className="font-heading font-semibold text-base sm:text-lg text-neutral-900 group-hover:text-black transition-colors leading-tight mb-1">
                    {tech.name}
                  </h3>
                  <p className="font-body text-xs text-gray-500 font-normal">
                    {tech.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Black Full-Width Banner Below */}
        <div className="spec-card-dark p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-sans uppercase tracking-[0.08em] text-gray-400 block mb-1">
                ALWAYS LEARNING
              </span>
              <p className="font-serif font-bold text-lg sm:text-2xl text-white">
                Exploring new technologies and improving every day.
              </p>
            </div>
          </div>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-gray-200 transition-colors shrink-0"
          >
            <span>See Them In Action</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

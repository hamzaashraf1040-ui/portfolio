import React from 'react';
import { Mail, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Training & Internships' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-[#080c14] text-gray-300 border-t border-white/10 pt-20 pb-12 px-6 sm:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Three Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/[0.07]">

          {/* Column 1: Brand & Bio & Socials */}
          <div className="md:col-span-5 flex flex-col gap-6">
            {/* Logo */}
            <div className="flex items-baseline gap-0.5">
              <span className="font-heading text-3xl font-semibold text-white tracking-tight">
                {portfolioData.personal.name.split(' ')[0]}
              </span>
              <span className="font-heading font-semibold text-3xl text-gray-400 tracking-wide">
                .dev
              </span>
            </div>

            {/* Bio */}
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Full-Stack Developer building modern, scalable web apps with Angular, Node.js, Express & MongoDB.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-auto">
              <a
                href={portfolioData.personal.socials.github}
                target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/10 hover:border-white/25 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                aria-label="GitHub"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.personal.socials.linkedin}
                target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/10 hover:border-white/25 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="w-4 h-4" style={{ color: '#0A66C2' }} />
              </a>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/10 hover:border-white/25 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-gray-400 mb-5">
              Navigation
            </p>
            <ul className="space-y-3">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="font-heading font-semibold text-sm text-gray-400 hover:text-white transition-colors focus:outline-none group flex items-center gap-1.5"
                  >
                    <span className="w-3 h-px bg-gray-600 group-hover:w-5 group-hover:bg-white transition-all duration-200" />
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Let's Connect */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-gray-400 mb-5">
              Let's Connect
            </p>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Have a project in mind or want to work together? Feel free to reach out.
            </p>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="group inline-flex items-center gap-2 text-sm text-white hover:text-gray-300 transition-colors"
            >
              <span className="border-b border-white/20 group-hover:border-white/50 transition-colors pb-px">
                {portfolioData.personal.email}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-gray-600">
          <span>© {new Date().getFullYear()} {portfolioData.personal.name}. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

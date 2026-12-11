import React, { useState } from 'react';
import { Award, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { portfolioData, Certification } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <section
      id="certifications"
      className="py-24 px-6 sm:px-10 lg:px-16 bg-white border-b border-gray-200/70"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-14">

          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-28">
            <span className="text-xs font-sans uppercase tracking-[0.08em] text-gray-400 font-semibold mb-3">
              Certifications
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.02em] text-neutral-900 leading-tight mb-4">
              Learning that <span className="text-gray-400">builds.</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-gray-500 font-normal leading-relaxed max-w-sm mb-6">
              Professional training and accredited certifications that support my full-stack, back-end development, and modern engineering practices.
            </p>
            {/* Divider */}
            <div className="w-10 h-0.5 bg-gray-300 rounded-full" />
          </div>

          {/* Right Column: Dynamic Grid of Cards */}
          <div className="lg:col-span-7">
            <div
              className={`grid gap-4 ${
                portfolioData.certifications.length === 1
                  ? 'grid-cols-1 max-w-md mx-auto lg:mx-0'
                  : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              {portfolioData.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col justify-between group hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer"
                  onClick={() => setSelectedCert(cert)}
                >
                  {/* Top: Icon + Year */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-neutral-900 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-gray-100 text-gray-500 border border-gray-200">
                      {cert.year}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-sm text-neutral-900 mb-1 leading-snug">
                      {cert.title}
                    </h3>
                    <p className="font-body text-xs text-gray-400 mb-2">
                      {cert.issuer}
                    </p>
                    {cert.duration && (
                      <p className="text-[11px] font-body text-gray-500 mb-1">
                        {cert.duration}
                      </p>
                    )}
                    {cert.verificationCode && (
                      <p className="text-[11px] font-body text-gray-400 mb-4">
                        Verification code: {cert.verificationCode}
                      </p>
                    )}
                  </div>

                  {/* Footer */}
                  {cert.credentialUrl && (
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-xs font-heading text-neutral-700 font-semibold group-hover:text-black transition-colors">
                        View Certificate
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Black Banner */}
        <div className="rounded-2xl bg-neutral-900 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-sans uppercase tracking-[0.12em] text-gray-400 block mb-2">
              Always learning
            </span>
            <p className="font-serif font-bold text-xl sm:text-2xl text-white leading-snug">
              Continuously developing my skills through practical training and real-world projects.
            </p>
          </div>
          <div className="shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-gray-100 transition-colors"
            >
              <span>Work with me</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Certificate Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl p-7 shadow-2xl border border-gray-100 relative animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-black p-1 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-neutral-900 flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xs font-sans uppercase tracking-[0.08em] text-gray-400">
                  {selectedCert.year} · Verified
                </span>
                <h3 className="font-serif font-bold text-lg text-neutral-900 leading-tight">
                  {selectedCert.title}
                </h3>
              </div>
            </div>

            <div className="py-2 mb-4">
              <p className="text-xs font-mono text-gray-500 mb-1">
                ISSUED BY: <span className="text-neutral-900 font-semibold">{selectedCert.issuer}</span>
              </p>
              {selectedCert.duration && (
                <p className="text-xs font-mono text-gray-500 mb-1">
                  DURATION: <span className="text-neutral-900 font-semibold">{selectedCert.duration}</span>
                </p>
              )}
              {selectedCert.verificationCode && (
                <p className="text-xs font-mono text-gray-500 mb-2">
                  VERIFICATION CODE: <span className="text-neutral-900 font-semibold">{selectedCert.verificationCode}</span>
                </p>
              )}
              <p className="font-serif text-sm text-gray-600 font-light leading-relaxed mb-4">
                {selectedCert.description}
              </p>
              <h4 className="text-xs font-mono uppercase text-gray-400 tracking-wider mb-2">
                Core Competencies:
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedCert.skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 text-xs font-mono px-3 py-1 rounded-full bg-gray-100 text-gray-700"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-mono">Official Certification Record</span>
              {selectedCert.credentialUrl && (
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-900 text-white text-xs font-medium hover:bg-black transition-colors"
                >
                  <span>Visit Issuer</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};


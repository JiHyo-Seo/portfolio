import React from 'react';
import { Award, Building2, Copy, Check, Printer } from 'lucide-react';
import { PROFILE_DATA } from '../data/resumeData';

interface HeroSectionProps {
  onOpenContact?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopySummary = async () => {
    const text = '서지효 (Seo Ji-hyo) | Backend Engineer | IT 근무경력 (2021.11.01 ~ 2026.10.31 (5년))';
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="top" className="pt-12 sm:pt-16 pb-10">
      <div className="max-w-[920px] mx-auto px-5 sm:px-6">
        {/* Top Profile Header Block */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
          {/* Cobalt Blue Monogram Avatar matching reference image */}
          <div
            className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl bg-[#1B72BD] text-[#FFFFFF] flex items-center justify-center shrink-0 border-2 border-[#329CE0]/40 shadow-xs"
            aria-hidden="true"
          >
            <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
              SJ
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline gap-2.5 mb-1">
              <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#292928]">
                {PROFILE_DATA.nameKo}
              </h1>
              <span className="text-[15px] text-[#7A7872] font-medium">
                ({PROFILE_DATA.nameEn})
              </span>
            </div>

            <p className="text-[14.5px] sm:text-[15px] font-semibold text-[#1B72BD] mb-3">
              Backend Engineer
            </p>

            {/* Unboxed Metadata */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-[#5A5955]">
              <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                <Building2 className="w-3.5 h-3.5 text-[#1B72BD]" aria-hidden="true" />
                <span>{PROFILE_DATA.totalCareerSpan}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#1B72BD]" aria-hidden="true" />
                <span>
                  {PROFILE_DATA.certification.name} ({PROFILE_DATA.certification.acquiredDate})
                </span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-3.5 text-[12.5px] no-print">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 text-[#1B72BD] hover:underline underline-offset-4 font-medium cursor-pointer"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copied ? '프로필 요약 복사됨' : '프로필 요약 복사'}</span>
              </button>
              <span className="text-[#D8D6CC]" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={() => (onOpenContact ? onOpenContact() : window.print())}
                className="inline-flex items-center gap-1.5 text-[#5A5955] hover:text-[#292928] font-medium cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>이력서 PDF 인쇄 / 전체 요약</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

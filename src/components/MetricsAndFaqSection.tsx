import React from 'react';
import { PROFILE_DATA } from '../data/resumeData';

export const MetricsAndFaqSection: React.FC = () => {
  return (
    <section id="certification" className="py-10 sm:py-12">
      <div className="max-w-[920px] mx-auto px-5 sm:px-6">
        <div className="pb-2.5 mb-6 border-b border-[#1B72BD]">
          <h2 className="text-[13px] font-bold tracking-[0.08em] uppercase text-[#1B72BD]">
            CERTIFICATION
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
          <div className="md:col-span-3 font-mono-tabular text-[13px] font-semibold text-[#1B72BD]">
            {PROFILE_DATA.certification.acquiredDate}
          </div>
          <div className="md:col-span-9">
            <div className="text-[15px] font-bold text-[#292928]">
              {PROFILE_DATA.certification.name}
            </div>
            <div className="text-[13px] text-[#5A5955] mt-0.5">
              국가기술자격 취득 · 한국산업인력공단
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { SKILL_GROUPS } from '../data/resumeData';

export const SkillsInventorySection: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const totalSkillsCount = SKILL_GROUPS.reduce((acc, g) => acc + g.skills.length, 0);

  const visibleGroups =
    selectedGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedGroup);

  return (
    <section id="skills" className="py-10 sm:py-12">
      <div className="max-w-[920px] mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5 mb-5 border-b border-[#1B72BD]">
          <h2 className="text-[13px] font-bold tracking-[0.08em] uppercase text-[#1B72BD]">
            SKILL
          </h2>
          <span className="text-xs font-mono-tabular text-[#5A5955]">
            총 {totalSkillsCount}개 실무 기술
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-[#ECEAE0] rounded-lg border border-[#D8D6CC] mb-7 w-fit no-print"
          role="tablist"
          aria-label="보유 역량 카테고리 필터"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedGroup === 'all'}
            onClick={() => setSelectedGroup('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedGroup === 'all'
                ? 'bg-[#1B72BD] text-[#FFFFFF] shadow-xs'
                : 'text-[#5A5955] hover:text-[#292928]'
            }`}
          >
            전체 ({totalSkillsCount})
          </button>
          {SKILL_GROUPS.map((group) => {
            const isSelected = selectedGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedGroup(group.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1B72BD] text-[#FFFFFF] shadow-xs'
                    : 'text-[#5A5955] hover:text-[#292928]'
                }`}
              >
                {group.label} ({group.skills.length})
              </button>
            );
          })}
        </div>

        {/* Clean Resume-Style Category Rows */}
        <div className="divide-y divide-[#D8D6CC]">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              data-pdf-skill-row
              className="py-5 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
            >
              {/* Left Category Column */}
              <div className="md:col-span-4 pt-1">
                <div className="text-[13.5px] font-bold font-mono-tabular tracking-[0.02em] text-[#1B72BD]">
                  {group.enLabel}
                </div>
                <div className="text-[12.5px] font-medium text-[#5A5955] mt-0.5">
                  {group.label}
                </div>
              </div>

              {/* Right Skills List */}
              <div className="md:col-span-8">
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-md bg-[#FFFFFF] border border-[#D8D6CC] px-3 py-1.5 text-[13px] font-semibold text-[#292928]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {group.details.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {group.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-[13px] leading-[1.6] text-[#3B3B38]"
                      >
                        <span
                          className="mt-[8px] w-1.5 h-1.5 rounded-full bg-[#1B72BD] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

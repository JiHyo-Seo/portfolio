import React from 'react';
import { CAPABILITIES } from '../data/resumeData';

export const ProfileBento: React.FC = () => {
  return (
    <section id="introduce" className="py-10 sm:py-12">
      <div className="max-w-[920px] mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="pb-2.5 mb-6 border-b border-[#1B72BD]">
          <h2 className="text-[13px] font-bold tracking-[0.08em] uppercase text-[#1B72BD]">
            INTRODUCE
          </h2>
        </div>

        {/* Left-Right Resume Grid: Label Column + Scannable Prose */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-9">
          <div className="md:col-span-3">
            <div className="text-[13px] font-semibold text-[#292928]">소개 및 강점</div>
          </div>

          <div className="md:col-span-9 space-y-4 text-[14.5px] leading-[1.78] text-[#3B3B38]">
            <p>
              <strong className="font-semibold text-[#1B72BD]">약 5년간</strong> 다양한 SI 프로젝트에서 백엔드 개발을 해왔습니다. 고객사의 요구사항을 분석하고, 비즈니스 로직 설계부터 데이터 처리, API 연동까지 서비스 구현에 필요한 전반적인 업무를 경험했습니다. 또한 소규모 프로젝트의 리더 역할을 맡아 업무 범위와 일정을 조율하고, 개발 진행 상황을 관리하며 프로젝트가 원활하게 진행될 수 있도록 이끈 경험이 있습니다.
            </p>
            <p>
              회원 및 인증, 포인트·쿠폰, CMS 등 다양한 비즈니스 영역의 기능을 개발했습니다. <strong className="font-semibold text-[#292928]">Java와 Spring Boot</strong>를 기반으로 비즈니스 요구사항에 따른 기능 구현과 외부 서비스 API 연동을 경험했으며, 특히 <strong className="font-semibold text-[#292928]">AOP와 MDC를 활용한 공통 로그 추적 체계</strong>를 구축하는 등 서비스의 유지보수성과 운영 효율성을 고려한 개발을 지향해 왔습니다.
            </p>
            <p>
              개발은 단순히 요구사항을 구현하는 데 그치지 않고, 문제의 본질과 서비스의 목적을 정확하게 이해하며 더 나은 해결 방법을 찾아가는 과정이라고 생각합니다. 단순한 기능 구현이나 기술 습득에 머무르지 않고, 데이터의 정합성, 코드의 유지보수성, 서비스의 확장성까지 고려하며 끊임없이 고민하고 성장하는 개발자가 되고자 합니다.
            </p>
          </div>
        </div>

        {/* 4 Core Strength Cards (Warm Greige, Cobalt Blue, Dark Charcoal alternating harmony from reference) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {CAPABILITIES.map((cap, idx) => {
            const isBlue = idx === 1;
            const isDark = idx === 3;
            return (
              <div
                key={cap.id}
                className={`rounded-xl p-4 flex flex-col justify-between border ${
                  isBlue
                    ? 'bg-[#1B72BD] border-[#1B72BD] text-[#FFFFFF]'
                    : isDark
                    ? 'bg-[#2C2C2A] border-[#2C2C2A] text-[#FAF9F2]'
                    : 'bg-[#ECEAE0] border-[#D8D6CC] text-[#292928]'
                }`}
              >
                <div>
                  <div
                    className={`text-[11px] font-mono-tabular mb-1 ${
                      isBlue
                        ? 'text-white/75'
                        : isDark
                        ? 'text-[#329CE0]'
                        : 'text-[#1B72BD]'
                    }`}
                  >
                    {cap.index}
                  </div>
                  <h3 className="text-[14px] font-bold leading-snug mb-2">
                    {cap.title}
                  </h3>
                  <p
                    className={`text-[12.5px] leading-[1.6] mb-3 ${
                      isBlue
                        ? 'text-white/90'
                        : isDark
                        ? 'text-[#FAF9F2]/80'
                        : 'text-[#5A5955]'
                    }`}
                  >
                    {cap.description}
                  </p>
                </div>

                <div
                  className={`pt-2.5 border-t text-[11.5px] leading-relaxed ${
                    isBlue
                      ? 'border-white/20 text-white/90'
                      : isDark
                      ? 'border-white/15 text-[#FAF9F2]/80'
                      : 'border-[#D8D6CC] text-[#3B3B38]'
                  }`}
                >
                  {cap.highlights.join(' · ')}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

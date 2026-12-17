import React from 'react';
import { ArrowUp, Check, Copy, Download, Loader2 } from 'lucide-react';
import { PROFILE_DATA } from '../data/resumeData';
import { exportPortfolioPdf } from '../utils/exportPdf';

interface FooterSectionProps {
  onOpenContact: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenContact }) => {
  const [exporting, setExporting] = React.useState(false);

  const handleDownloadPdf = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      await exportPortfolioPdf();
    } finally {
      setExporting(false);
    }
  };

  return (
    <footer className="py-12 border-t border-[#D8D6CC] bg-[#ECEAE0]/45 mt-8">
      <div className="max-w-[920px] mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#5A5955]">
        <div className="font-mono-tabular text-[#292928]">
          © 2026 {PROFILE_DATA.nameKo} ({PROFILE_DATA.nameEn}) · Backend Engineer
        </div>

        <div className="flex items-center gap-4 no-print">
          <button
            type="button"
            onClick={onOpenContact}
            className="hover:text-[#1B72BD] transition-colors cursor-pointer"
          >
            이력 요약 복사
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={exporting}
            className="hover:text-[#1B72BD] transition-colors cursor-pointer disabled:opacity-60"
          >
            {exporting ? 'PDF 생성 중...' : 'PDF 저장'}
          </button>
          <span aria-hidden="true">·</span>
          <a href="#top" className="hover:text-[#1B72BD] transition-colors">
            맨 위로 ↑
          </a>
        </div>
      </div>

      {/* Floating Print / Top Utility Buttons */}
      <div className="fixed bottom-5 right-5 z-30 hidden sm:flex flex-col gap-2 no-print">
        <button
          type="button"
          onClick={handleDownloadPdf}
          disabled={exporting}
          title="PDF 파일 저장"
          aria-label="포트폴리오 PDF 파일 저장"
          className="w-9 h-9 rounded-full bg-[#2C2C2A] text-[#FAF9F2] shadow-sm flex items-center justify-center hover:bg-[#1B72BD] transition-colors cursor-pointer disabled:opacity-60"
        >
          {exporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
        </button>
        <a
          href="#top"
          title="맨 위로 이동"
          aria-label="페이지 맨 위로 이동"
          className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-[#D8D6CC] shadow-sm flex items-center justify-center text-[#292928] hover:text-[#1B72BD] hover:border-[#1B72BD] transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </a>
      </div>
    </footer>
  );
};

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = React.useState(false);
  const [exporting, setExporting] = React.useState(false);
  const [exported, setExported] = React.useState(false);

  if (!isOpen) return null;

  const summaryText = `[서지효 백엔드 개발자 이력 요약]\n- 성명: 서지효 (Seo Ji-hyo)\n- 직무: Backend Engineer\n- 경력: 2021.11.01 ~ 2026.10.31 (IT 근무경력 5년)\n- 자격증: 정보처리기사 (2025.06.13)\n- 핵심기술: Java, JavaScript, SQL, Spring Boot, Spring Security, JPA, JWT, AOP, WebClient\n- 주요 프로젝트: 신라호텔, 남양유업, BW_Cms, 현대 오일뱅크 EV&U, BW_Membership, HL 만도 카믈리에, 조선호텔 캐치테이블, 인터파크 복지몰, 제주패스`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      await exportPortfolioPdf();
      setExported(true);
      setTimeout(() => setExported(false), 2500);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292928]/50 backdrop-blur-xs no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl bg-[#FAF9F2] border border-[#D8D6CC] p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D8D6CC]">
          <div>
            <div className="text-[11px] font-mono-tabular tracking-wider text-[#1B72BD] mb-1">
              RESUME SUMMARY
            </div>
            <h3 id="contact-modal-title" className="text-lg font-bold text-[#292928]">
              서지효 · 백엔드 개발자 이력 요약
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded-md bg-[#FFFFFF] border border-[#D8D6CC] text-xs font-medium text-[#292928] hover:bg-[#ECEAE0] cursor-pointer"
          >
            닫기
          </button>
        </div>

        <div className="py-5 space-y-4">
          <div className="rounded-lg bg-[#FFFFFF] border border-[#D8D6CC] p-4 text-xs leading-relaxed text-[#3B3B38] whitespace-pre-line font-mono-tabular">
            {summaryText}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D8D6CC] text-[#292928] text-xs font-medium hover:bg-[#ECEAE0] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#1B72BD]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? '복사 완료' : '요약 복사'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={exporting}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#1B72BD] text-[#FFFFFF] text-xs font-medium hover:bg-[#329CE0] transition-colors cursor-pointer disabled:opacity-60"
            >
              {exporting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : exported ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{exporting ? '생성 중...' : exported ? '저장 완료' : 'PDF 파일 저장'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

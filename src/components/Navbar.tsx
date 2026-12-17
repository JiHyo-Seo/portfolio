import React, { useState, useEffect } from 'react';

const TOC_ITEMS = [
  { id: 'introduce', label: 'INTRODUCE' },
  { id: 'projects', label: 'PROJECT' },
  { id: 'skills', label: 'SKILL' },
  { id: 'certification', label: 'CERTIFICATION' },
];

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('introduce');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    TOC_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2 no-print"
      aria-label="섹션 바로가기"
    >
      {TOC_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`text-[10.5px] font-mono-tabular tracking-wider transition-colors ${
              isActive
                ? 'text-[#1B72BD] font-semibold'
                : 'text-[#9B9991] hover:text-[#292928]'
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </aside>
  );
};

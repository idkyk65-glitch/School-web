import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'top', label: 'Overview' },
  { id: 'about', label: 'About School' },
  { id: 'programs', label: 'CBSE Wings' },
  { id: 'documents', label: 'CBSE Info' },
  { id: 'virtual-tour', label: 'Virtual Tour' },
  { id: 'campus', label: 'Campus Film' },
  { id: 'director', label: 'Leadership' },
  { id: 'enquiry-form', label: 'Enquire' },
];

export function SectionRail() {
  const [activeId, setActiveId] = useState<string>('top');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Page section quick jump"
      className="hidden min-[1420px]:flex group/rail fixed right-2.5 bottom-6 z-30 flex-col items-end gap-1 rounded-2xl bg-[#FFFFFF]/96 border border-[#D4AF37]/50 p-2 shadow-sm transition-shadow duration-150 hover:shadow-md"
    >
      {SECTIONS.map((section, idx) => {
        const isActive = activeId === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            title={section.label}
            className={`group/item flex items-center justify-end gap-2 px-1.5 py-1 rounded-lg text-[11px] font-mono tracking-wider uppercase transition-all duration-150 ${
              isActive
                ? 'bg-[#0B1D42] text-[#FACC15] font-semibold'
                : 'text-[#3B4F7A] hover:bg-[#F4F7FF] hover:text-[#1649B8]'
            }`}
          >
            <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 group-hover/rail:max-w-[96px] group-hover/rail:opacity-100 group-focus-within/rail:max-w-[96px] group-focus-within/rail:opacity-100 transition-all duration-200">
              {section.label}
            </span>
            <span
              className={`tabular-nums text-[10px] leading-none ${
                isActive
                  ? 'text-[#FACC15]'
                  : 'text-[#3B4F7A]/75 group-hover/item:text-[#1649B8]'
              }`}
            >
              0{idx + 1}
            </span>
          </a>
        );
      })}
    </nav>
  );
}

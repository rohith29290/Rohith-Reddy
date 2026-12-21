const ITEMS = [
  'React.js',
  'Node.js',
  'Express.js',
  'Python',
  'Java',
  'JavaScript',
  'Tailwind CSS',
  'Google Gemini API',
  'Generative AI',
  'Google AI Studio',
];

export function MarqueeRibbon() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-label="Core technologies ribbon"
      className="overflow-hidden border-b border-white/[0.08] bg-[#0c0c0c] py-4 select-none"
    >
      <div className="marquee-track flex items-center gap-8 text-xs font-medium tracking-wide text-[#A1A1AA]">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
            <span className="transition-colors hover:text-[#F5F5F5]">{item}</span>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

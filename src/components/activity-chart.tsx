export function ActivityChart() {
  return (
    <div className="mt-5 flex h-40 gap-3">
      <div className="flex flex-col justify-between pb-5 text-xs text-slate-400"><span>1.6k</span><span>1.2k</span><span>800</span><span>400</span><span>0</span></div>
      <div className="relative min-w-0 flex-1">
        <div className="absolute inset-0 bottom-5 flex flex-col justify-between">{Array.from({ length: 5 }, (_, i) => <i className="border-t border-dashed border-slate-100" key={i} />)}</div>
        <svg viewBox="0 0 522 130" preserveAspectRatio="none" role="img" aria-label="Verification requests trend upward this week" className="absolute inset-x-0 top-0 h-[calc(100%-20px)] w-full overflow-visible">
          <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#167c78" stopOpacity=".17" /><stop offset="1" stopColor="#167c78" stopOpacity="0" /></linearGradient></defs>
          <polygon points="0,130 0,101 58,88 116,94 174,60 232,70 290,42 348,55 406,29 464,39 522,12 522,130" fill="url(#chartFill)" />
          <polyline points="0,101 58,88 116,94 174,60 232,70 290,42 348,55 406,29 464,39 522,12" fill="none" stroke="#167c78" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="0,118 58,108 116,114 174,92 232,98 290,74 348,81 406,64 464,72 522,56" fill="none" stroke="#d88a32" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 flex justify-between text-xs text-slate-400"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
      </div>
    </div>
  );
}

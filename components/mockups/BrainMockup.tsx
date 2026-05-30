export default function BrainMockup() {
  return (
    <div className="w-full max-w-md bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col gap-2.5 text-[11px]">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-1">
              <path d="M9 3a3 3 0 0 0-3 3v0a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3v0a3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3Z" />
              <path d="M15 3a3 3 0 0 1 3 3v0a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3v0a3 3 0 0 1-3 3h0a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z" />
            </svg>
          </div>
          <div className="text-text-1/80 font-medium">BigBrain · Ops</div>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-soft" />
          <span className="text-[9px] font-mono text-text-1/50">RAG · 1.2k docs</span>
        </div>
      </div>

      {/* User question (Thai) */}
      <div className="self-end max-w-[85%] bg-accent text-text-1 px-3 py-2 rounded-2xl rounded-br-sm">
        วันนี้ผมมีงานอะไรบ้าง
      </div>

      {/* AI response with tool call preview */}
      <div className="self-start max-w-[90%] bg-white/10 text-text-1/90 px-3 py-2 rounded-2xl rounded-bl-sm">
        3 tasks open · 1 due today
      </div>

      {/* Mini task cards */}
      <div className="self-start w-[90%] space-y-1.5 pl-1">
        <div className="bg-white/[0.06] border border-white/10 rounded-lg px-2.5 py-1.5 flex items-center justify-between">
          <span className="text-text-1/90 truncate">ตรวจสอบ Log Web-01</span>
          <span className="text-[9px] font-mono text-red-400/90 ml-2 flex-shrink-0">DUE TODAY</span>
        </div>
        <div className="bg-white/[0.06] border border-white/10 rounded-lg px-2.5 py-1.5 flex items-center justify-between">
          <span className="text-text-1/90 truncate">Grafana CPU dashboard fix</span>
          <span className="text-[9px] font-mono text-text-1/40 ml-2 flex-shrink-0">IN PROGRESS</span>
        </div>
      </div>

      {/* Tool confirmation chip */}
      <div className="self-start w-[88%] bg-accent/10 border border-accent/30 rounded-lg px-2.5 py-1.5 flex items-center gap-2 text-[10px]">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent flex-shrink-0">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <span className="text-text-1/80">Confirm before write · tool: <span className="font-mono text-accent">create_task</span></span>
      </div>
    </div>
  )
}

const STATUS_STYLES = {
  open: {
    container: 'bg-[#22C55E]/12 border-[#22C55E]/30 text-[#4ADE80]',
    dot: 'bg-[#22C55E]',
  },
  break: {
    container: 'bg-[#F59E0B]/12 border-[#F59E0B]/30 text-[#FBBF24]',
    dot: 'bg-[#F59E0B]',
  },
  closed: {
    container: 'bg-[#EF4444]/12 border-[#EF4444]/30 text-[#F87171]',
    dot: 'bg-[#EF4444]',
  },
};

export function WorkshopStatusBadge({ status = 'open', label }) {
  const current = STATUS_STYLES[status] ?? STATUS_STYLES.closed;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2 rounded-[6px] border px-3 py-1.5 text-[13px] font-semibold leading-none transition-colors duration-150 ${current.container}`}
    >
      <span className={`h-2 w-2 shrink-0 rounded-full ${current.dot}`} />
      <span className="truncate">{label}</span>
    </div>
  );
}
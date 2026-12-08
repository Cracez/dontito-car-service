export function VehicleTypeTab({
  label,
  icon: Icon,
  isSelected = false,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      className={`group flex items-center justify-center gap-2.5 rounded-[10px] border px-4 py-3 text-[14px] font-semibold transition-all duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926] ${
        isSelected
          ? 'border-[#E63926] bg-[#E63926] text-[#F8FAFC] shadow-[0_8px_24px_-6px_rgba(230,57,38,0.45)]'
          : 'border-[#2A313D] bg-[#161A20] text-[#94A3B8] hover:border-[#3B4454] hover:bg-[#1F242D] hover:text-[#F8FAFC]'
      }`}
    >
      {Icon && (
        <Icon
          className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
            isSelected ? 'scale-105 text-[#F8FAFC]' : 'text-[#94A3B8] group-hover:text-[#F8FAFC]'
          }`}
          strokeWidth={2}
        />
      )}
      <span>{label}</span>
    </button>
  );
}
import { Check } from 'lucide-react';

export function ServiceItemCard({
  title,
  description,
  icon: Icon,
  supportedVehicles = [],
  isSelected = false,
  onToggle,
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isSelected}
      className={`group relative flex h-full w-full flex-col justify-between rounded-[14px] border p-5 text-left transition-all duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926] ${
        isSelected
          ? 'border-2 border-[#E63926] bg-[#E63926]/[0.08] p-[19px]'
          : 'border-[#2A313D] bg-[#161A20] hover:-translate-y-0.5 hover:border-[#3B4454] hover:bg-[#1F242D]'
      }`}
    >
      <div>
        {/* Fila superior: Ícono técnico + Check de selección */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-[10px] border transition-colors duration-150 ${
              isSelected
                ? 'border-[#E63926]/40 bg-[#E63926] text-[#F8FAFC]'
                : 'border-[#2A313D] bg-[#1F242D] text-[#F8FAFC] group-hover:border-[#E63926]/50'
            }`}
          >
            {Icon && <Icon className="h-5 w-5 text-[#F8FAFC]" strokeWidth={1.85} />}
          </div>

          <span
            className={`flex h-6 w-6 items-center justify-center rounded-[6px] border transition-colors duration-150 ${
              isSelected
                ? 'border-[#E63926] bg-[#E63926] text-[#F8FAFC]'
                : 'border-[#2A313D] bg-[#0D0F12]/60 text-transparent group-hover:border-[#64748B]'
            }`}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
          </span>
        </div>

        {/* Título y descripción */}
        <h3 className="font-display text-[24px] font-semibold uppercase leading-[1.15] tracking-wide text-[#F8FAFC]">
          {title}
        </h3>
        <p className="mt-2 text-[14px] leading-[1.55] text-[#94A3B8]">
          {description}
        </p>
      </div>

      {/* Etiqueta de cobertura al pie de la tarjeta */}
      {supportedVehicles.length > 0 && (
        <div className="mt-5 border-t border-[#2A313D]/80 pt-3 text-[12px] font-medium text-[#64748B] group-hover:text-[#94A3B8]">
          {supportedVehicles.join(' · ')}
        </div>
      )}
    </button>
  );
}
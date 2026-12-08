import { MessageSquarePlus, X } from 'lucide-react';

export function QuoteSummaryBar({
  vehicleLabel,
  selectedServices = [],
  whatsappPhone = '56987216443',
  onClear,
}) {
  if (selectedServices.length === 0) return null;

  const serviceNames = selectedServices.map((s) => s.title);
  const message = encodeURIComponent(
    `Hola Servicio Automotriz Don Tito, necesito cotizar para *${vehicleLabel}* los siguientes servicios: ${serviceNames.join(', ')}.`
  );
  const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${message}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#2A313D] bg-[#161A20]/95 px-4 py-3.5 backdrop-blur-md md:px-8">
      <div className="mx-auto flex max-w-[1216px] flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="rounded-[6px] bg-[#E63926]/15 px-2 py-0.5 text-[12px] font-bold uppercase tracking-wider text-[#F8FAFC]">
              {vehicleLabel}
            </span>
            <span className="text-[13px] font-semibold text-[#F8FAFC]">
              {selectedServices.length}{' '}
              {selectedServices.length === 1 ? 'servicio seleccionado' : 'servicios seleccionados'}
            </span>
          </div>
          <p className="mt-1 truncate text-[13px] text-[#94A3B8]">
            {serviceNames.join(' · ')}
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-end sm:self-center">
          {onClear && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#2A313D] bg-[#1F242D] px-3 py-2.5 text-[13px] font-semibold text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" />
              <span>Limpiar</span>
            </button>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#E63926] px-5 py-2.5 text-[14px] font-semibold text-[#F8FAFC] shadow-[0_8px_20px_-6px_rgba(230,57,38,0.55)] transition-colors hover:bg-[#C82D1C]"
          >
            <MessageSquarePlus className="h-4 w-4" />
            <span>Cotizar por WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
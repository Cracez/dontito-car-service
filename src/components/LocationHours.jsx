import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, WEEKLY_SCHEDULE } from '../data/workshopData';
import { WorkshopStatusBadge } from './WorkshopStatusBadge';

export function LocationHours({ scheduleStatus }) {
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    if (!copiedAddress) return undefined;
    const timeoutId = window.setTimeout(() => setCopiedAddress(false), 1500);
    return () => window.clearTimeout(timeoutId);
  }, [copiedAddress]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.location.fullAddress);
      setCopiedAddress(true);
    } catch {
      // Silencioso si el navegador bloquea el portapapeles
    }
  };

  return (
    <section
      id="ubicacion"
      className="scroll-mt-20 border-b border-[#2A313D] bg-[#0D0F12] py-14 md:py-16"
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#E63926]">
            Cómo llegar y horarios reales
          </p>
          <h2 className="font-display mt-1.5 text-[34px] font-bold uppercase leading-[1.05] tracking-wide text-[#F8FAFC] sm:text-[42px]">
            Ubicación en Ruta H66 y atención
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Tarjeta de ubicacion */}
          <div className="flex flex-col justify-between rounded-[14px] border border-[#2A313D] bg-[#161A20] p-6 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#E63926]/40 bg-[#E63926]/15 text-[#E63926]">
                  <MapPin className="h-5 w-5" />
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  aria-live="polite"
                  className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-[12px] font-semibold transition-all duration-150 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926] ${
                    copiedAddress
                      ? 'border-[#22C55E]/40 bg-[#22C55E]/12 text-[#4ADE80]'
                      : 'border-[#2A313D] bg-[#0D0F12]/60 text-[#94A3B8] hover:border-[#3B4454] hover:text-[#F8FAFC]'
                  }`}
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar dirección</span>
                    </>
                  )}
                </button>
              </div>

              <h3 className="font-display mt-4 text-[28px] font-bold uppercase leading-[1.1] tracking-wide text-[#F8FAFC]">
                {BUSINESS_INFO.location.route}
              </h3>
              <p className="mt-1 text-[15px] font-medium text-[#F8FAFC]">
                {BUSINESS_INFO.location.locality}
              </p>
              <p className="text-[14px] text-[#94A3B8]">
                {BUSINESS_INFO.location.region}
              </p>

              {/* Caja destacada de referencia */}
              <div className="mt-5 rounded-[10px] border border-[#E63926]/35 bg-[#E63926]/[0.08] p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#E63926]">
                  Punto de referencia clave
                </p>
                <p className="mt-1 text-[14px] font-semibold leading-[1.5] text-[#F8FAFC]">
                  {BUSINESS_INFO.location.reference}
                </p>
              </div>

              <div className="mt-5 border-t border-[#2A313D] pt-4">
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Teléfono y WhatsApp directo
                </p>
                <a
                  href={BUSINESS_INFO.contact.phoneHref}
                  className="mt-1.5 inline-flex items-center gap-2 text-[17px] font-bold text-[#F8FAFC] transition-colors hover:text-[#E63926]"
                >
                  <Phone className="h-4 w-4 text-[#E63926]" />
                  <span>{BUSINESS_INFO.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Botones de navegacion */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={BUSINESS_INFO.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#E63926] px-4 py-3 text-[14px] font-semibold text-[#F8FAFC] transition-all duration-150 ease-out hover:bg-[#C82D1C] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926]"
              >
                <Navigation className="h-4 w-4" />
                <span>Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={BUSINESS_INFO.location.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#2A313D] bg-[#1F242D] px-4 py-3 text-[14px] font-semibold text-[#F8FAFC] transition-all duration-150 ease-out hover:border-[#3B4454] hover:bg-[#272D38] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926]"
              >
                <Navigation className="h-4 w-4 text-[#94A3B8]" />
                <span>Abrir en Waze</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Grilla de horarios reales */}
          <div className="rounded-[14px] border border-[#2A313D] bg-[#161A20] p-6 lg:col-span-7">
            <div className="flex flex-col justify-between gap-3 border-b border-[#2A313D] pb-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  <Clock className="h-3.5 w-3.5 text-[#E63926]" />
                  <span>Hora de Chile (America/Santiago)</span>
                </div>
                <p className="mt-1 text-[14px] text-[#94A3B8]">
                  {scheduleStatus.detail}
                </p>
              </div>
              <WorkshopStatusBadge
                status={scheduleStatus.status}
                label={scheduleStatus.label}
              />
            </div>

            <div className="mt-4 divide-y divide-[#2A313D]/80">
              {WEEKLY_SCHEDULE.map((row) => {
                const isToday = row.dayIndex === scheduleStatus.dayIndex;

                return (
                  <div
                    key={row.day}
                    className={`flex flex-col justify-between gap-2 rounded-[8px] px-3 py-3 sm:flex-row sm:items-center ${
                      isToday ? 'bg-[#E63926]/[0.08]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-[15px] font-semibold ${
                          isToday ? 'text-[#F8FAFC]' : 'text-[#F8FAFC]/90'
                        }`}
                      >
                        {row.day}
                      </span>

                      {isToday && (
                        <span className="rounded-[6px] bg-[#E63926] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#F8FAFC]">
                          Hoy
                        </span>
                      )}

                      {row.note && (
                        <span className="rounded-[6px] border border-[#2A313D] bg-[#0D0F12]/70 px-2 py-0.5 text-[11px] font-medium text-[#94A3B8]">
                          {row.note}
                        </span>
                      )}
                    </div>

                    {row.isClosed ? (
                      <span className="text-[14px] font-semibold text-[#F87171]">
                        Cerrado
                      </span>
                    ) : (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-[#94A3B8] tabular-nums">
                        <span>
                          Mañana: <strong className="font-semibold text-[#F8FAFC]">{row.morning}</strong>
                        </span>
                        {row.afternoon !== '—' && (
                          <span>
                            Tarde: <strong className="font-semibold text-[#F8FAFC]">{row.afternoon}</strong>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mt-4 border-t border-[#2A313D] pt-3 text-[12px] text-[#64748B]">
              Pausa de colación de lunes a viernes: 14:00 – 15:00 hrs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

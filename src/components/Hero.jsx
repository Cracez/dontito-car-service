import {
  AlertTriangle,
  ArrowDown,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, VEHICLES, buildWhatsAppUrl } from '../data/workshopData';
import { WorkshopStatusBadge } from './WorkshopStatusBadge';

export function Hero({ scheduleStatus }) {
  const isClosed = scheduleStatus.status === 'closed';
  const secondaryWhatsAppUrl = buildWhatsAppUrl(
    isClosed
      ? 'Hola Servicio Automotriz Don Tito, dejo una consulta para cuando retomen atención.'
      : 'Hola Servicio Automotriz Don Tito, estoy en ruta cerca de El Manzano y necesito atención urgente.'
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#2A313D] bg-[#0D0F12] py-12 md:py-16 lg:py-20"
    >
      {/* Fondo sutil de alto contraste */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 15%, rgba(230, 57, 38, 0.16), transparent 45%), linear-gradient(to right, rgba(42, 49, 61, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(42, 49, 61, 0.22) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 48px 48px, 48px 48px',
        }}
      />

      <div className="relative mx-auto grid max-w-[1216px] grid-cols-1 items-center gap-8 px-5 md:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Columna principal (maximo 2 botones) */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="md:hidden">
              <WorkshopStatusBadge
                status={scheduleStatus.status}
                label={scheduleStatus.label}
              />
            </div>

            <a
              href="#ubicacion"
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#2A313D] bg-[#161A20] px-3 py-1.5 text-[12px] font-semibold text-[#F8FAFC] transition-colors duration-150 ease-out hover:border-[#E63926]/50 hover:bg-[#1F242D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E63926]" />
              <span>Ruta H66 · Km 62 · El Manzano, Las Cabras</span>
            </a>
          </div>

          <p className="mt-5 text-[13px] font-bold uppercase tracking-[0.14em] text-[#E63926] sm:text-[14px]">
            {BUSINESS_INFO.tagline}
          </p>

          <h1 className="font-display mt-2 text-[44px] font-bold uppercase leading-[0.98] tracking-wide text-[#F8FAFC] sm:text-[58px] lg:text-[66px]">
            Servicio Automotriz Don Tito
          </h1>

          <p className="mt-4 max-w-[600px] text-[16px] leading-[1.6] text-[#94A3B8] sm:text-[17px]">
            Mantención completa, neumáticos, alineación, balanceo, vulcanización,
            repuestos y accesorios para <strong className="font-semibold text-[#F8FAFC]">vehículos</strong>,{' '}
            <strong className="font-semibold text-[#F8FAFC]">camiones</strong> y{' '}
            <strong className="font-semibold text-[#F8FAFC]">maquinaria agrícola</strong>.
          </p>

          {/* Maximo 2 CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#cotizador"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#E63926] px-6 py-3.5 text-[15px] font-semibold text-[#F8FAFC] shadow-[0_10px_24px_-6px_rgba(230,57,38,0.55)] transition-all duration-150 ease-out hover:bg-[#C82D1C] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926]"
            >
              <span>Armar cotización</span>
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href={secondaryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#2A313D] bg-[#161A20] px-5 py-3.5 text-[15px] font-semibold text-[#F8FAFC] transition-all duration-150 ease-out hover:border-[#E63926]/60 hover:bg-[#1F242D] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926]"
            >
              {isClosed ? (
                <MessageCircle className="h-4 w-4 text-[#E63926]" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-[#E63926]" />
              )}
              <span>
                {isClosed
                  ? 'Dejar consulta · WhatsApp'
                  : 'Urgencia en ruta · WhatsApp'}
              </span>
            </a>
          </div>

          {scheduleStatus.status !== 'open' && (
            <p className="mt-4 inline-flex items-center gap-2 text-[13px] text-[#94A3B8]">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#E63926]" />
              <span>{scheduleStatus.detail}</span>
            </p>
          )}
        </div>

        {/* Fotografia real del equipo en escritorio (sin texto encima) */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="group relative aspect-[5/4] w-full overflow-hidden rounded-[14px] border border-[#2A313D] bg-[#161A20] transition-colors duration-200 ease-out hover:border-[#E63926]/45">
            <img
              src="/hero-equipo-taller.webp"
              alt="Equipo de mecánicos trabajando en Servicio Automotriz Don Tito"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-200 ease-out group-hover:scale-[1.015]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0F12]/55 via-transparent to-[#0D0F12]/20"
            />
          </div>
        </div>

        {/* Ficha Rapida en Ruta solo en mobile */}
        <div className="lg:hidden">
          <div className="rounded-[14px] border border-[#2A313D] bg-[#161A20] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A313D] pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E63926]">
                  Ficha rápida en ruta
                </p>
                <p className="mt-0.5 text-[14px] font-medium text-[#F8FAFC]">
                  Hora Chile · {scheduleStatus.currentTime} hrs
                </p>
              </div>
              <WorkshopStatusBadge
                status={scheduleStatus.status}
                label={scheduleStatus.label}
              />
            </div>

            <div className="mt-4 space-y-3 border-b border-[#2A313D] pb-4">
              <div className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#94A3B8]">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E63926]" />
                <span>{scheduleStatus.detail}</span>
              </div>

              <div className="flex items-start gap-2.5 rounded-[10px] border border-[#2A313D] bg-[#0D0F12]/60 px-3.5 py-2.5 text-[13px]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E63926]" />
                <div>
                  <p className="font-semibold text-[#F8FAFC]">
                    Ruta H66, Km 62 · 200 m al sur de Copec
                  </p>
                  <p className="text-[12px] text-[#94A3B8]">
                    {BUSINESS_INFO.location.locality}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                Cobertura de atención
              </p>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {VEHICLES.map((vehicle) => {
                  const Icon = vehicle.icon;
                  return (
                    <li
                      key={vehicle.id}
                      className="flex items-center gap-2.5 rounded-[8px] border border-[#2A313D]/80 bg-[#0D0F12]/45 px-3 py-2 text-[13px]"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[#E63926]" />
                      <span className="font-semibold text-[#F8FAFC]">
                        {vehicle.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#2A313D] pt-4">
              <a
                href="#ubicacion"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#2A313D] bg-[#1F242D] px-3.5 py-2.5 text-[13px] font-semibold text-[#F8FAFC] transition-all duration-150 ease-out hover:border-[#3B4454] hover:bg-[#272D38] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926]"
              >
                <Navigation className="h-4 w-4 text-[#E63926]" />
                <span>Cómo llegar</span>
              </a>

              <a
                href={BUSINESS_INFO.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#2A313D] bg-[#1F242D] px-3.5 py-2.5 text-[13px] font-semibold text-[#F8FAFC] transition-all duration-150 ease-out hover:border-[#3B4454] hover:bg-[#272D38] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926]"
              >
                <Phone className="h-4 w-4 text-[#E63926]" />
                <span>Llamar</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/workshopData';
import { DonTitoLogo } from './DonTitoLogo';

function InstagramGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer({ hasActiveQuote = false }) {
  const footerWhatsAppUrl = buildWhatsAppUrl(
    'Hola Servicio Automotriz Don Tito, quiero consultar por atención en el taller.'
  );

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`bg-[#0D0F12] pt-12 ${
        hasActiveQuote ? 'pb-36 sm:pb-28' : 'pb-12'
      }`}
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#2A313D] pb-10 md:grid-cols-12">
          {/* Marca con scroll suave al inicio */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label="Volver al inicio de la página"
              className="group cursor-pointer rounded-[8px] text-left transition-opacity duration-150 ease-out hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E63926]"
            >
              <DonTitoLogo subtitle={BUSINESS_INFO.tagline} size="lg" />
            </button>

            <p className="mt-4 max-w-[380px] text-[14px] leading-[1.6] text-[#94A3B8]">
              Atención para vehículos, camiones y maquinaria agrícola en El Manzano, Las Cabras y toda la Ruta H66.
            </p>
          </div>

          {/* Ubicacion */}
          <div className="md:col-span-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
              Ubicación
            </p>
            <div className="mt-3 flex items-start gap-2.5 text-[14px] text-[#F8FAFC]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E63926]" />
              <div>
                <p className="font-semibold">{BUSINESS_INFO.location.fullAddress}</p>
                <p className="mt-1 text-[#94A3B8]">
                  Referencia: {BUSINESS_INFO.location.reference}.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-3 text-[13px] font-semibold">
              <a
                href={BUSINESS_INFO.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#94A3B8] underline decoration-[#2A313D] underline-offset-4 transition-colors hover:text-[#F8FAFC]"
              >
                Google Maps
              </a>
              <a
                href={BUSINESS_INFO.location.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#94A3B8] underline decoration-[#2A313D] underline-offset-4 transition-colors hover:text-[#F8FAFC]"
              >
                Waze
              </a>
            </div>
          </div>

          {/* Contacto */}
          <div className="md:col-span-3">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
              Contacto directo
            </p>

            <ul className="mt-3 space-y-2.5 text-[14px]">
              <li>
                <a
                  href={BUSINESS_INFO.contact.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-[#F8FAFC] transition-colors hover:text-[#E63926]"
                >
                  <Phone className="h-4 w-4 text-[#E63926]" />
                  <span>{BUSINESS_INFO.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={footerWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E63926]" />
                  <span>Cotizar por WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                >
                  <InstagramGlyph />
                  <span>{BUSINESS_INFO.contact.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-[12px] text-[#64748B] sm:flex-row sm:items-center">
          <p>{BUSINESS_INFO.name} · El Manzano, Las Cabras.</p>
          <p>
            Diseño y desarrollo web por{' '}
            <a
              href="https://www.behance.net/cristianacevedo3"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#94A3B8] underline decoration-[#2A313D] underline-offset-4 transition-colors duration-150 hover:text-[#F8FAFC]"
            >
              Cristian Acevedo
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

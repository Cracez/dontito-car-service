import { useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS, buildWhatsAppUrl } from '../data/workshopData';
import { DonTitoLogo } from './DonTitoLogo';
import { WorkshopStatusBadge } from './WorkshopStatusBadge';

export function Navbar({ scheduleStatus }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hola Servicio Automotriz Don Tito, necesito consultar por un servicio en el taller.'
  );

  return (
    <header className="sticky top-0 z-30 border-b border-[#2A313D] bg-[#0D0F12]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1216px] items-center justify-between gap-4 px-5 md:px-8">
        {/* Marca */}
        <a
          href="#inicio"
          className="group min-w-0 rounded-[8px] transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926]"
        >
          <DonTitoLogo />
        </a>

        {/* Navegacion desktop */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-[#94A3B8] transition-colors duration-150 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E63926]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Estado + CTA */}
        <div className="flex items-center gap-2.5">
          <div className="hidden md:block">
            <WorkshopStatusBadge
              status={scheduleStatus.status}
              label={scheduleStatus.label}
            />
          </div>

          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[10px] bg-[#E63926] px-3.5 py-2 text-[13px] font-semibold text-[#F8FAFC] shadow-[0_6px_18px_-6px_rgba(230,57,38,0.5)] transition-all duration-150 ease-out hover:bg-[#C82D1C] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926] sm:px-4 sm:text-[14px]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#2A313D] bg-[#161A20] text-[#F8FAFC] transition-all duration-150 ease-out hover:bg-[#1F242D] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu movil con transicion suave */}
      <div
        id="mobile-nav-panel"
        aria-hidden={!mobileMenuOpen}
        className={`grid transition-all duration-200 ease-out lg:hidden ${
          mobileMenuOpen
            ? 'grid-rows-[1fr] border-t border-[#2A313D] bg-[#161A20] opacity-100'
            : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="mx-auto max-w-[1216px] space-y-4 px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2 md:hidden">
              <WorkshopStatusBadge
                status={scheduleStatus.status}
                label={scheduleStatus.label}
              />
              <span className="text-[12px] text-[#94A3B8]">
                Hora Chile: {scheduleStatus.currentTime}
              </span>
            </div>

            <nav aria-label="Menú móvil" className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-[10px] border border-[#2A313D] bg-[#0D0F12]/70 px-3.5 py-2.5 text-[14px] font-medium text-[#F8FAFC] transition-all duration-150 ease-out hover:border-[#3B4454] hover:bg-[#1F242D] active:scale-[0.98]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href={BUSINESS_INFO.contact.phoneHref}
              tabIndex={mobileMenuOpen ? 0 : -1}
              className="flex w-full items-center justify-center gap-2 rounded-[10px] border border-[#2A313D] bg-[#1F242D] px-4 py-2.5 text-[14px] font-semibold text-[#F8FAFC] transition-all duration-150 ease-out hover:border-[#3B4454] active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 text-[#E63926]" />
              <span>Llamar {BUSINESS_INFO.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

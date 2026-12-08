import { useEffect, useState } from 'react';
import { ArrowUpRight, Info, MessageCircle } from 'lucide-react';
import './styles/layout.css';
import {
  BUSINESS_INFO,
  SERVICES,
  VEHICLES,
  buildWhatsAppUrl,
} from './data/workshopData';
import { getWorkshopScheduleStatus } from './utils/scheduleStatus';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SymptomHelper } from './components/SymptomHelper';
import { VehicleTypeTab } from './components/VehicleTypeTab';
import { ServiceItemCard } from './components/ServiceItemCard';
import { QuoteSummaryBar } from './components/QuoteSummaryBar';
import { LocationHours } from './components/LocationHours';
import { FaqAccordion } from './components/FaqAccordion';
import { Footer } from './components/Footer';

export default function App() {
  const [scheduleStatus, setScheduleStatus] = useState(() =>
    getWorkshopScheduleStatus()
  );
  const [selectedVehicleId, setSelectedVehicleId] = useState('auto');
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);
  const [activeSymptomTitle, setActiveSymptomTitle] = useState(null);
  const [symptomPulseKey, setSymptomPulseKey] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setScheduleStatus(getWorkshopScheduleStatus());
    }, 60_000);

    return () => window.clearInterval(intervalId);
  }, []);

  const currentVehicle =
    VEHICLES.find((vehicle) => vehicle.id === selectedVehicleId) ?? VEHICLES[0];

  const selectedServices = SERVICES.filter((service) =>
    selectedServiceIds.includes(service.id)
  );

  const specialCaseWhatsAppUrl = buildWhatsAppUrl(
    `Hola Servicio Automotriz Don Tito, tengo una consulta o caso especial para *${currentVehicle.label}*.`
  );

  const scrollToQuote = () => {
    document
      .getElementById('cotizador')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectSymptom = (symptom) => {
    const allowedForVehicle = symptom.serviceIds.filter((id) => {
      const svc = SERVICES.find((service) => service.id === id);
      return svc ? svc.supportedVehicleIds.includes(selectedVehicleId) : false;
    });

    if (allowedForVehicle.length > 0) {
      setSelectedServiceIds((prev) => {
        const next = new Set(prev);
        allowedForVehicle.forEach((id) => next.add(id));
        return Array.from(next);
      });
      setActiveSymptomTitle(symptom.title);
      setSymptomPulseKey((prev) => prev + 1);
    }

    scrollToQuote();
  };

  const handleSelectVehicle = (vehicleId) => {
    setSelectedVehicleId(vehicleId);
    const allowedIds = new Set(
      SERVICES.filter((service) =>
        service.supportedVehicleIds.includes(vehicleId)
      ).map((service) => service.id)
    );
    setSelectedServiceIds((prev) => prev.filter((id) => allowedIds.has(id)));
  };

  const toggleService = (id) => {
    const targetService = SERVICES.find((service) => service.id === id);
    if (
      targetService &&
      !targetService.supportedVehicleIds.includes(selectedVehicleId)
    ) {
      return;
    }

    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleClearServices = () => {
    setSelectedServiceIds([]);
    setActiveSymptomTitle(null);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0D0F12] text-[#F8FAFC]">
      <Navbar scheduleStatus={scheduleStatus} />

      <main className="flex-1">
        <Hero scheduleStatus={scheduleStatus} />

        <SymptomHelper
          selectedServiceIds={selectedServiceIds}
          onSelectSymptom={handleSelectSymptom}
        />

        {/* Armador interactivo de cotizacion */}
        <section
          id="cotizador"
          className="scroll-mt-20 border-b border-[#2A313D] bg-[#0D0F12] py-14 md:py-16"
        >
          <div className="mx-auto max-w-[1216px] px-5 md:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#E63926]">
                  Cotizador rápido por WhatsApp
                </p>
                <h2 className="font-display mt-1.5 text-[34px] font-bold uppercase leading-[1.05] tracking-wide text-[#F8FAFC] sm:text-[42px]">
                  Arma tu atención en 2 pasos
                </h2>
              </div>

              <p className="max-w-[440px] text-[14px] leading-[1.55] text-[#94A3B8]">
                Elige tu tipo de unidad, marca los servicios que necesitas y envía el detalle listo a nuestro WhatsApp.
              </p>
            </div>

            {activeSymptomTitle && selectedServices.length > 0 && (
              <div
                key={symptomPulseKey}
                className="animate-soft-enter animate-pulse-border mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#E63926]/50 bg-[#E63926]/[0.08] px-4 py-3 text-[13px]"
              >
                <p className="text-[#F8FAFC]">
                  Pre-marcado por síntoma:{' '}
                  <strong className="font-semibold">{activeSymptomTitle}</strong>. Puedes sumar o quitar servicios abajo.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveSymptomTitle(null)}
                  className="font-semibold text-[#94A3B8] underline decoration-[#2A313D] underline-offset-4 transition-colors duration-150 hover:text-[#F8FAFC]"
                >
                  Ocultar aviso
                </button>
              </div>
            )}

            {/* Paso 1: Unidad */}
            <div className="mt-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[13px] font-bold uppercase tracking-wider text-[#F8FAFC]">
                  1. Selecciona tu unidad
                </p>
                <span className="text-[12px] text-[#94A3B8]">
                  Unidad elegida:{' '}
                  <strong className="font-semibold text-[#F8FAFC]">
                    {currentVehicle.label}
                  </strong>
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {VEHICLES.map((vehicle) => (
                  <VehicleTypeTab
                    key={vehicle.id}
                    label={vehicle.label}
                    icon={vehicle.icon}
                    isSelected={vehicle.id === selectedVehicleId}
                    onClick={() => handleSelectVehicle(vehicle.id)}
                  />
                ))}
              </div>

              {selectedVehicleId === 'agricola' && (
                <div className="animate-soft-enter mt-3 flex items-start gap-2 rounded-[10px] border border-[#2A313D] bg-[#161A20] px-3.5 py-2.5 text-[13px] text-[#94A3B8]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E63926]" />
                  <span>
                    Nota: <strong className="font-semibold text-[#F8FAFC]">Alineación</strong> y{' '}
                    <strong className="font-semibold text-[#F8FAFC]">Balanceo</strong> aplican para Vehículo y Camión. Para maquinaria agrícola contamos con mantención, neumáticos, vulcanización, repuestos y accesorios.
                  </span>
                </div>
              )}
            </div>

            {/* Paso 2: Servicios */}
            <div className="mt-10">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[13px] font-bold uppercase tracking-wider text-[#F8FAFC]">
                  2. Marca los servicios que necesitas
                </p>
                <span
                  className={`inline-flex items-center rounded-[6px] px-2.5 py-1 text-[12px] font-medium transition-colors duration-200 ease-out ${
                    selectedServices.length > 0
                      ? 'bg-[#E63926]/15 text-[#F8FAFC]'
                      : 'text-[#94A3B8]'
                  }`}
                >
                  {selectedServices.length === 0
                    ? 'Ningún servicio marcado aún'
                    : `${selectedServices.length} ${
                        selectedServices.length === 1
                          ? 'servicio marcado'
                          : 'servicios marcados'
                      }`}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICES.map((service) => {
                  const isSupported =
                    service.supportedVehicleIds.includes(selectedVehicleId);

                  return (
                    <div
                      key={service.id}
                      aria-disabled={!isSupported}
                      className={`h-full transition-all duration-150 ease-out ${
                        isSupported
                          ? 'active:scale-[0.98]'
                          : 'pointer-events-none opacity-45'
                      }`}
                    >
                      <ServiceItemCard
                        title={service.title}
                        description={service.description}
                        icon={service.icon}
                        supportedVehicles={service.supportedVehicles}
                        isSelected={selectedServiceIds.includes(service.id)}
                        onToggle={() => toggleService(service.id)}
                      />
                    </div>
                  );
                })}

                {/* 8va tarjeta: Consulta o caso especial para cerrar la grilla */}
                <a
                  href={specialCaseWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full w-full flex-col justify-between rounded-[14px] border border-dashed border-[#3B4454] bg-[#161A20]/60 p-5 text-left transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-[#E63926] hover:bg-[#1F242D] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926] lg:col-span-2"
                >
                  <div>
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#E63926]/40 bg-[#E63926]/15 text-[#E63926] transition-colors duration-150 group-hover:bg-[#E63926] group-hover:text-[#F8FAFC]">
                        <MessageCircle className="h-5 w-5" strokeWidth={1.9} />
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-[6px] border border-[#2A313D] bg-[#0D0F12]/70 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] group-hover:border-[#E63926]/40 group-hover:text-[#F8FAFC]">
                        <span>Directo · {currentVehicle.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <h3 className="font-display text-[24px] font-semibold uppercase leading-[1.15] tracking-wide text-[#F8FAFC]">
                      Consulta o caso especial
                    </h3>
                    <p className="mt-2 max-w-[540px] text-[14px] leading-[1.55] text-[#94A3B8]">
                      ¿Buscas otro trabajo puntual, revisar un ruido o consultar disponibilidad de repuestos para tu {currentVehicle.label.toLowerCase()}? Escríbenos directo.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#2A313D] pt-3 text-[13px] font-semibold text-[#F8FAFC] group-hover:text-[#E63926]">
                    <span>Consultar por WhatsApp · {BUSINESS_INFO.contact.phoneDisplay}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        <LocationHours scheduleStatus={scheduleStatus} />

        <FaqAccordion />
      </main>

      <Footer hasActiveQuote={selectedServices.length > 0} />

      <QuoteSummaryBar
        vehicleLabel={currentVehicle.label}
        selectedServices={selectedServices}
        whatsappPhone={BUSINESS_INFO.contact.whatsappPhone}
        onClear={handleClearServices}
      />
    </div>
  );
}

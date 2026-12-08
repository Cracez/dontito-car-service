import { ArrowRight, Check } from 'lucide-react';
import { SYMPTOMS } from '../data/workshopData';

export function SymptomHelper({ selectedServiceIds = [], onSelectSymptom }) {
  return (
    <section
      id="sintomas"
      className="scroll-mt-20 border-b border-[#2A313D] bg-[#0D0F12] py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end md:gap-4">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#E63926]">
              Acceso rápido por problema
            </p>
            <h2 className="font-display mt-1.5 text-[34px] font-bold uppercase leading-[1.05] tracking-wide text-[#F8FAFC] sm:text-[42px]">
              ¿Qué le pasa a tu vehículo o equipo?
            </h2>
          </div>
          <p className="max-w-[440px] text-[14px] leading-[1.55] text-[#94A3B8]">
            Toca la situación más parecida a lo que necesitas. Pre-marcamos los servicios correspondientes y te llevamos al cotizador.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3">
          {SYMPTOMS.map((symptom) => {
            const Icon = symptom.icon;
            const isMatched = symptom.serviceIds.every((id) =>
              selectedServiceIds.includes(id)
            );

            return (
              <button
                key={symptom.id}
                type="button"
                onClick={() => onSelectSymptom(symptom)}
                className={`group flex h-full w-full flex-col justify-between rounded-[14px] border p-3.5 text-left transition-all duration-150 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926] sm:p-5 ${
                  isMatched
                    ? 'border-[#E63926]/65 bg-[#E63926]/[0.07]'
                    : 'border-[#2A313D] bg-[#161A20] hover:-translate-y-0.5 hover:border-[#3B4454] hover:bg-[#1F242D]'
                }`}
              >
                {/* Movil (<640px): fila compacta; sm+: tarjeta vertical */}
                <div className="flex items-start gap-3 sm:block">
                  <div className="flex shrink-0 items-start justify-between gap-3 sm:w-full">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-[10px] border transition-colors duration-150 sm:h-10 sm:w-10 ${
                        isMatched
                          ? 'border-[#E63926]/50 bg-[#E63926] text-[#F8FAFC]'
                          : 'border-[#2A313D] bg-[#1F242D] text-[#E63926] group-hover:border-[#E63926]/50'
                      }`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.9} />
                    </span>

                    <span
                      className={`hidden items-center gap-1 rounded-[6px] border px-2.5 py-1 text-[11px] font-medium tracking-wide sm:inline-flex ${
                        isMatched
                          ? 'border-[#E63926]/60 bg-[#E63926]/15 text-[#F8FAFC]'
                          : 'border-[#2A313D] bg-[#0D0F12]/70 text-[#94A3B8] group-hover:text-[#F8FAFC]'
                      }`}
                    >
                      {isMatched && (
                        <Check className="h-3 w-3 text-[#E63926]" strokeWidth={2.5} />
                      )}
                      <span>{symptom.serviceLabel}</span>
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 sm:block">
                      <h3 className="font-display text-[20px] font-semibold uppercase leading-[1.15] tracking-wide text-[#F8FAFC] sm:mt-4 sm:text-[22px]">
                        {symptom.title}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 rounded-[6px] border px-2 py-0.5 text-[11px] font-medium sm:hidden ${
                          isMatched
                            ? 'border-[#E63926]/60 bg-[#E63926]/15 text-[#F8FAFC]'
                            : 'border-[#2A313D] bg-[#0D0F12]/70 text-[#94A3B8]'
                        }`}
                      >
                        {isMatched && (
                          <Check className="h-3 w-3 text-[#E63926]" strokeWidth={2.5} />
                        )}
                        <span>{symptom.serviceLabel}</span>
                      </span>
                    </div>

                    <p className="mt-1 text-[13px] leading-[1.45] text-[#94A3B8] sm:mt-1.5 sm:text-[14px] sm:leading-[1.55]">
                      {symptom.description}
                    </p>
                  </div>
                </div>

                <div className="mt-3 hidden items-center gap-1.5 text-[13px] font-semibold text-[#F8FAFC] group-hover:text-[#E63926] sm:mt-4 sm:inline-flex">
                  <span>{isMatched ? 'Ver en cotizador' : 'Pre-marcar y cotizar'}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

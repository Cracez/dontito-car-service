import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS, buildWhatsAppUrl } from '../data/workshopData';

export function FaqAccordion() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const faqWhatsAppUrl = buildWhatsAppUrl(
    'Hola Servicio Automotriz Don Tito, tengo una consulta sobre sus servicios.'
  );

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-b border-[#2A313D] bg-[#0D0F12] py-14 md:py-16"
    >
      <div className="mx-auto grid max-w-[1216px] grid-cols-1 gap-8 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#E63926]">
            Preguntas frecuentes
          </p>
          <h2 className="font-display mt-1.5 text-[34px] font-bold uppercase leading-[1.05] tracking-wide text-[#F8FAFC] sm:text-[42px]">
            Dudas rápidas antes de venir
          </h2>
          <p className="mt-3 text-[14px] leading-[1.6] text-[#94A3B8]">
            Información práctica sobre ubicación en El Manzano, horarios de colación, cobertura de unidades y cotización directa.
          </p>

          <a
            href={faqWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-[10px] border border-[#2A313D] bg-[#161A20] px-4 py-2.5 text-[14px] font-semibold text-[#F8FAFC] transition-all duration-150 ease-out hover:border-[#E63926]/60 hover:bg-[#1F242D] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926]"
          >
            <MessageCircle className="h-4 w-4 text-[#E63926]" />
            <span>¿Otra duda? Escríbenos</span>
          </a>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-[14px] border transition-colors duration-200 ease-out ${
                  isOpen
                    ? 'border-[#E63926]/70 bg-[#161A20] shadow-[0_8px_24px_-12px_rgba(230,57,38,0.35)]'
                    : 'border-[#2A313D] bg-[#161A20] hover:border-[#3B4454]'
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 ease-out active:bg-[#1F242D]/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E63926]"
                >
                  <span className="text-[15px] font-semibold leading-[1.4] text-[#F8FAFC] sm:text-[16px]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#94A3B8] transition-transform duration-200 ease-out ${
                      isOpen ? 'rotate-180 text-[#E63926]' : ''
                    }`}
                  />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[#2A313D]/80 px-5 pb-4 pt-3 text-[14px] leading-[1.6] text-[#94A3B8]">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

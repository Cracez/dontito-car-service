export function DonTitoLogo({ subtitle, size = 'md' }) {
  const isLarge = size === 'lg';

  return (
    <div className="inline-flex min-w-0 flex-col">
      <span
        className={`font-display block truncate font-bold uppercase leading-none tracking-wide text-[#F8FAFC] ${
          isLarge ? 'text-[28px]' : 'text-[24px] sm:text-[26px]'
        }`}
      >
        DON TITO
      </span>
      {subtitle && (
        <span className="mt-1.5 block text-[12px] font-semibold uppercase tracking-wider text-[#E63926]">
          {subtitle}
        </span>
      )}
    </div>
  );
}

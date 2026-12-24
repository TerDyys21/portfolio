/** The Baby Moms mark: a "b" that is also a pregnant mother in profile, with her baby inside. */
function ClinicMark({ className }: { className?: string }) {
  return (
    <svg viewBox="53 18 99 160" className={className} aria-hidden="true">
      <circle cx="73" cy="38" r="20" fill="var(--clinic-mother)" />
      <path
        d="M66 80V130A38 38 0 1 0 104 92A38 38 0 0 0 66 130"
        fill="none"
        stroke="var(--clinic-mother)"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <circle cx="104" cy="130" r="14" fill="var(--clinic-baby)" />
    </svg>
  );
}

/** Baby Moms Care Clinic logo. `compact` leaves out the name for small frames. */
export function ClinicLogo({ compact }: { compact?: boolean }) {
  if (compact) return <ClinicMark className="h-[78%] w-auto" />;

  return (
    <div className="flex items-center gap-4 sm:gap-6" aria-hidden="true">
      <ClinicMark className="h-24 w-auto sm:h-32" />
      <div className="font-display leading-none text-ink">
        <span className="block text-3xl font-extrabold tracking-tight sm:text-[2.6rem]">Baby Moms</span>
        <span className="mt-1.5 block text-xl font-medium text-muted sm:text-[1.7rem]">Care Clinic</span>
      </div>
    </div>
  );
}

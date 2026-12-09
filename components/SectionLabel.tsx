/** Uppercase green eyebrow label with a bottom rule (About / Services pages). */
export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="m-0 w-fit border-b-2 border-green-600 pb-2.5 text-[17px] font-semibold uppercase tracking-wide text-green-600">
      {children}
    </p>
  )
}

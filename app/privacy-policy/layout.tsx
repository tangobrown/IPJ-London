export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="pt-16 lg:pt-20">
      <div className="mx-auto flex w-full max-w-narrow flex-col gap-4 px-5 lg:px-8">
        {children}
      </div>
    </section>
  )
}

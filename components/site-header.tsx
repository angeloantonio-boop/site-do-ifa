export function SiteHeader() {
  return (
    <header className="border-t-4 border-brand-purple">
      <div className="bg-gradient-to-r from-[#3aaa35] via-[#37a94a] to-[#1f9e56]">
        <div className="mx-auto flex max-w-4xl items-stretch gap-4 px-4">
          <div className="flex items-center py-2">
            <p className="font-heading text-xs font-bold uppercase leading-tight text-white sm:text-sm">
              IFA - Itinerário
              <br />
              Formativo de
              <br />
              aprofundamento
            </p>
          </div>

          <nav className="flex items-end gap-1 sm:gap-2" aria-label="Disciplinas">
            <a
              href="#"
              aria-current="page"
              className="rounded-t-md border-t-4 border-brand-purple bg-background px-4 py-3 font-heading text-sm font-bold text-brand-purple sm:text-base"
            >
              Biologia
            </a>
            <a
              href="#"
              className="px-3 py-3 font-heading text-sm font-bold text-brand-blue transition-opacity hover:opacity-80 sm:text-base"
            >
              Matemática
            </a>
            <a
              href="#"
              className="px-3 py-3 font-heading text-sm font-bold text-[#7fe3ef] transition-opacity hover:opacity-80 sm:text-base"
            >
              Química
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}

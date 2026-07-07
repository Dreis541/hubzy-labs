export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between border-b border-white/10 px-12 py-6">
        <div className="flex items-baseline gap-3">
          <span className="font-heading text-xl font-bold tracking-tight text-foreground">
            Hubzy Insight
          </span>
          <span className="text-sm text-foreground/50">by Hubzy Digital</span>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center px-12 py-24">
        <section className="flex max-w-3xl flex-col items-center text-center">
          <h1 className="font-heading text-5xl font-bold leading-tight tracking-tight text-foreground">
            Encontre e qualifique{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              leads automaticamente
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/60">
            O Hubzy Insight localiza empresas na região que você escolher,
            audita o site de cada uma e gera um diagnóstico com IA para
            mostrar exatamente onde está a oportunidade de venda.
          </p>
        </section>

        <section className="mt-16 w-full max-w-xl rounded-2xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl shadow-black/40">
          <h2 className="font-heading text-lg font-semibold text-foreground">
            Buscar empresas
          </h2>
          <p className="mt-1 text-sm text-foreground/50">
            Defina a cidade e o segmento para iniciar a prospecção.
          </p>

          <form className="mt-6 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="cidade"
                className="text-sm font-medium text-foreground/70"
              >
                Cidade
              </label>
              <input
                id="cidade"
                type="text"
                placeholder="Ex: Curitiba, PR"
                disabled
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 outline-none transition-colors focus:border-secondary disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="segmento"
                className="text-sm font-medium text-foreground/70"
              >
                Segmento
              </label>
              <input
                id="segmento"
                type="text"
                placeholder="Ex: Clínicas odontológicas"
                disabled
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 outline-none transition-colors focus:border-secondary disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>

            <button
              type="button"
              disabled
              className="mt-2 cursor-not-allowed rounded-lg bg-gradient-to-r from-primary to-secondary px-5 py-3 text-sm font-semibold text-background opacity-50"
            >
              Buscar empresas
            </button>
          </form>
        </section>
      </main>

      <footer className="border-t border-white/10 px-12 py-6 text-center text-sm text-foreground/40">
        Hubzy Digital © 2026
      </footer>
    </div>
  );
}

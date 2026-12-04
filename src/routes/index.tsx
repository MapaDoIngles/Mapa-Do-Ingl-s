import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mapa do Inglês — seu caminho para falar inglês" },
      { name: "description", content: "Uma rota clara, passo a passo, do básico à fluência." },
      { property: "og:title", content: "Mapa do Inglês" },
      { property: "og:description", content: "Uma rota clara, passo a passo, do básico à fluência." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const etapas = [
  { n: "01", t: "Ponto de partida", d: "Descubra seu nível real em poucos minutos." },
  { n: "02", t: "Rota personalizada", d: "Lições curtas na ordem certa para você." },
  { n: "03", t: "Prática diária", d: "Fale, ouça e escreva com situações do dia a dia." },
  { n: "04", t: "Destino: fluência", d: "Acompanhe cada conquista no seu mapa." },
];

function Index() {
  return (
    <main className="min-h-screen font-sans">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-2xl font-extrabold">
          Mapa do <span className="text-primary">Inglês</span>
        </span>
        <a href="#comecar" className="rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background">
          Começar
        </a>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-4 inline-block rounded-full bg-highlight px-3 py-1 text-sm font-semibold">
            Do básico à fluência
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-tight md:text-6xl">
            Pare de se perder. Siga o <span className="text-primary">mapa</span>.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Um caminho claro, passo a passo, para você finalmente falar inglês com confiança.
          </p>
          <a id="comecar" href="#rota" className="mt-8 inline-block rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-lg">
            Quero minha rota grátis
          </a>
        </div>
        <ol id="rota" className="relative space-y-6 border-l-4 border-dashed border-primary/40 pl-8">
          {etapas.map((e) => (
            <li key={e.n} className="relative rounded-2xl bg-card p-5 shadow-sm">
              <span className="absolute -left-[3.1rem] top-5 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {e.n}
              </span>
              <h2 className="font-display text-xl font-semibold">{e.t}</h2>
              <p className="text-muted-foreground">{e.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <footer className="py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Mapa do Inglês
      </footer>
    </main>
  );
}

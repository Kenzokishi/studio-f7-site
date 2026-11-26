const results = [
  { num: "+120", label: "Projetos entregues" },
  { num: "+10", label: "Clientes atendidos" },
  { num: "+20", label: "Campanhas criadas" },
  { num: "R$400mil", label: "Vendas em tráfego pago" },
  { num: "+10", label: "Marcas impulsionadas" },
  { num: "+2", label: "Anos de experiência" },
];

const ResultsSection = () => (
  <section id="resultados" className="py-28 md:py-36">
    <div className="container">
      <div className="text-center mb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Números Reais</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
          Resultados que comprovam
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-border">
        {results.map((r, i) => (
          <div key={i} className="bg-background p-10 text-center group hover:bg-card transition-colors duration-300">
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-display">{r.num}</div>
            <div className="text-sm text-muted-foreground uppercase tracking-widest">{r.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ResultsSection;

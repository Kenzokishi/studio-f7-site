const items = [
  "Social Media", "Tráfego Pago", "Branding", "Criação de Sites",
  "Identidade Visual", "Produção de Conteúdo", "Gestão Digital", "Consultoria",
];

const TickerSection = () => (
  <div className="py-5 border-y border-border/50 bg-background overflow-hidden">
    <div className="flex animate-ticker whitespace-nowrap">
      {[...items, ...items].map((item, i) => (
        <span key={i} className="flex items-center gap-8 mx-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{item}</span>
          <span className="text-primary text-[8px]">●</span>
        </span>
      ))}
    </div>
  </div>
);

export default TickerSection;

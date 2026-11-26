import { MessageCircle, Map, Palette, RefreshCw, CheckCircle, BarChart2 } from "lucide-react";

const steps = [
  { icon: MessageCircle, num: "01", title: "Briefing", desc: "Marcamos uma reunião on-line ou presencial, para entendermos seu negócio, público-alvo e objetivos." },
  { icon: Map, num: "02", title: "Planejamento", desc: "Colocamos o briefing em prática, criando estratégias personalizadas com metas e cronograma de acordo com os objetivos levantados." },
  { icon: Palette, num: "03", title: "Criação", desc: "1ª Etapa - Roteirização · 2ª Etapa - Captação · 3ª Etapa - Edição." },
  { icon: RefreshCw, num: "04", title: "Ajustes", desc: "Após a produção do material, encaminhamos para aprovação e feedback do nosso cliente." },
  { icon: CheckCircle, num: "05", title: "Entrega", desc: "Com o projeto finalizado e aprovado, é feita a entrega final do material." },
  { icon: BarChart2, num: "06", title: "Acompanhamento", desc: "Dependendo do serviço adquirido, fazemos o gerenciamento dos conteúdos, acompanhando o crescimento e ajustando para os próximos, a fim de concluir as metas propostas." },
];

const WorkflowSection = () => (
  <section id="processo" className="py-28 md:py-36">
    <div className="container">
      <div className="text-center mb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Workflow</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
          Como funciona na prática
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {steps.map((s, i) => (
          <div key={i} className="relative group">
            <div className="text-6xl font-bold text-border/60 font-body absolute -top-2 right-4 group-hover:text-primary/20 transition-colors">
              {s.num}
            </div>
            <div className="pt-8">
              <s.icon size={24} className="text-primary mb-4" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WorkflowSection;

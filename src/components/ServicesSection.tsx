import { Instagram, TrendingUp, Globe, PenTool, Video, LayoutDashboard, Lightbulb, Sparkles } from "lucide-react";

const services = [
  { icon: Instagram, title: "Social Media", desc: "Gestão estratégica das suas redes sociais com conteúdo que engaja e atrai clientes." },
  { icon: TrendingUp, title: "Tráfego Pago", desc: "Campanhas no Meta Ads e Google Ads otimizadas para gerar leads e vendas." },
  { icon: Globe, title: "Criação de Sites", desc: "Sites institucionais e landing pages com design premium e foco em conversão." },
  { icon: PenTool, title: "Branding", desc: "Logo, paleta, tipografia e manual de marca para posicionar com autoridade." },
  { icon: Video, title: "Produção Visual", desc: "Reels, vídeos institucionais e fotografia que elevam a percepção da marca." },
  { icon: LayoutDashboard, title: "Gestão de Conteúdo", desc: "Planejamento editorial, copies e artes que mantêm sua marca ativa." },
  { icon: Lightbulb, title: "Consultoria", desc: "Diagnóstico digital com recomendações personalizadas de crescimento." },
  { icon: Sparkles, title: "Motion Design", desc: "Dando movimento às suas ideias e criando animações que conectam." },
];

const ServicesSection = () => (
  <section id="servicos" className="py-28 md:py-36 bg-card">
    <div className="container">
      <div className="text-center mb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Comunicação Criativa</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
          Serviços que constroem marcas
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-card p-10 group hover:bg-background transition-colors duration-500"
          >
            <s.icon size={28} className="text-primary mb-6" strokeWidth={1.5} />
            <h3 className="text-lg font-semibold text-foreground mb-3">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
        {/* CTA cell */}
        <div className="bg-primary p-10 flex flex-col justify-center">
          <h3 className="text-xl font-bold text-primary-foreground mb-3">Pronto para crescer?</h3>
          <p className="text-sm text-primary-foreground/80 mb-6">Cada projeto começa com uma conversa.</p>
          <a
            href="https://wa.me/5569974008683"
            target="_blank"
            rel="noopener"
            className="inline-block self-start px-6 py-3 bg-background text-foreground text-sm font-semibold uppercase tracking-wider rounded-lg hover:bg-foreground hover:text-background transition-colors"
          >
            Solicitar Orçamento
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default ServicesSection;

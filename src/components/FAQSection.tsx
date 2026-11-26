import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Quais serviços você oferece?", a: "Gestão de redes sociais, tráfego pago, criação de sites, branding, produção visual, gestão de conteúdo e consultoria estratégica." },
  { q: "Você atende de forma 100% online?", a: "Sim! Atendo exclusivamente online, de qualquer lugar do Brasil. Todo o processo é digital com comunicação ágil." },
  { q: "Como funciona o orçamento?", a: "O orçamento é personalizado. Após o briefing, apresento proposta detalhada com escopo, valores e cronograma." },
  { q: "Em quanto tempo o projeto fica pronto?", a: "Identidade visual: 7-15 dias úteis. Site: 10-21 dias úteis. Gestão de redes: começa no primeiro mês." },
  { q: "Você faz tráfego pago?", a: "Sim, trabalho com Meta Ads e Google Ads com estratégia completa: configuração, criação, segmentação e otimização." },
];

const FAQSection = () => (
  <section id="faq" className="py-28 md:py-36">
    <div className="container max-w-3xl">
      <div className="text-center mb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Dúvidas</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
          Perguntas Frequentes
        </h2>
      </div>

      <Accordion type="single" collapsible className="space-y-0">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="border-b border-border px-0">
            <AccordionTrigger className="text-foreground font-medium text-left hover:no-underline py-6 text-base">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-6">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;

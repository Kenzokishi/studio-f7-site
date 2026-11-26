const testimonials = [
  { text: "O Levi transformou completamente a presença digital da minha clínica. Em 3 meses, dobramos o número de novos pacientes.", name: "Dra. Carla Mendes", role: "Clínica de Estética — SP" },
  { text: "O site que o Levi criou ficou muito além do que eu esperava. O movimento aumentou consideravelmente.", name: "Rafael Costa", role: "Restaurante Família — BH" },
  { text: "O engajamento cresceu mais de 300%. O posicionamento da marca ficou muito mais sofisticado.", name: "Amanda Vieira", role: "Boutique de Moda — RJ" },
  { text: "O tráfego pago trouxe um retorno incrível. Hoje vendemos muito mais online.", name: "Marcos Oliveira", role: "Produtos Naturais — Curitiba" },
];

const TestimonialsSection = () => (
  <section id="depoimentos" className="py-28 md:py-36 bg-card">
    <div className="container">
      <div className="text-center mb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Feedbacks</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
          O que dizem nossos clientes
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 gap-px bg-border">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-card p-10 md:p-12 group hover:bg-background transition-colors duration-500">
            <div className="text-primary text-4xl font-display leading-none mb-6">"</div>
            <p className="text-foreground/85 leading-relaxed mb-8">{t.text}</p>
            <div className="border-t border-border pt-6">
              <p className="text-sm font-semibold text-foreground">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;

import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => (
  <section id="home" className="relative h-screen flex items-center overflow-hidden">
    {/* Background Image */}
    <div className="absolute inset-0">
      <img
        src={heroBg}
        alt="Hero background"
        width={1920}
        height={1080}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
      <div className="absolute inset-0 bg-background/20" />
    </div>

    {/* Content */}
    <div className="container relative z-10">
      <div className="max-w-2xl">
        <h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight text-foreground mb-8 animate-fade-up"
        >
          Criatividade
          <br />
          <span>&amp; Estratégia</span>
        </h1>

        <p
          className="text-lg md:text-xl text-foreground/70 font-light max-w-xl mb-10 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          Somos um estúdio criativo especializado no crescimento da sua marca, com estratégia, identidade e produções que conectam e geram resultados reais.
        </p>

        <div className="flex gap-4 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <a
            href="#contato"
            className="px-8 py-4 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-widest rounded-lg hover:brightness-110 transition-all"
          >
            Fale Conosco
          </a>
          <a
            href="#portfolio"
            className="px-8 py-4 border border-foreground/30 text-foreground font-medium text-sm uppercase tracking-widest rounded-lg hover:border-primary hover:text-primary transition-all"
          >
            Projetos
          </a>
        </div>
      </div>
    </div>

  </section>
);

export default HeroSection;

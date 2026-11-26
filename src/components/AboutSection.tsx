import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import fotoLevi from "@/assets/foto-levi.jpg";

const AboutSection = () => {
  const [photo, setPhoto] = useState<string>(fotoLevi);

  useEffect(() => {
    supabase
      .from("site_settings")
      .select("value")
      .eq("key", "about_photo")
      .maybeSingle()
      .then(({ data }) => {
        if (data?.value) setPhoto(data.value);
      });
  }, []);

  return (
  <section id="sobre" className="py-28 md:py-36">
    <div className="container">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Visual */}
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden relative">
            <img
              src={photo}
              alt="Levi"
              className="w-full h-full object-cover"
              loading="lazy"
              width={800}
              height={1000}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            {/* Floating badge */}
            <div className="absolute bottom-8 left-8 right-8 bg-background/80 backdrop-blur-md p-5 border-l-2 border-primary">
              <p className="text-sm font-semibold text-foreground">+120 projetos entregues</p>
              <p className="text-xs text-muted-foreground">com estratégia e qualidade premium</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Quem somos</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 leading-tight text-foreground">
            Levi Fernandes
            <span className="block italic text-primary">CEO do Studio F7</span>
          </h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            Sou Levi, especialista em presença digital com foco em resultado. Há mais de 5 anos construo marcas que vendem, posicionam e crescem de forma sustentável no ambiente online.
          </p>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Minha abordagem une estratégia de marca, identidade visual e criação de conteúdo de alto nível para transformar negócios comuns em referências no seu mercado.
          </p>
          <a
            href="https://wa.me/5569974008683"
            target="_blank"
            rel="noopener"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-widest rounded-lg hover:brightness-110 transition"
          >
            Vamos Conversar
          </a>
        </div>
      </div>
    </div>
  </section>
  );
};

export default AboutSection;

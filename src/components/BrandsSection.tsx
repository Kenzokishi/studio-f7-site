import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import marcaDiasTintas from "@/assets/marca-dias-tintas.jpg";
import marcaAcucarinho from "@/assets/marca-acucarinho.jpg";
import marcaTiaKati from "@/assets/marca-tia-kati.jpg";
import marcaSenaImoveis from "@/assets/marca-sena-imoveis.jpg";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const staticBrands = [
  { name: "Dias Tintas", img: marcaDiasTintas },
  { name: "Açucarinho", img: marcaAcucarinho },
  { name: "Tia Kati", img: marcaTiaKati },
  { name: "Sena Imóveis", img: marcaSenaImoveis },
];

const BrandsSection = () => {
  const [dbBrands, setDbBrands] = useState<{ name: string; img: string }[]>([]);

  useEffect(() => {
    supabase
      .from("brands")
      .select("name,logo_url")
      .order("sort_order")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data) setDbBrands(data.map((b) => ({ name: b.name, img: b.logo_url })));
      });
  }, []);

  const brands = [...dbBrands, ...staticBrands];

  return (
  <section className="py-20 border-y border-border">
    <div className="container">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary text-center mb-12">
        Marcas que confiam
      </p>

      <Carousel
        opts={{ align: "start", loop: true }}
        className="relative px-12"
      >
        <CarouselContent className="-ml-4">
          {brands.map((b, i) => (
            <CarouselItem
              key={i}
              className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4"
            >
              <div className="aspect-video overflow-hidden rounded-sm opacity-80 hover:opacity-100 transition-opacity duration-300 bg-card flex items-center justify-center">
                <img
                  src={b.img}
                  alt={b.name}
                  className="w-full h-full object-contain p-6"
                  loading="lazy"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-0 bg-primary text-primary-foreground border-primary hover:bg-primary/90 hover:text-primary-foreground" />
        <CarouselNext className="right-0 bg-primary text-primary-foreground border-primary hover:bg-primary/90 hover:text-primary-foreground" />
      </Carousel>
    </div>
  </section>
  );
};

export default BrandsSection;

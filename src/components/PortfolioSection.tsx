import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import {
  getPortfolioCategoryKey,
  getPortfolioCategoryLabel,
  portfolioCategories,
} from "@/lib/portfolioCategories";
import portfolioInstitucional from "@/assets/portfolio-institucional.jpg";
import portfolioIdentidadeVisual from "@/assets/portfolio-identidade-visual.jpg";
import portfolioIdVisual2 from "@/assets/portfolio-id-visual-2.jpg";
import portfolioImobiliario from "@/assets/portfolio-imobiliario.jpg";
import portfolioInstitucionalNatal from "@/assets/portfolio-institucional-natal.jpg";
import portfolioInstitucionalMaes from "@/assets/portfolio-institucional-maes.jpg";
import portfolioEsporte from "@/assets/portfolio-esporte.jpg";
import portfolioEvento from "@/assets/portfolio-evento.jpg";
import portfolioVinhetaMotion from "@/assets/portfolio-vinheta-motion.mp4";
import portfolioMotionDesign from "@/assets/portfolio-motion-design.mp4";
import portfolioMotionLettering from "@/assets/portfolio-motion-lettering.mp4";
import portfolioEsporteVideo from "@/assets/portfolio-esporte.mp4";

type Project = {
  name: string;
  category: string;
  desc: string;
  img?: string;
  video?: string;
};

const staticProjects: Project[] = [
  { name: "Vinheta", category: "Motion Design", desc: "Vinheta animada com identidade visual, ritmo e acabamento profissional.", video: portfolioVinhetaMotion },
  { name: "História", category: "Motion Design", desc: "Peça em motion design com edição visual dinâmica e acabamento profissional.", video: portfolioMotionDesign },
  { name: "Lettering", category: "Motion Design", desc: "Animação com lettering e composição visual criativa.", video: portfolioMotionLettering },
  { name: "Dia das Mães", category: "Design", desc: "Arte institucional comemorativa para campanha de Dia das Mães, com visual floral, afetivo e elegante.", img: portfolioInstitucionalMaes },
  { name: "Dia da Engenharia", category: "Design", desc: "Peça comemorativa institucional", img: portfolioInstitucional },
  { name: "Feliz Natal", category: "Design", desc: "Peça comemorativa de Natal", img: portfolioInstitucionalNatal },
  { name: "Açucarinho", category: "Identidade Visual", desc: "Branding + Identidade Visual", img: portfolioIdentidadeVisual },
  { name: "Tia Kati ", category: "Identidade Visual", desc: "Projeto de identidade visual aplicado em uniforme, com elementos gráficos, paleta de cores e composição visual voltada para uma marca criativa e educativa.", img: portfolioIdVisual2 },
  { name: "Recanto do Bosque", category: "Imobiliário", desc: "Divulgação imobiliária + Produção Visual", img: portfolioImobiliario },
  { name: "Esporte", category: "Esporte", desc: "Projeto audiovisual voltado ao segmento esportivo, com edição dinâmica e linguagem visual de impacto.", video: portfolioEsporteVideo },
  { name: "Guepardo", category: "Esporte", desc: "Social Media + Design + Conteúdo", img: portfolioEsporte },
  { name: "Mangueira Folia", category: "Evento", desc: "Cartaz + Divulgação de Evento", img: portfolioEvento },
];

const PortfolioSection = () => {
  const [active, setActive] = useState("Todos");
  const [selected, setSelected] = useState<Project | null>(null);
  const [dbProjects, setDbProjects] = useState<Project[]>([]);

  useEffect(() => {
    supabase
      .from("portfolio_items")
      .select("name,category,description,media_url,media_type")
      .order("sort_order")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (!data) return;
        setDbProjects(
          data.map((p) => ({
            name: p.name,
            category: getPortfolioCategoryLabel(p.category),
            desc: p.description ?? "",
            img: p.media_type === "image" ? p.media_url : undefined,
            video: p.media_type === "video" ? p.media_url : undefined,
          }))
        );
      });
  }, []);

  const projects = [...dbProjects, ...staticProjects];
  const projectCategoryKeys = new Set(projects.map((p) => getPortfolioCategoryKey(p.category)));
  const unknownCategories = projects
    .map((p) => getPortfolioCategoryLabel(p.category))
    .filter((category) => !portfolioCategories.includes(category as (typeof portfolioCategories)[number]));
  const categories = [
    "Todos",
    ...portfolioCategories.filter((category) => projectCategoryKeys.has(getPortfolioCategoryKey(category))),
    ...Array.from(new Set(unknownCategories)),
  ];
  const filtered =
    active === "Todos"
      ? projects
      : projects.filter((p) => getPortfolioCategoryKey(p.category) === getPortfolioCategoryKey(active));

  return (
  <section id="portfolio" className="py-28 md:py-36 bg-card">
    <div className="container">
      <div className="text-center mb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Projetos</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
          Portfólio Criativo
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-base md:text-lg text-foreground/70 font-light">
          Uma seleção de projetos que traduzem nossa visão criativa em identidade, movimento e resultados reais para marcas que querem se destacar.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] border rounded-full transition-colors ${
              active === c
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-transparent text-foreground/70 border-border hover:border-primary hover:text-primary"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((p, i) => (
          <div
            key={i}
            onClick={() => setSelected(p)}
            className="group relative aspect-[16/10] overflow-hidden rounded-2xl cursor-pointer"
          >
            {p.video ? (
              <video
                src={p.video}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : (
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            )}
            {/* Default state */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            {p.video && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-7 h-7 text-primary-foreground fill-primary-foreground ml-1" />
                </div>
              </div>
            )}
            <div className="absolute inset-0 flex items-end p-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-1">{p.category}</p>
                <h4 className="text-xl font-bold text-foreground">{p.name}</h4>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <a
          href="https://wa.me/5569974008683?text=Olá!%20Vi%20o%20portfólio%20do%20Studio%20F7%20e%20quero%20um%20projeto%20similar."
          target="_blank"
          rel="noopener"
          className="inline-block px-8 py-4 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-widest rounded-lg hover:brightness-110 transition"
        >
          Quero um Projeto Assim
        </a>
      </div>
    </div>

    <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
      <DialogContent className="max-w-fit w-auto p-0 bg-transparent border-0 shadow-none overflow-visible">
        <DialogTitle className="sr-only">{selected?.name ?? "Projeto"}</DialogTitle>
        <DialogDescription className="sr-only">{selected?.desc ?? ""}</DialogDescription>
        {selected && (
          <>
            {selected.video ? (
              <video
                src={selected.video}
                className="max-w-[95vw] max-h-[90vh] w-auto h-auto object-contain rounded-lg"
                autoPlay
                controls
                loop
                playsInline
              />
            ) : (
              <img
                src={selected.img}
                alt={selected.name}
                className="max-w-[95vw] max-h-[90vh] w-auto h-auto object-contain rounded-lg"
              />
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  </section>
  );
};

export default PortfolioSection;

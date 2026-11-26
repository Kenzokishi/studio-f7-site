export const portfolioCategories = [
  "Motion Design",
  "Design",
  "Identidade Visual",
  "Imobiliário",
  "Esporte",
  "Evento",
] as const;

const compactCategory = (category: string) =>
  category
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase();

const aliases = new Map<string, string>([
  ["motion", "Motion Design"],
  ["motion design", "Motion Design"],
  ["animacao", "Motion Design"],
  ["animacao motion", "Motion Design"],
  ["design", "Design"],
  ["designer", "Design"],
  ["arte", "Design"],
  ["artes", "Design"],
  ["social media", "Design"],
  ["identidade", "Identidade Visual"],
  ["identidade visual", "Identidade Visual"],
  ["id visual", "Identidade Visual"],
  ["branding", "Identidade Visual"],
  ["imobiliario", "Imobiliário"],
  ["imoveis", "Imobiliário"],
  ["esporte", "Esporte"],
  ["esportes", "Esporte"],
  ["evento", "Evento"],
  ["eventos", "Evento"],
]);

export const getPortfolioCategoryLabel = (category: string) => {
  const key = compactCategory(category);
  if (!key) return "Design";
  return aliases.get(key) ?? category.trim().replace(/\s+/g, " ");
};

export const getPortfolioCategoryKey = (category: string) =>
  compactCategory(getPortfolioCategoryLabel(category));

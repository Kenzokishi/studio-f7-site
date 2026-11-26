import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { clearAdminAccess, hasAdminAccess } from "@/lib/adminAccess";
import { getPortfolioCategoryLabel, portfolioCategories } from "@/lib/portfolioCategories";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2, Upload, LogOut } from "lucide-react";

type PortfolioItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  media_url: string;
  media_type: "image" | "video";
  sort_order: number;
};

type Brand = {
  id: string;
  name: string;
  logo_url: string;
  sort_order: number;
};

const BUCKET = "site-media";

const uploadFile = async (file: File, folder: string) => {
  const ext = file.name.split(".").pop();
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) throw error;
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return { url: data.publicUrl, path };
};

const getErrorMessage = (err: unknown) =>
  err instanceof Error ? err.message : "Erro ao salvar.";

const Admin = () => {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [aboutPhoto, setAboutPhoto] = useState<string>("");

  useEffect(() => {
    let active = true;
    hasAdminAccess().then((ok) => {
      if (!active) return;
      if (!ok) {
        navigate("/painel/login", { replace: true });
        return;
      }
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, [navigate]);

  const refresh = useCallback(async () => {
    const [p, b, s] = await Promise.all([
      supabase.from("portfolio_items").select("*").order("sort_order").order("created_at", { ascending: false }),
      supabase.from("brands").select("*").order("sort_order").order("created_at", { ascending: false }),
      supabase.from("site_settings").select("*").eq("key", "about_photo").maybeSingle(),
    ]);
    if (p.data) setItems(p.data as PortfolioItem[]);
    if (b.data) setBrands(b.data as Brand[]);
    if (s.data) setAboutPhoto(s.data.value);
  }, []);

  useEffect(() => {
    if (ready) refresh();
  }, [ready, refresh]);

  if (!ready) return null;

  const logout = async () => {
    await clearAdminAccess();
    navigate("/painel/login", { replace: true });
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="container py-5 flex items-center justify-between">
          <h1 className="font-display text-xl font-bold">Painel Studio F7</h1>
          <div className="flex gap-3">
            <a
              href="/"
              className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition"
            >
              Ver site
            </a>
            <button onClick={logout} className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition inline-flex items-center gap-1">
              <LogOut className="w-3 h-3" /> Sair
            </button>
          </div>
        </div>
      </header>

      <div className="container py-10">
        <Tabs defaultValue="portfolio">
          <TabsList className="mb-8">
            <TabsTrigger value="portfolio">Portfólio</TabsTrigger>
            <TabsTrigger value="brands">Marcas</TabsTrigger>
            <TabsTrigger value="about">Sobre</TabsTrigger>
          </TabsList>

          <TabsContent value="portfolio">
            <PortfolioTab items={items} refresh={refresh} />
          </TabsContent>
          <TabsContent value="brands">
            <BrandsTab brands={brands} refresh={refresh} />
          </TabsContent>
          <TabsContent value="about">
            <AboutTab current={aboutPhoto} refresh={refresh} />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
};

const PortfolioTab = ({ items, refresh }: { items: PortfolioItem[]; refresh: () => void }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Design");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return toast.error("Selecione um arquivo.");
    setBusy(true);
    try {
      const { url } = await uploadFile(file, "portfolio");
      const media_type = file.type.startsWith("video") ? "video" : "image";
      const { error } = await supabase.from("portfolio_items").insert({
        name,
        category: getPortfolioCategoryLabel(category),
        description,
        media_url: url,
        media_type,
      });
      if (error) throw error;
      toast.success("Projeto adicionado!");
      setName(""); setCategory("Design"); setDescription(""); setFile(null);
      (document.getElementById("portfolio-file") as HTMLInputElement).value = "";
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Remover este projeto?")) return;
    const { error } = await supabase.from("portfolio_items").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Removido.");
    refresh();
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <form onSubmit={submit} className="bg-card border border-border p-6 rounded-lg space-y-4 h-fit">
        <h2 className="font-display text-lg font-bold">Novo projeto</h2>
        <Field label="Nome"><input required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} /></Field>
        <Field label="Categoria">
          <select required value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls}>
            {portfolioCategories.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Descrição"><textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className={inputCls} /></Field>
        <Field label="Imagem ou vídeo">
          <input id="portfolio-file" type="file" accept="image/*,video/*" required onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="text-sm text-muted-foreground" />
        </Field>
        <button type="submit" disabled={busy} className="w-full px-6 py-3 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-widest rounded-md hover:brightness-110 transition disabled:opacity-50 inline-flex items-center justify-center gap-2">
          <Upload className="w-4 h-4" /> {busy ? "Enviando..." : "Adicionar"}
        </button>
      </form>

      <div className="space-y-3">
        <h2 className="font-display text-lg font-bold">Projetos cadastrados ({items.length})</h2>
        {items.length === 0 && <p className="text-sm text-muted-foreground">Nenhum projeto cadastrado ainda.</p>}
        {items.map((it) => (
          <div key={it.id} className="flex gap-4 bg-card border border-border p-3 rounded-lg">
            <div className="w-24 h-16 shrink-0 rounded overflow-hidden bg-background">
              {it.media_type === "video" ? (
                <video src={it.media_url} className="w-full h-full object-cover" muted />
              ) : (
                <img src={it.media_url} alt={it.name} className="w-full h-full object-cover" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs uppercase tracking-widest text-primary">{getPortfolioCategoryLabel(it.category)}</p>
              <p className="font-semibold truncate">{it.name}</p>
              <p className="text-xs text-muted-foreground line-clamp-1">{it.description}</p>
            </div>
            <button onClick={() => remove(it.id)} className="text-muted-foreground hover:text-destructive transition self-start"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
};

const BrandsTab = ({ brands, refresh }: { brands: Brand[]; refresh: () => void }) => {
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return toast.error("Selecione um logo.");
    setBusy(true);
    try {
      const { url } = await uploadFile(file, "brands");
      const { error } = await supabase.from("brands").insert({ name, logo_url: url });
      if (error) throw error;
      toast.success("Marca adicionada!");
      setName(""); setFile(null);
      (document.getElementById("brand-file") as HTMLInputElement).value = "";
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Remover esta marca?")) return;
    const { error } = await supabase.from("brands").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Removida.");
    refresh();
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <form onSubmit={submit} className="bg-card border border-border p-6 rounded-lg space-y-4 h-fit">
        <h2 className="font-display text-lg font-bold">Nova marca</h2>
        <Field label="Nome"><input required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} /></Field>
        <Field label="Logo">
          <input id="brand-file" type="file" accept="image/*" required onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="text-sm text-muted-foreground" />
        </Field>
        <button type="submit" disabled={busy} className="w-full px-6 py-3 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-widest rounded-md hover:brightness-110 transition disabled:opacity-50 inline-flex items-center justify-center gap-2">
          <Upload className="w-4 h-4" /> {busy ? "Enviando..." : "Adicionar"}
        </button>
      </form>

      <div className="space-y-3">
        <h2 className="font-display text-lg font-bold">Marcas cadastradas ({brands.length})</h2>
        {brands.length === 0 && <p className="text-sm text-muted-foreground">Nenhuma marca cadastrada ainda.</p>}
        {brands.map((b) => (
          <div key={b.id} className="flex gap-4 items-center bg-card border border-border p-3 rounded-lg">
            <div className="w-20 h-16 shrink-0 rounded overflow-hidden bg-background flex items-center justify-center">
              <img src={b.logo_url} alt={b.name} className="w-full h-full object-contain p-2" />
            </div>
            <p className="flex-1 font-semibold">{b.name}</p>
            <button onClick={() => remove(b.id)} className="text-muted-foreground hover:text-destructive transition"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
};

const AboutTab = ({ current, refresh }: { current: string; refresh: () => void }) => {
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return toast.error("Selecione uma imagem.");
    setBusy(true);
    try {
      const { url } = await uploadFile(file, "about");
      const { error } = await supabase.from("site_settings").upsert({ key: "about_photo", value: url, updated_at: new Date().toISOString() });
      if (error) throw error;
      toast.success("Foto atualizada!");
      setFile(null);
      (document.getElementById("about-file") as HTMLInputElement).value = "";
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <form onSubmit={submit} className="bg-card border border-border p-6 rounded-lg space-y-4 h-fit">
        <h2 className="font-display text-lg font-bold">Foto da seção "Quem somos"</h2>
        <p className="text-sm text-muted-foreground">Se não houver foto enviada, a foto original do site é mantida.</p>
        <Field label="Nova foto">
          <input id="about-file" type="file" accept="image/*" required onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="text-sm text-muted-foreground" />
        </Field>
        <button type="submit" disabled={busy} className="w-full px-6 py-3 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-widest rounded-md hover:brightness-110 transition disabled:opacity-50 inline-flex items-center justify-center gap-2">
          <Upload className="w-4 h-4" /> {busy ? "Enviando..." : "Atualizar foto"}
        </button>
      </form>

      <div>
        <h2 className="font-display text-lg font-bold mb-3">Foto atual</h2>
        {current ? (
          <img src={current} alt="Foto atual" className="w-full max-w-sm rounded-lg border border-border" />
        ) : (
          <p className="text-sm text-muted-foreground">Usando a foto original do site.</p>
        )}
      </div>
    </div>
  );
};

const inputCls = "w-full px-4 py-2.5 bg-background border border-border rounded-md text-foreground focus:outline-none focus:border-primary text-sm";
const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label className="text-xs uppercase tracking-widest text-muted-foreground block mb-1.5">{label}</label>
    {children}
  </div>
);

export default Admin;

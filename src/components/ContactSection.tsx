import { useState } from "react";
import { Instagram, Mail } from "lucide-react";

const ContactSection = () => {
  const [form, setForm] = useState({ nome: "", empresa: "", servico: "", mensagem: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Olá Levi! Meu nome é ${form.nome}. Empresa: ${form.empresa || "N/A"}. Serviço: ${form.servico}. Mensagem: ${form.mensagem || "N/A"}`;
    window.open(`https://wa.me/5569974008683?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section id="contato" className="py-28 md:py-36 bg-card">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Contato</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 text-foreground">
              Vamos construir algo{" "}
              <span className="italic text-primary">incrível juntos</span>
            </h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              Preencha o formulário ou fale diretamente pelo WhatsApp. Responderei em até 24 horas.
            </p>

            <div className="space-y-4">
              <a href="https://wa.me/5569974008683" target="_blank" rel="noopener" className="flex items-center gap-4 p-5 border border-border hover:border-primary/50 transition-colors">
                <div className="w-10 h-10 bg-green-600/20 flex items-center justify-center text-green-500">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">WhatsApp</p>
                  <p className="text-xs text-muted-foreground">+55 (69) 9 7400-8683</p>
                </div>
              </a>
              <a href="https://instagram.com/studdiof7" target="_blank" rel="noopener" className="flex items-center gap-4 p-5 border border-border hover:border-primary/50 transition-colors">
                <div className="w-10 h-10 bg-primary/10 flex items-center justify-center text-primary">
                  <Instagram size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Instagram</p>
                  <p className="text-xs text-muted-foreground">@studdiof7</p>
                </div>
              </a>
              <a href="mailto:studdiof7@gmail.com" className="flex items-center gap-4 p-5 border border-border hover:border-primary/50 transition-colors">
                <div className="w-10 h-10 bg-primary/10 flex items-center justify-center text-primary">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">E-mail</p>
                  <p className="text-xs text-muted-foreground">studdiof7@gmail.com</p>
                </div>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="bg-background p-8 md:p-10 border border-border">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Nome completo</label>
                <input
                  type="text"
                  required
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  placeholder="Seu nome"
                  className="w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Empresa / Marca</label>
                <input
                  type="text"
                  value={form.empresa}
                  onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                  placeholder="Nome da sua empresa"
                  className="w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Serviço</label>
                <select
                  required
                  value={form.servico}
                  onChange={(e) => setForm({ ...form, servico: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="" disabled>Selecione um serviço</option>
                  <option value="Social Media">Social Media</option>
                  <option value="Tráfego Pago">Tráfego Pago</option>
                  <option value="Criação de Site">Criação de Site</option>
                  <option value="Branding">Branding</option>
                  <option value="Produção Visual">Produção Visual</option>
                  <option value="Gestão de Conteúdo">Gestão de Conteúdo</option>
                  <option value="Consultoria">Consultoria</option>
                  <option value="Pacote Completo">Pacote Completo</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Mensagem</label>
                <textarea
                  rows={4}
                  value={form.mensagem}
                  onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                  placeholder="Conte sobre sua marca..."
                  className="w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-4 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-widest rounded-lg hover:brightness-110 transition"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

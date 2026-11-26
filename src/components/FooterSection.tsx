const FooterSection = () => (
  <footer className="py-16 border-t border-border">
    <div className="container">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#home" className="text-2xl font-bold tracking-wider text-foreground">
          STUDIO F7<span className="text-primary">.</span>
        </a>
        <p className="text-xs text-muted-foreground uppercase tracking-widest">
          © {new Date().getFullYear()} Studio F7 — Todos os direitos reservados
        </p>
        <div className="flex items-center gap-8">
          <a href="https://instagram.com/studdiof7" target="_blank" rel="noopener" className="text-xs text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">
            Instagram
          </a>
          <a href="https://wa.me/5569974008683" target="_blank" rel="noopener" className="text-xs text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default FooterSection;

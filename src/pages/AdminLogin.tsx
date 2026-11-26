import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { hasAdminAccess } from "@/lib/adminAccess";
import { toast } from "sonner";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    hasAdminAccess().then((ok) => {
      if (ok) navigate("/painel", { replace: true });
    });
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (error) {
      toast.error("E-mail ou senha incorretos.");
      return;
    }

    navigate("/painel", { replace: true });
  };

  const field =
    "w-full mt-2 px-4 py-3 bg-background border border-border rounded-md text-foreground focus:outline-none focus:border-primary";

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-card border border-border p-8 rounded-lg space-y-5"
      >
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Painel Studio F7</h1>
          <p className="text-sm text-muted-foreground mt-1">Acesso do cliente</p>
        </div>
        <div>
          <label htmlFor="admin-email" className="text-xs uppercase tracking-widest text-muted-foreground">E-mail</label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="admin-password" className="text-xs uppercase tracking-widest text-muted-foreground">Senha</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={field}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-widest rounded-md hover:brightness-110 transition disabled:opacity-50"
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </main>
  );
};

export default AdminLogin;

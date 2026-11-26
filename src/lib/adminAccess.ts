import { supabase } from "@/integrations/supabase/client";

/** O painel só abre com uma sessão válida do Supabase Auth. */
export const hasAdminAccess = async () => {
  const { data } = await supabase.auth.getSession();
  return Boolean(data.session);
};

export const clearAdminAccess = async () => {
  await supabase.auth.signOut();
};

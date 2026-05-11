import { useEffect, useMemo, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

type AuthState = {
  loading: boolean;
  session: Session | null;
  user: User | null;
};

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    loading: true,
    session: null,
    user: null,
  });

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setState({ loading: false, session, user: session?.user ?? null });
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setState({ loading: false, session, user: session?.user ?? null });
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  const authActions = useMemo(
    () => ({
      async signOut() {
        await supabase.auth.signOut();
      },
    }),
    [],
  );

  return { ...state, ...authActions };
}

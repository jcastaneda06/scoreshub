"use client";

import {
  createContext,
  FC,
  PropsWithChildren,
  useEffect,
  useState,
} from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";
type AppConfig = {
  session: Session | null;
} | null;

export const AppContext = createContext<AppConfig>(null);

export const ConfigProvider: FC<PropsWithChildren> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const getUserSession = async () => {
      const s = await supabase.auth
        .getSession()
        .then((res) => res.data.session);

      setSession(s);
    };

    getUserSession();
  }, []);
  return <AppContext value={{ session }}>{children}</AppContext>;
};

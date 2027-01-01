import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase, supabaseConfigured } from "./supabaseClient";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
 const [user,setUser]=useState(null); const [sessionLoading,setSessionLoading]=useState(supabaseConfigured);
 useEffect(()=>{ if(!supabaseConfigured){setSessionLoading(false);return undefined;} let active=true;
  supabase.auth.getSession().then(({data,error})=>{if(!active)return;if(error)console.error(error);setUser(data?.session?.user||null);setSessionLoading(false);});
  const {data:listener}=supabase.auth.onAuthStateChange((_event,session)=>{setUser(session?.user||null);setSessionLoading(false);});
  return ()=>{active=false;listener.subscription.unsubscribe();};
 },[]);
 return <AuthContext.Provider value={{user,sessionLoading,supabaseConfigured,supabase}}>{children}</AuthContext.Provider>;
}
export function useAuth(){const value=useContext(AuthContext);if(!value)throw new Error("useAuth must be inside AuthProvider");return value;}

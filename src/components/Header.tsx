import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Header() {
  const [logo, setLogo] = useState("/default-logo.png");

  useEffect(() => {
    fetchLogo();
  }, []);

  async function fetchLogo() {
    const { data } = await supabase.from("settings").select("logo_url").single();
    if (data?.logo_url) setLogo(data.logo_url);
  }

  return (
    <header>
      <img src={logo} alt="Logo" height={40} />
    </header>
  );
}
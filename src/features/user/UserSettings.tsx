import React, { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import { toast } from "react-toastify";

export default function UserSettings() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      setUser(user);
      setName(user.user_metadata?.name || "");
      setPhoto(user.user_metadata?.photo || "");
    }
  }

  async function handleSave() {
    const { error } = await supabase.auth.updateUser({
      data: { name, photo }
    });
    if (error) toast.error("Erro ao salvar configurações");
    else toast.success("Configurações salvas!");
  }

  return (
    <div>
      <h2>Configurações da Conta</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome" />
      <input value={photo} onChange={(e) => setPhoto(e.target.value)} placeholder="URL da foto" />
      <button onClick={handleSave}>Salvar</button>
    </div>
  );
}

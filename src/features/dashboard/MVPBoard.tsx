import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function MVPBoard() {
  const [mvpMale, setMvpMale] = useState(null);
  const [mvpFemale, setMvpFemale] = useState(null);

  useEffect(() => {
    fetchMVPs();
  }, []);

  async function fetchMVPs() {
    // Pega dados e separa por gênero
    const { data, error } = await supabase.from("players").select("*");
    if (error) return;

    const malePlayers = data.filter((p) => p.gender === "M");
    const femalePlayers = data.filter((p) => p.gender === "F");

    const topMale = malePlayers.sort((a, b) => b.score - a.score)[0];
    const topFemale = femalePlayers.sort((a, b) => b.score - a.score)[0];

    setMvpMale(topMale);
    setMvpFemale(topFemale);
  }

  return (
    <div>
      <h2>MVPs da Temporada</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        {mvpMale && (
          <div>
            <h3>Masculino</h3>
            <p>{mvpMale.name}</p>
            <p>Pontuação: {mvpMale.score}</p>
          </div>
        )}
        {mvpFemale && (
          <div>
            <h3>Feminino</h3>
            <p>{mvpFemale.name}</p>
            <p>Pontuação: {mvpFemale.score}</p>
          </div>
        )}
      </div>
    </div>
  );
}

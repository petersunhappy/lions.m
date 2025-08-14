import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

// Mock de jogadores e estatísticas
const mockPlayers = [
  {
    id: 1,
    name: "Alice",
    sex: "F",
    stats: [
      { date: "2025-07-01", performance: 8, accuracy: 90 },
      { date: "2025-07-02", performance: 9, accuracy: 92 },
      { date: "2025-07-03", performance: 9.5, accuracy: 95 },
    ],
  },
  {
    id: 2,
    name: "Bob",
    sex: "M",
    stats: [
      { date: "2025-07-01", performance: 7, accuracy: 80 },
      { date: "2025-07-02", performance: 7.5, accuracy: 85 },
      { date: "2025-07-03", performance: 8, accuracy: 88 },
    ],
  },
  {
    id: 3,
    name: "Carol",
    sex: "F",
    stats: [
      { date: "2025-07-01", performance: 9, accuracy: 93 },
      { date: "2025-07-02", performance: 9.2, accuracy: 95 },
      { date: "2025-07-03", performance: 9.5, accuracy: 97 },
    ],
  },
  {
    id: 4,
    name: "David",
    sex: "M",
    stats: [
      { date: "2025-07-01", performance: 6.5, accuracy: 70 },
      { date: "2025-07-02", performance: 7, accuracy: 75 },
      { date: "2025-07-03", performance: 7.5, accuracy: 78 },
    ],
  },
];

export default function PlayerStats() {
  const [selectedPlayer, setSelectedPlayer] = useState(mockPlayers[0]);

  // Identificar MVP
  const femaleMVP = mockPlayers
    .filter(p => p.sex === "F")
    .sort((a, b) => b.stats[b.stats.length - 1].performance - a.stats[a.stats.length - 1].performance)[0];

  const maleMVP = mockPlayers
    .filter(p => p.sex === "M")
    .sort((a, b) => b.stats[b.stats.length - 1].performance - a.stats[a.stats.length - 1].performance)[0];

  const getSummary = (player: typeof mockPlayers[0]) => {
    const lastPerf = player.stats[player.stats.length - 1].performance;
    if (lastPerf >= 9) return "Excelente! Melhorando muito.";
    if (lastPerf >= 7) return "Bom desempenho, mas pode melhorar.";
    return "Atenção! Necessita foco nos treinos.";
  };

  return (
    <div className="p-4 border rounded shadow bg-white space-y-4">
      <h2 className="text-lg font-bold mb-2">Estatísticas dos Jogadores</h2>

      <div className="grid md:grid-cols-2 gap-4">
        {mockPlayers.map(player => (
          <div
            key={player.id}
            className="p-3 border rounded cursor-pointer hover:bg-gray-100"
            onClick={() => setSelectedPlayer(player)}
          >
            <p className="font-semibold">{player.name}</p>
            <p>Última performance: {player.stats[player.stats.length - 1].performance}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 border rounded bg-gray-50">
        <h3 className="text-md font-bold mb-2">{selectedPlayer.name} - Desempenho</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={selectedPlayer.stats}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="performance" stroke="#8884d8" />
            <Line type="monotone" dataKey="accuracy" stroke="#82ca9d" />
          </LineChart>
        </ResponsiveContainer>
        <p className="mt-2 font-semibold">Resumo: {getSummary(selectedPlayer)}</p>
      </div>

      <div className="mt-4 p-3 border rounded bg-gray-50">
        <h3 className="text-md font-bold mb-2">MVP</h3>
        <p>Feminino: {femaleMVP.name} ({femaleMVP.stats[femaleMVP.stats.length - 1].performance})</p>
        <p>Masculino: {maleMVP.name} ({maleMVP.stats[maleMVP.stats.length - 1].performance})</p>
      </div>
    </div>
  );
}

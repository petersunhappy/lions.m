import React from "react";

const mockNotifications = [
  { id: 1, date: "2025-08-14", message: "Treino hoje às 18h" },
  { id: 2, date: "2025-08-15", message: "Jogo amanhã na Quadra B" },
  { id: 3, date: "2025-08-16", message: "Novo evento adicionado ao calendário" },
];

export default function Notifications() {
  return (
    <div className="bg-yellow-100 p-4 rounded-lg shadow">
      <h2 className="text-lg font-bold mb-2">Notificações</h2>
      <ul>
        {mockNotifications.map((note) => (
          <li key={note.id} className="border-b py-1">
            <strong>{note.date}:</strong> {note.message}
          </li>
        ))}
      </ul>
    </div>
  );
}

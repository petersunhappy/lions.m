import React from "react";

const mockEvents = [
  { id: 1, title: "Treino de Arremesso", date: "2025-08-14" },
  { id: 2, title: "Jogo Amistoso", date: "2025-08-16" },
  { id: 3, title: "Reunião Técnica", date: "2025-08-18" },
];

export default function Calendar() {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-lg font-bold mb-2">Próximos Eventos</h2>
      <ul>
        {mockEvents.map((event) => (
          <li key={event.id} className="border-b py-2">
            <strong>{event.date}</strong> - {event.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

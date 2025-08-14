import { useState } from "react";

interface Event {
  date: string;
  title: string;
}

export default function CalendarEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");

  const addEvent = () => {
    if (!newTitle || !newDate) return;
    setEvents([...events, { date: newDate, title: newTitle }]);
    setNewTitle("");
    setNewDate("");
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">Calendário de Eventos</h2>
      <div className="flex gap-2 mb-4">
        <input
          type="date"
          value={newDate}
          onChange={(e) => setNewDate(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Título do evento"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <button
          onClick={addEvent}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Adicionar
        </button>
      </div>
      <ul className="list-disc list-inside">
        {events.map((ev, i) => (
          <li key={i}>
            <strong>{ev.date}</strong> - {ev.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

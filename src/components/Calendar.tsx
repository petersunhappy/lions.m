import { calendarEvents } from "../data/mockData";

export default function Calendar() {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-lg font-bold mb-2">Próximos Eventos</h2>
      <ul>
        {calendarEvents.map((event, index) => (
          <li key={index} className="border-b py-2">
            <strong>{event.date}</strong> - {event.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

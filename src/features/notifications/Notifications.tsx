import { useState } from "react";

export default function Notifications() {
  const [notifications, setNotifications] = useState<string[]>([]);
  const [newNotification, setNewNotification] = useState("");

  const sendNotification = () => {
    if (newNotification.trim() === "") return;
    setNotifications([newNotification, ...notifications]);
    setNewNotification("");
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">Notificações</h2>
      <div className="flex gap-2 mb-4">
        <input
          placeholder="Escreva a notificação"
          value={newNotification}
          onChange={(e) => setNewNotification(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <button
          onClick={sendNotification}
          className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
        >
          Enviar
        </button>
      </div>
      <ul className="list-disc list-inside">
        {notifications.map((note, i) => (
          <li key={i}>{note}</li>
        ))}
      </ul>
    </div>
  );
}

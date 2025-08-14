import React, { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function NotificationsAdmin() {
  const [notifications, setNotifications] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchNotifications();
  }, []);

  async function fetchNotifications() {
    const { data } = await supabase.from("notifications").select("*").order("created_at", { ascending: false });
    setNotifications(data || []);
  }

  async function sendNotification() {
    if (!message) return;
    await supabase.from("notifications").insert([{ message, created_at: new Date() }]);
    setMessage("");
    fetchNotifications();
  }

  return (
    <div>
      <h2>Enviar Notificação</h2>
      <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Digite sua notificação" />
      <button onClick={sendNotification}>Enviar</button>

      <h3>Histórico</h3>
      <ul>
        {notifications.map((n) => (
          <li key={n.id}>{n.message}</li>
        ))}
      </ul>
    </div>
  );
}

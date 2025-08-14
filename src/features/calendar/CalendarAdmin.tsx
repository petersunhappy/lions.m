import React, { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function CalendarAdmin() {
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    fetchEvents();
  }, []);

  async function fetchEvents() {
    const { data } = await supabase.from("calendar").select("*");
    setEvents(data || []);
  }

  async function addEvent() {
    if (!title || !date) return;
    await supabase.from("calendar").insert([{ title, date }]);
    setTitle("");
    setDate("");
    fetchEvents();
  }

  return (
    <div>
      <h1>Calendário</h1>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Título" />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <button onClick={addEvent}>Adicionar</button>
      <ul>
        {events.map((ev) => (
          <li key={ev.id}>{ev.date} - {ev.title}</li>
        ))}
      </ul>
    </div>
  );
}
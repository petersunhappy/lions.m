import React, { useState } from "react";
import { toast } from "react-toastify";

export default function ExerciseAdminMock() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [exercises, setExercises] = useState<
    { id: number; title: string; description: string; created_at: string }[]
  >([]);

  function handleAddExercise(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !description) {
      toast.error("Preencha todos os campos");
      return;
    }

    const newExercise = {
      id: Date.now(),
      title,
      description,
      created_at: new Date().toLocaleString()
    };

    setExercises((prev) => [...prev, newExercise]);
    toast.success("Exercício adicionado!");

    setTitle("");
    setDescription("");
  }

  function handleDeleteExercise(id: number) {
    setExercises((prev) => prev.filter((ex) => ex.id !== id));
    toast.info("Exercício removido");
  }

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Administração de Exercícios</h1>

      <form onSubmit={handleAddExercise} className="mb-6">
        <input
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />
        <textarea
          placeholder="Descrição"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Adicionar Exercício
        </button>
      </form>

      {exercises.length === 0 ? (
        <p className="text-gray-500">Nenhum exercício adicionado</p>
      ) : (
        <ul className="space-y-2">
          {exercises.map((ex) => (
            <li
              key={ex.id}
              className="p-3 border rounded flex justify-between items-center"
            >
              <div>
                <h2 className="font-semibold">{ex.title}</h2>
                <p className="text-sm text-gray-600">{ex.description}</p>
                <span className="text-xs text-gray-400">
                  Criado em: {ex.created_at}
                </span>
              </div>
              <button
                onClick={() => handleDeleteExercise(ex.id)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

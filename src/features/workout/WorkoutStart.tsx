import { useState, useRef } from "react";

export default function WorkoutStart() {
  const [isStarted, setIsStarted] = useState(false);
  const [time, setTime] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startWorkout = () => {
    setIsStarted(true);
    setTime(0);

    // Evita criar vários intervalos
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  const stopWorkout = () => {
    setIsStarted(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  return (
    <div className="p-4 border rounded text-center">
      <h2 className="text-lg font-bold mb-2">🏋️ Treino</h2>

      {!isStarted ? (
        <button
          onClick={startWorkout}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Iniciar Treino
        </button>
      ) : (
        <div>
          <p className="mb-2">Tempo de treino: {time}s</p>
          <button
            onClick={stopWorkout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Finalizar Treino
          </button>
        </div>
      )}
    </div>
  );
}

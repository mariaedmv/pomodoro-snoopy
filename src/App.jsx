import { useState, useEffect } from "react";

export default function App() {
  const [nome, setNome] = useState("");
  const [time, setTime] = useState(25 * 60); // 25 minutos foco
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState("focus"); // "focus" ou "break"

  // Timer e alternância automática de fases
  useEffect(() => {
    let timer;
    if (isRunning && time > 0) {
      timer = setInterval(() => setTime(prev => prev - 1), 1000);
    } else if (isRunning && time === 0) {
      if (phase === "focus") {
        setPhase("break");
        setTime(5 * 60); // 5 minutos de intervalo
      } else {
        setPhase("focus");
        setTime(25 * 60); // 25 minutos de foco
      }
    }
    return () => clearInterval(timer);
  }, [isRunning, time, phase]);

  // Formatar tempo MM:SS
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
  }

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setPhase("focus");
    setTime(25 * 60);
    setIsRunning(false);
  };

  return (
    <div className="relative h-screen w-screen flex items-center justify-center overflow-hidden bg-yellow-100">
      {/* GIF de fundo */}
      <img 
        src="/snoopy.gif" 
        alt="Snoopy animado" 
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      {/* Conteúdo central */}
      <div className="relative z-10 flex flex-col items-center justify-center p-6 bg-white bg-opacity-80 rounded-3xl shadow-xl">
        {/* Título */}
        <h1 className="text-5xl font-bold mb-4 text-center text-pink-400">Pomodoro do Snoopy</h1>

        {/* Campo de nome */}
        <input
          type="text"
          placeholder="Digite seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="px-4 py-2 border-2 border-pink-400 rounded-2xl shadow focus:outline-none mb-4 w-64 text-center placeholder-pink-200"
        />

        {/* Saudação dinâmica */}
        {nome && (
          <p className="text-xl mb-2 text-center">
            {phase === "focus" ? `Olá, ${nome}! Hora de focar! 💪` : `Olá, ${nome}! Intervalo curto! ☕`}
          </p>
        )}

        {/* Timer */}
        <div className="text-6xl font-mono mb-6 text-center">{formatTime(time)}</div>

        {/* Botões */}
        <div className="flex gap-4">
          <button 
            onClick={toggleTimer} 
            className="px-6 py-2 bg-pink-300 text-white rounded-2xl hover:bg-pink-400 transition font-semibold"
          >
            {isRunning ? "Pausar" : "Iniciar"}
          </button>
          <button 
            onClick={resetTimer} 
            className="px-6 py-2 bg-pink-300 text-white rounded-2xl hover:bg-pink-400 transition font-semibold"
          >
            Resetar
          </button>
        </div>
      </div>
    </div>
  );
}


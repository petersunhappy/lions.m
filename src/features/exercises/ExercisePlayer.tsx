function handleStart() {
  if (exercises.length === 0) {
    toast.error("Nenhum exercício disponível");
    return;
  }
  setCurrentIndex(0);
  setIsPlaying(true);
}

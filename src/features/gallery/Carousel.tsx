import { useState } from "react";

export default function Carousel() {
  const [images, setImages] = useState<string[]>([
    "https://via.placeholder.com/300x200",
    "https://via.placeholder.com/300x200",
    "https://via.placeholder.com/300x200",
  ]);
  const [newImage, setNewImage] = useState("");
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % images.length);
  const prev = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);
  const addImage = () => {
    if (newImage.trim() === "") return;
    setImages([...images, newImage]);
    setNewImage("");
  };

  return (
    <div className="p-4 text-center">
      <h2 className="text-lg font-bold mb-2">Galeria</h2>
      <div className="flex justify-center items-center gap-4">
        <button onClick={prev}>⬅</button>
        <img src={images[current]} alt="slide" className="w-64 h-40 object-cover rounded" />
        <button onClick={next}>➡</button>
      </div>
      <div className="mt-4 flex gap-2">
        <input
          className="border p-2 rounded w-full"
          placeholder="URL da imagem"
          value={newImage}
          onChange={(e) => setNewImage(e.target.value)}
        />
        <button
          onClick={addImage}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Adicionar
        </button>
      </div>
    </div>
  );
}

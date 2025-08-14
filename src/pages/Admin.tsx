import Carousel from "../components/Carousel";
import Gallery from "../components/Gallery";

export default function Admin() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Painel de Administração</h1>

      <section>
        <h2 className="text-lg font-bold mb-2">Editar Carrossel</h2>
        <Carousel />
      </section>

      <section>
        <h2 className="text-lg font-bold mb-2">Editar Galeria</h2>
        <Gallery />
      </section>
    </div>
  );
}

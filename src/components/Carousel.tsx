import { carouselImages } from "../data/mockData";

export default function Carousel() {
  return (
    <div className="w-full max-w-4xl mx-auto overflow-hidden rounded-lg shadow-lg">
      {carouselImages.map((item) => (
        <div key={item.id} className="relative">
          <img src={item.url} alt={item.title} className="w-full h-64 object-cover" />
          <div className="absolute bottom-0 bg-black bg-opacity-50 text-white w-full p-2">
            {item.title}
          </div>
        </div>
      ))}
    </div>
  );
}

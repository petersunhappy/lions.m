import { statsData } from "../data/mockData";

export default function Stats() {
  return (
    <div className="grid grid-cols-3 gap-4 text-center my-6">
      {statsData.map((stat, i) => (
        <div key={i} className="bg-gray-100 p-4 rounded-lg shadow">
          <h2 className="text-2xl font-bold">{stat.value}</h2>
          <p className="text-gray-600">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

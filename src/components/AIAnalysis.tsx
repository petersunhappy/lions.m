import { aiAnalysis } from "../data/mockData";

export default function AIAnalysis() {
  return (
    <div className="bg-blue-100 p-4 rounded-lg shadow">
      <h2 className="text-lg font-bold mb-2">Análise da IA</h2>
      <p className="mb-2">{aiAnalysis.summary}</p>
      <p className="font-semibold">Recomendação: {aiAnalysis.recommendation}</p>
    </div>
  );
}

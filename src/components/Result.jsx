import React from "react";
import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function Result({ scores, onRestart }) {
  const { creativity, logic, structure } = scores;

  const maxScore = Math.max(creativity, logic, structure);
  let type = "平衡型开发者";
  let icon = "⚙️";

  if (maxScore === creativity) {
    type = "创意型开发者";
    icon = "🎨";
  } else if (maxScore === logic) {
    type = "逻辑型开发者";
    icon = "🧠";
  } else if (maxScore === structure) {
    type = "结构型开发者";
    icon = "🏗️";
  }

  const data = {
    labels: ["creativity", "logic", "structure"],
    datasets: [
      {
        label: "Code Personality",
        data: [creativity, logic, structure],
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    scales: {
      r: {
        angleLines: { color: "rgba(255,255,255,0.2)" },
        grid: { color: "rgba(255,255,255,0.2)" },
        pointLabels: { color: "#fff", font: { size: 14 } },
        suggestedMin: 0,
        suggestedMax: 3,
        ticks: { display: false },
      },
    },
    plugins: { legend: { display: false } },
  };

  return (
    <div className="text-center text-white">
      <h2 className="text-3xl mb-4">你的代码人格是：</h2>
      <h3 className="text-4xl font-bold mb-6">{icon} {type}</h3>

      <div className="w-80 mx-auto mb-8">
        <Radar data={data} options={options} />
      </div>

      <button
        onClick={onRestart}
        className="bg-white text-purple-700 py-2 px-6 rounded-lg shadow hover:bg-purple-100 transition"
      >
        再测一次
      </button>
    </div>
  );
}

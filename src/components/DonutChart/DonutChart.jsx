import { Doughnut } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
Chart.register(ArcElement, Tooltip, Legend);

export default function DonutChart({ todo, inProgress, done }) {
  const data = {
    labels: ["To Do", "In Progress", "Done"],
    datasets: [
      {
        data: [todo, inProgress, done],
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56"],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        display: true,
        position: "right",
        align: "center",
        labels: {
          boxWidth: 20,
          padding: 20,
        },
      },
      tooltip: {
        callbacks: {
          label: function (ctx) {
            const value = ctx.parsed;

            return `${ctx.label}: ${value} `;
          },
        },
      },
    },
    maintainAspectRatio: false,
    cutout: "70%",
  };

  return (
    <div className="w-full flex items-center h-32">
      <Doughnut data={data} options={options} />
    </div>
  );
}

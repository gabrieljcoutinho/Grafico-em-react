import React, { useState, useRef, useMemo, useCallback, useEffect } from "react";
import { Line, Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  PieController,
  ArcElement,
  BarController,
  BarElement,
  Legend,
  Tooltip,
} from "chart.js";
import initialProductionData from "../data/graficoHomeApi.json";
import "../../src/css/grafico.css";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  PieController,
  ArcElement,
  BarController,
  BarElement,
  Legend,
  Tooltip
);

const COLORS = ["#ADD8E6", "#87CEFA", "#00BFFF", "#1E90FF", "rgba(31,81,255,0.7)", "#0000FF", "#000080"];

const Home = () => {
  const [currentChartType, setCurrentChartType] = useState(() => localStorage.getItem("preferredChartType") || "line");
  const [chosenDatasetIndex, setChosenDatasetIndex] = useState(0);
  const chartRef = useRef(null);

  useEffect(() => {
    if (initialProductionData.datasetsOptions?.length) {
      setChosenDatasetIndex(Math.floor(Math.random() * initialProductionData.datasetsOptions.length));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("preferredChartType", currentChartType);
  }, [currentChartType]);

  const productionData = useMemo(() => {
    if (!initialProductionData.datasetsOptions) return { labels: [], datasets: [] };
    const chosen = initialProductionData.datasetsOptions[chosenDatasetIndex] || initialProductionData.datasetsOptions[0];
    return {
      labels: initialProductionData.labels,
      datasets: [
        {
          label: chosen.label,
          data: chosen.data,
          borderColor: "#0FF0FC",
          backgroundColor: "rgba(15,240,252,0.3)",
          fill: true,
          tension: 0.3,
        },
      ],
    };
  }, [chosenDatasetIndex]);

  const commonChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: "#fff",
          },
        },
        tooltip: {
          backgroundColor: "rgba(0,0,0,0.8)",
          bodyColor: "#fff",
          titleColor: "#fff",
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Hora",
            color: "#fff",
          },
          ticks: { color: "#fff" },
          grid: { color: "rgba(255,255,255,0.1)" },
        },
        y: {
          title: {
            display: true,
            text: "Produção (kWh)",
            color: "#fff",
          },
          ticks: { color: "#fff" },
          grid: { color: "rgba(255,255,255,0.1)" },
        },
      },
    }),
    []
  );

  const getChartData = useCallback(
    (type) => {
      if (!productionData.datasets?.length) return { labels: [], datasets: [] };
      const base = productionData.datasets[0];
      const common = { label: base.label, data: base.data, borderColor: "#1E90FF", borderWidth: 1 };
      if (type === "line")
        return {
          labels: productionData.labels,
          datasets: [{ ...common, backgroundColor: "rgba(30,144,255,0.2)", fill: true, tension: 0.3 }],
        };
      if (type === "bar")
        return { labels: productionData.labels, datasets: [{ ...common, backgroundColor: COLORS }] };
      if (type === "pie") {
        const lLabels = productionData.labels.slice(0, 7),
          lData = base.data.slice(0, 7);
        return {
          labels: lLabels,
          datasets: [{ ...common, data: lData, backgroundColor: COLORS.slice(0, lLabels.length) }],
        };
      }
      return productionData;
    },
    [productionData]
  );

  const ChartComponent = useMemo(() => ({ line: Line, bar: Bar, pie: Pie })[currentChartType], [currentChartType]);

  return (
    <div className="chart-page">
      <h2 className="chart-title">Produção de Energia Solar</h2>
      <div className="chart-type-selector">
        {["line", "bar", "pie"].map((t) => (
          <button key={t} onClick={() => setCurrentChartType(t)} className={currentChartType === t ? "active" : ""}>
            {t === "line" ? "Linha" : t === "bar" ? "Barra" : "Pizza"}
          </button>
        ))}
      </div>
      <div className="chart-container">
        {ChartComponent && <ChartComponent data={getChartData(currentChartType)} options={commonChartOptions} ref={chartRef} />}
      </div>
    </div>
  );
};

export default Home;

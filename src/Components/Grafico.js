import React, { useState, useRef, useMemo, useCallback } from 'react';
import { Line, Pie, Bar } from 'react-chartjs-2';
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
  Tooltip
} from 'chart.js';
import initialProductionData from '../data/graficoHomeApi.json';
import '../css/grafico.css';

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

const COLORS = ['#ADD8E6', '#87CEFA', '#00BFFF', '#1E90FF', 'rgba(31,81,255,0.7)', '#0000FF', '#000080'];

const Home = () => {
  const [currentChartType, setCurrentChartType] = useState('line');
  const [chosenDatasetIndex, setChosenDatasetIndex] = useState(0);
  const chartRef = useRef(null);

  const productionData = useMemo(() => {
    if (!initialProductionData.datasetsOptions) return { labels: [], datasets: [] };
    const chosen = initialProductionData.datasetsOptions[chosenDatasetIndex] || initialProductionData.datasetsOptions[0];
    return {
      labels: initialProductionData.labels,
      datasets: [{
        label: chosen.label,
        data: chosen.data,
        borderColor: "#1E90FF",
        backgroundColor: "rgba(30,144,255,0.2)",
        fill: true,
        tension: 0.3
      }]
    };
  }, [chosenDatasetIndex]);

  const commonChartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false, // permite ajustar altura
    plugins: {
      legend: { labels: { color: '#fff' } },
      tooltip: { backgroundColor: 'rgba(0,0,0,0.8)', bodyColor: '#fff', titleColor: '#fff' }
    },
    scales: {
      x: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } },
      y: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } }
    }
  }), []);

  const getChartData = useCallback(type => {
    if (!productionData.datasets?.length) return { labels: [], datasets: [] };
    const base = productionData.datasets[0];
    if (type === 'line') return { labels: productionData.labels, datasets: [{ ...base, fill: true, tension: 0.3 }] };
    if (type === 'bar') return { labels: productionData.labels, datasets: [{ ...base, backgroundColor: COLORS }] };
    if (type === 'pie') return { labels: productionData.labels.slice(0, 7), datasets: [{ data: base.data.slice(0, 7), backgroundColor: COLORS.slice(0, 7) }] };
    return productionData;
  }, [productionData]);

  const ChartComponent = useMemo(() => ({ line: Line, bar: Bar, pie: Pie })[currentChartType], [currentChartType]);

  return (
    <div className="chart-container">
      <div className="chart-type-selector chart-buttons">
        <button
          className={currentChartType === 'line' ? 'active' : ''}
          onClick={() => setCurrentChartType('line')}
        >
          Linha
        </button>
        <button
          className={currentChartType === 'bar' ? 'active' : ''}
          onClick={() => setCurrentChartType('bar')}
        >
          Barra
        </button>
        <button
          className={currentChartType === 'pie' ? 'active' : ''}
          onClick={() => setCurrentChartType('pie')}
        >
          Pizza
        </button>
      </div>
      <div className="chart-wrapper">
        {ChartComponent && <ChartComponent data={getChartData(currentChartType)} options={commonChartOptions} ref={chartRef} />}
      </div>
    </div>
  );
};

export default Home;

import React, { useEffect, useState } from "react";
import axios from "../services/api";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [prediction, setPrediction] = useState(0);

  // Fetch live data every 5 seconds
  useEffect(() => {
    const fetchData = () => {
      axios
        .get("/resources")
        .then((res) => setData(res.data))
        .catch((err) => console.error("Error fetching data:", err));
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);

    // Dummy ML prediction (later replace with actual ML API)
    setPrediction(42);

    return () => clearInterval(interval);
  }, []);

  const chartData = {
    labels: data.map((d) =>
      new Date(d.time).toLocaleTimeString([], { hour12: false })
    ).concat("Prediction"),
    datasets: [
      {
        label: "CPU Usage",
        data: data.map((d) => d.cpu).concat(prediction),
        borderColor: "blue",
        borderWidth: 2,
        fill: false,
      },
      {
        label: "RAM Usage",
        data: data.map((d) => d.ram).concat(prediction),
        borderColor: "green",
        borderWidth: 2,
        fill: false,
      },
    ],
  };

  return (
    <div>
      <Line data={chartData} />
      <h2>Prediction</h2>
      <h1>{prediction}</h1>
      <p>CPU Usage (predicted)</p>
    </div>
  );
};

export default Dashboard;

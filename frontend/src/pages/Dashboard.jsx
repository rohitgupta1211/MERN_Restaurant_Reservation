import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    const fetchReservations = async () => {
      const res = await axios.get("http://localhost:5000/api/reservations");
      setReservations(res.data);
    };
    fetchReservations();
  }, []);

  // 🧮 Stats
  const totalReservations = reservations.length;
  const guestCounts = reservations.map(r => parseInt(r.guests || 0));
  const totalGuests = guestCounts.reduce((a, b) => a + b, 0);

  // 📅 Date frequency for bar chart
  const dateCounts = {};
  reservations.forEach(r => {
    dateCounts[r.date] = (dateCounts[r.date] || 0) + 1;
  });

  const barData = {
    labels: Object.keys(dateCounts),
    datasets: [
      {
        label: "Reservations per Date",
        data: Object.values(dateCounts),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  // 🍽 Guests distribution pie chart
  const pieData = {
    labels: ["1-2 Guests", "3-4 Guests", "5+ Guests"],
    datasets: [
      {
        data: [
          guestCounts.filter(g => g <= 2).length,
          guestCounts.filter(g => g >= 3 && g <= 4).length,
          guestCounts.filter(g => g > 4).length,
        ],
        backgroundColor: ["#36A2EB", "#FFCE56", "#FF6384"],
      },
    ],
  };

  return (
    <div>
      <h3 className="mb-4 text-center fw-bold text-primary">📊 Reservation Dashboard</h3>

      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card p-3 shadow text-center">
            <h5>Total Reservations</h5>
            <h2>{totalReservations}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 shadow text-center">
            <h5>Total Guests</h5>
            <h2>{totalGuests}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 shadow text-center">
            <h5>Average Guests/Reservation</h5>
            <h2>{totalReservations ? (totalGuests / totalReservations).toFixed(1) : 0}</h2>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card p-3 shadow">
            <h6 className="text-center">📅 Reservations by Date</h6>
            <Bar data={barData} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="card p-3 shadow">
            <h6 className="text-center">🍽 Guests Distribution</h6>
            <Pie data={pieData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

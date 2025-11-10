import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import AddReservation from "./pages/AddReservation";
import AllReservations from "./pages/AllReservations";
import Dashboard from "./pages/Dashboard"; // ⬅️ Add this line

const App = () => {
  return (
    <div className="container mt-4">
      <nav className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-danger">🍽 Restaurant Reservations</h2>
        <div>
          <Link to="/" className="btn btn-outline-primary me-2">Add</Link>
          <Link to="/list" className="btn btn-outline-success me-2">View All</Link>
          <Link to="/dashboard" className="btn btn-outline-dark">Dashboard</Link> {/* ⬅️ New button */}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<AddReservation />} />
        <Route path="/list" element={<AllReservations />} />
        <Route path="/dashboard" element={<Dashboard />} /> {/* ⬅️ New Route */}
      </Routes>
    </div>
  );
};

export default App;

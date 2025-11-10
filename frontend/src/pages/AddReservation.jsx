import React, { useState } from "react";
import axios from "axios";

const AddReservation = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/reservations", form);
      alert("✅ Reservation added!");
      setForm({ name: "", phone: "", date: "", time: "", guests: "" });
    } catch (err) {
      console.error(err);
      alert("❌ Error adding reservation");
    }
  };

  return (
    <div className="card p-4 shadow">
      <h3 className="mb-3">Add a Reservation 🍷</h3>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Name"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="form-control mb-2" placeholder="Phone"
          value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input type="date" className="form-control mb-2"
          value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <input type="time" className="form-control mb-2"
          value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
        <input className="form-control mb-3" placeholder="Guests"
          value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} />
        <button className="btn btn-danger w-100">Add Reservation</button>
      </form>
    </div>
  );
};

export default AddReservation;

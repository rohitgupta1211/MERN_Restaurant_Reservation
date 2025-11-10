import React, { useState } from "react";
import axios from "axios";
import { Form, Button } from "react-bootstrap";

export default function ReservationForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: ""
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // ✅ Replace your old handleSubmit with this one
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/reservations", form);
      alert("✅ Reservation added!");
      // reset form fields
      setForm({ name: "", phone: "", date: "", time: "", guests: "" });
    } catch (err) {
      console.error(err);
      alert("❌ Error while adding reservation");
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">
      <h3>Book a Table 🍷</h3>
      {["name", "phone", "date", "time", "guests"].map((field) => (
        <Form.Group className="my-2" key={field}>
          <Form.Label>{field.toUpperCase()}</Form.Label>
          <Form.Control
            name={field}
            value={form[field]}
            onChange={handleChange}
            required
          />
        </Form.Group>
      ))}
      <Button type="submit" variant="primary" className="w-100">
        Reserve
      </Button>
    </Form>
  );
}

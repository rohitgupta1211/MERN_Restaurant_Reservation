import React, { useEffect, useState } from "react";
import axios from "axios";
import { Row, Col, Form, Button, Table } from "react-bootstrap";

export default function Home() {
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "", guests: "" });
  const [reservations, setReservations] = useState([]);
  const [editItem, setEditItem] = useState(null);
  const [showEdit, setShowEdit] = useState(false);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reservations");
      setReservations(res.data);
    } catch (err) {
      console.error(err);
      alert("Could not load reservations.");
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/reservations", form);
      setForm({ name: "", phone: "", date: "", time: "", guests: "" });
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Error adding reservation");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this reservation?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/reservations/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const startEdit = (item) => { setEditItem({ ...item }); setShowEdit(true); };

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:5000/api/reservations/${editItem._id}`, editItem);
      setShowEdit(false);
      setEditItem(null);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  return (
    <>
      <div className="app-hero shadow-sm">
        <Row>
          <Col md={8}>
            <h3>Book a Table 🍷</h3>
            <p>Fast online reservations — responsive & clean UI.</p>
          </Col>
        </Row>
      </div>

      <Row>
        <Col md={5}>
          <Form onSubmit={handleSubmit} className="shadow-sm p-3 rounded bg-light">
            <Form.Group className="mb-2">
              <Form.Control placeholder="Name" name="name" value={form.name} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Control placeholder="Phone" name="phone" value={form.phone} onChange={handleChange} required />
            </Form.Group>
            <Row>
              <Col><Form.Control type="date" name="date" value={form.date} onChange={handleChange} required /></Col>
              <Col><Form.Control type="time" name="time" value={form.time} onChange={handleChange} required /></Col>
            </Row>
            <Form.Group className="mb-2 mt-2">
              <Form.Control type="number" placeholder="Guests" name="guests" value={form.guests} onChange={handleChange} required />
            </Form.Group>
            <Button type="submit" variant="success" className="w-100">Reserve</Button>
          </Form>
        </Col>

        <Col md={7}>
          <h5>📋 All Reservations</h5>
          <Table striped bordered hover responsive className="shadow-sm">
            <thead>
              <tr><th>Name</th><th>Phone</th><th>Date</th><th>Time</th><th>Guests</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {reservations.map(r => (
                <tr key={r._id}>
                  <td>{r.name}</td>
                  <td>{r.phone}</td>
                  <td>{r.date}</td>
                  <td>{r.time}</td>
                  <td>{r.guests}</td>
                  <td>
                    <Button size="sm" variant="primary" onClick={() => startEdit(r)}>Edit</Button>{" "}
                    <Button size="sm" variant="danger" onClick={() => handleDelete(r._id)}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Col>
      </Row>

      {/* Simple inline Edit Modal */}
      {showEdit && editItem && (
        <div className="mt-3 p-3 border rounded bg-white shadow-sm">
          <h5>Edit Reservation</h5>
          <Row>
            <Col md={6}><Form.Control className="mb-2" value={editItem.name} onChange={(e)=>setEditItem({...editItem,name:e.target.value})} /></Col>
            <Col md={6}><Form.Control className="mb-2" value={editItem.phone} onChange={(e)=>setEditItem({...editItem,phone:e.target.value})} /></Col>
          </Row>
          <Row>
            <Col md={6}><Form.Control className="mb-2" type="date" value={editItem.date} onChange={(e)=>setEditItem({...editItem,date:e.target.value})} /></Col>
            <Col md={6}><Form.Control className="mb-2" type="time" value={editItem.time} onChange={(e)=>setEditItem({...editItem,time:e.target.value})} /></Col>
          </Row>
          <Form.Control className="mb-2" type="number" value={editItem.guests} onChange={(e)=>setEditItem({...editItem,guests:e.target.value})} />
          <Button variant="success" onClick={handleUpdate}>Update</Button>{" "}
          <Button variant="secondary" onClick={()=>{ setShowEdit(false); setEditItem(null); }}>Cancel</Button>
        </div>
      )}
    </>
  );
}

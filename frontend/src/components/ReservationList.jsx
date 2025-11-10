import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table } from "react-bootstrap";

export default function ReservationList() {
  const [reservations, setReservations] = useState([]);

  // ✅ Replace this useEffect code
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/reservations");
        setReservations(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="mt-5">
      <h4>📋 All Reservations</h4>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Date</th>
            <th>Time</th>
            <th>Guests</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map((r) => (
            <tr key={r._id}>
              <td>{r.name}</td>
              <td>{r.phone}</td>
              <td>{r.date}</td>
              <td>{r.time}</td>
              <td>{r.guests}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

import React from "react";
import { Navbar as BsNavbar, Container, Nav } from "react-bootstrap";

export default function Navbar() {
  return (
    <BsNavbar bg="dark" variant="dark" expand="lg">
      <Container>
        <BsNavbar.Brand href="#">🍽 Smart Restaurant</BsNavbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link href="#">Home</Nav.Link>
          <Nav.Link href="#">Bookings</Nav.Link>
        </Nav>
      </Container>
    </BsNavbar>
  );
}

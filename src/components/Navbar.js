import React from 'react';
import { Navbar as RBNavbar, Container, Nav, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <RBNavbar bg="light" expand="lg">
      <Container>
        <RBNavbar.Brand href="#">Latihan Frontend</RBNavbar.Brand>
        <RBNavbar.Toggle />
        <RBNavbar.Collapse className="justify-content-end">
          <Nav>
            {token ? (
              <>
                <Button variant="outline-secondary" size="sm" className="me-2" onClick={() => navigate('/dashboard')}>
                  Dashboard
                </Button>
                <Button variant="outline-danger" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline-primary" size="sm" className="me-2" onClick={() => navigate('/login')}>
                  Login
                </Button>
                <Button variant="primary" size="sm" onClick={() => navigate('/register')}>
                  Register
                </Button>
              </>
            )}
          </Nav>
        </RBNavbar.Collapse>
      </Container>
    </RBNavbar>
  );
}

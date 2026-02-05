import './index.css'

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">MYMOVIES</Navbar.Brand>
          <Nav className="me-10">
           <Nav.Link href='#'>HOME</Nav.Link> 
            <Nav.Link href="#features"><i className="fa-solid fa-magnifying-glass"></i>  <input type="search"/></Nav.Link>
            <Nav.Link href="#pricing">MY account</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
       
    </>
  );
}

export default Header;
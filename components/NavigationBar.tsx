"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { serviceCategories } from "@/lib/services";

function NavigationBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`navbar-custom ${scrolled ? "scrolled" : "transparent"}`}
      variant={scrolled ? "light" : "dark"}
    >
      <Container>
        <Navbar.Brand as={Link} href="/" className="brand-logo d-flex align-items-center">
          <img
            src="/images/ndc-logo.png"
            alt="NDC Dental Care"
            width={48}
            height={48}
            className="brand-logo-img"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" className="border-0 shadow-none" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link as={Link} href="/">Home</Nav.Link>
            <NavDropdown title="Services" id="services-dropdown" menuVariant="light">
              <Link href="/services" className="dropdown-item fw-semibold">
                All Services
              </Link>
              <NavDropdown.Divider />
              {serviceCategories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/services/${category.slug}`}
                  className="dropdown-item"
                >
                  {category.title}
                </Link>
              ))}
            </NavDropdown>
            <Nav.Link as={Link} href="/aboutus">About Us</Nav.Link>
            <Nav.Link as={Link} href="/dentistsPage">Dentist</Nav.Link>
            <Nav.Link as={Link} href="/gallery">Gallery</Nav.Link>
            <Nav.Link as={Link} href="/contact">Contact</Nav.Link>

            <Link href="/bookingForm" className={`btn btn-primary ms-lg-3 nav-cta ${scrolled ? "" : "nav-cta-mobile"}`}>
              Book Appointment
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;

import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { serviceCategories } from "@/lib/services";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-4">
      <div className="container">
        <div className="row gy-5">
          {/* Left Section */}
          <div className="col-lg-4 col-md-6">
            <h2 className="fw-bold d-flex align-items-center mb-3">
              <img
                src="/images/ndc-logo.png"
                alt="NDC"
                width={46}
                height={46}
                className="me-2 footer-logo"
              />
              <span className="fs-2 text-brand">NDC</span>
            </h2>
            <p className="fs-6 text-secondary">
              At NDC, we&apos;re dedicated to providing high-quality,
              personalized dental care for patients of all ages. Our skilled
              team uses the latest technology to ensure comfortable, efficient
              treatments and beautiful, healthy smiles for life.
            </p>
            <div className="d-flex gap-4 fs-5 mt-3">
              <a href="#" className="text-light"><FaFacebookF /></a>
              <a href="#" className="text-light"><FaXTwitter /></a>
              <a href="#" className="text-light"><FaWhatsapp /></a>
              <a href="#" className="text-light"><FaInstagram /></a>
              <a href="#" className="text-light"><FaYoutube /></a>
            </div>
          </div>

          {/* Company */}
          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3">Company</h5>
            <ul className="list-unstyled">
              <li><Link href="/" className="text-light text-decoration-none">Home</Link></li>
              <li><Link href="/services" className="text-light text-decoration-none">Our Services</Link></li>
              <li><Link href="/gallery" className="text-light text-decoration-none">Gallery</Link></li>
              <li><Link href="/aboutus" className="text-light text-decoration-none">About Us</Link></li>
              <li><Link href="/dentistsPage" className="text-light text-decoration-none">Our Dentists</Link></li>
              <li><Link href="/contact" className="text-light text-decoration-none">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Our Services</h5>
            <ul className="list-unstyled">
              {serviceCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/services/${category.slug}`}
                    className="text-light text-decoration-none"
                  >
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Contact Us</h5>
            <p className="mb-2">
              <FaMapMarkerAlt className="me-2 text-brand" />
              <strong>Clinic Location</strong><br />
              100 S Main St, New York, NY
            </p>
            <p className="mb-2">
              <FaPhoneAlt className="me-2 text-brand" />
              <strong>Call Us</strong><br />
              +1 123 456 789
            </p>
            <p>
              <FaEnvelope className="me-2 text-brand" />
              <strong>Send a Message</strong><br />
              contact@dentiacare.com
            </p>
          </div>
        </div>

        <hr className="border-secondary mt-4" />

        {/* Bottom Row */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center small">
          <p className="mb-2 mb-md-0">© 2025 - NDC Dental Care</p>
          <div>
            <a href="#" className="text-light text-decoration-none me-3">Terms &amp; Conditions</a>
            <a href="#" className="text-light text-decoration-none">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

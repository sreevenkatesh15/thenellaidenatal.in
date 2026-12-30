import Link from "next/link";
import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Gallery | NDC Dental Care",
  description:
    "Take a look inside NDC Dental Care — our clinic, our team and the treatments we offer.",
};

const images = [
  { src: "/images/hero1.jpg", caption: "Modern treatment rooms" },
  {
    src: "https://noahvisionanddental.in/wp-content/uploads/2026/02/Dental-cleaning.jpg",
    caption: "Teeth cleaning & scaling",
  },
  { src: "/images/about1.webp", caption: "A calm, welcoming clinic" },
  {
    src: "https://noahvisionanddental.in/wp-content/uploads/2026/02/Root-Canal-Treatment.jpeg",
    caption: "Root canal treatment",
  },
  { src: "/images/service1.webp", caption: "General dentistry" },
  {
    src: "https://noahvisionanddental.in/wp-content/uploads/2026/02/dental-veneer.jpg",
    caption: "Smile makeovers",
  },
  { src: "/images/hero2.jpg", caption: "Gentle, personalised care" },
  {
    src: "https://noahvisionanddental.in/wp-content/uploads/2026/04/CONVENTIONAL-DENTAL-IMPLANTS-1-1.jpg",
    caption: "Dental implants",
  },
  { src: "/images/service2.webp", caption: "Cosmetic dentistry" },
  {
    src: "https://noahvisionanddental.in/wp-content/uploads/2026/02/flu.jpg",
    caption: "Children's dentistry",
  },
  { src: "/images/about2.webp", caption: "Friendly specialists" },
  {
    src: "https://noahvisionanddental.in/wp-content/uploads/2026/02/istockphoto-1129200700-612x612-1.jpg",
    caption: "Dental veneers",
  },
  { src: "/images/hero3.jpg", caption: "Comfortable visits" },
  {
    src: "https://noahvisionanddental.in/wp-content/uploads/2026/02/invisalign-vs-mail-order-aligners-village-dental-400x250-1.jpg",
    caption: "Teeth whitening",
  },
  { src: "/images/service3.webp", caption: "Restorative care" },
  {
    src: "https://noahvisionanddental.in/wp-content/uploads/2026/02/new-smile.jpg",
    caption: "Healthy, confident smiles",
  },
];

export default function GalleryPage() {
  return (
    <>
      <PageBanner title="Gallery" crumb="Gallery" />

      <section className="svc-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="svc-eyebrow">Inside NDC</span>
            <h2 className="fw-bold mt-2 mb-3">A closer look at our care</h2>
            <p className="text-muted mx-auto mb-0" style={{ maxWidth: "680px" }}>
              Explore our clinic, our team and some of the treatments we provide
              every day.
            </p>
          </div>

          <div className="gallery-grid">
            {images.map((image, index) => (
              <figure className="gallery-item" key={`${image.src}-${index}`}>
                <img src={image.src} alt={image.caption} loading="lazy" />
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        className="text-light py-5"
        style={{ backgroundColor: "#0b0b0b" }}
      >
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-9">
              <h3 className="mb-0 cta-heading">
                Like what you see? Book your visit today.
              </h3>
            </div>
            <div className="col-md-3 text-md-end">
              <Link
                href="/bookingForm"
                className="btn btn-primary fw-bold"
                style={{ padding: "10px 25px" }}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

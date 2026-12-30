import Link from "next/link";
import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ServicesExplorer from "@/components/ServicesExplorer";

export const metadata: Metadata = {
  title: "Dental Services | NDC Dental Care",
  description:
    "Explore complete dental care at NDC — general, preventive, surgical, children's, advanced and cosmetic dentistry.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner title="Dental Services" crumb="Services" />

      <section className="svc-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="svc-eyebrow">What we treat</span>
            <h2 className="fw-bold mt-2 mb-3">
              Complete dental care under one roof
            </h2>
            <p className="text-muted mx-auto mb-0" style={{ maxWidth: "720px" }}>
              From everyday check-ups to advanced implant and smile makeover
              treatments, our specialist team covers every stage of your dental
              health with modern, gentle care.
            </p>
          </div>

          <ServicesExplorer />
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
                Not sure which treatment you need?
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

import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import PageBanner from "@/components/PageBanner";
import { getService, serviceCategories } from "@/lib/services";

export function generateStaticParams() {
  return serviceCategories.flatMap((category) =>
    category.services.map((service) => ({
      category: category.slug,
      service: service.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; service: string }>;
}): Promise<Metadata> {
  const { category: categorySlug, service: serviceSlug } = await params;
  const data = getService(categorySlug, serviceSlug);

  if (!data) {
    return { title: "Services | NDC Dental Care" };
  }

  return {
    title: `${data.service.title} | NDC Dental Care`,
    description: data.service.description,
  };
}

const steps = [
  {
    title: "Consultation & diagnosis",
    text: "We examine your teeth and gums, take any needed scans and listen carefully to your concerns.",
  },
  {
    title: "Personalised treatment plan",
    text: "Your dentist explains the options, expected timeline and costs before any treatment begins.",
  },
  {
    title: "Comfortable treatment & aftercare",
    text: "Treatment is carried out with modern, gentle techniques, followed by clear aftercare guidance.",
  },
];

const benefits = [
  "Experienced dental team",
  "Modern, sterile equipment",
  "Transparent treatment plans",
  "Follow-up care included",
];

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ category: string; service: string }>;
}) {
  const { category: categorySlug, service: serviceSlug } = await params;
  const data = getService(categorySlug, serviceSlug);

  if (!data) {
    notFound();
  }

  const { category, service } = data;
  const related = category.services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <PageBanner title={service.title} crumb={category.title} />

      <section className="svc-section">
        <div className="container">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-lg-6">
              <div className="svc-hero-img" style={{ aspectRatio: "4 / 3" }}>
                <img src={service.image} alt={service.title} />
              </div>
            </div>
            <div className="col-lg-6">
              <Link
                href={`/services/${category.slug}`}
                className="svc-eyebrow d-inline-flex align-items-center gap-2 text-decoration-none"
              >
                <FaArrowLeft size={11} /> {category.title}
              </Link>
              <h2 className="fw-bold mt-2 mb-3">{service.title}</h2>
              <p className="text-muted mb-4" style={{ fontSize: "1.08rem" }}>
                {service.description}
              </p>

              <ul className="list-unstyled mb-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="d-flex align-items-center mb-2">
                    <FaCheckCircle className="text-primary me-2" size={16} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="d-flex flex-wrap gap-3">
                <Link href="/bookingForm" className="btn btn-primary px-4">
                  Book Appointment
                </Link>
                <Link
                  href={`/services/${category.slug}`}
                  className="btn btn-outline-primary px-4"
                >
                  Back to {category.title}
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4">
            <div className="text-center mb-4">
              <span className="svc-eyebrow">What to expect</span>
              <h3 className="fw-bold mt-2">Your treatment journey</h3>
            </div>
            <div className="row g-4">
              {steps.map((step, index) => (
                <div className="col-md-4" key={step.title}>
                  <div className="svc-step h-100">
                    <span className="svc-step-num">{index + 1}</span>
                    <h4 className="h5 fw-bold mt-3 mb-2">{step.title}</h4>
                    <p className="text-muted mb-0">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-5 pt-4 border-top">
              <h4 className="fw-bold mb-3">More in {category.title}</h4>
              <div className="d-flex flex-wrap gap-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${category.slug}/${item.slug}`}
                    className="btn btn-sm btn-outline-primary rounded-pill px-3"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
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
                Have questions about {service.title}?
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

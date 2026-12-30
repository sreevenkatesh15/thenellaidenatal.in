import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import PageBanner from "@/components/PageBanner";
import { getCategory, serviceCategories } from "@/lib/services";

export function generateStaticParams() {
  return serviceCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    return { title: "Services | NDC Dental Care" };
  }

  return {
    title: `${category.title} | NDC Dental Care`,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    notFound();
  }

  const otherCategories = serviceCategories.filter(
    (item) => item.slug !== category.slug,
  );

  return (
    <>
      <PageBanner title={category.title} crumb={category.title} />

      <section className="svc-section">
        <div className="container">
          <div className="row align-items-center g-4 g-lg-5 mb-5">
            <div className="col-lg-5">
              <div className="svc-hero-img" style={{ aspectRatio: "4 / 3" }}>
                <img src={category.image} alt={category.title} />
              </div>
            </div>
            <div className="col-lg-7">
              <span className="svc-eyebrow">Dental Services</span>
              <h2 className="fw-bold mt-2 mb-3">{category.title}</h2>
              <p className="text-muted mb-4" style={{ fontSize: "1.05rem" }}>
                {category.description}
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link href="/bookingForm" className="btn btn-primary px-4">
                  Book Appointment
                </Link>
                <Link href="/services" className="btn btn-outline-primary px-4">
                  <FaArrowLeft className="me-2" size={12} />
                  All Services
                </Link>
              </div>
            </div>
          </div>

          <div className="row g-4">
            {category.services.map((service) => (
              <div className="col-lg-4 col-md-6" key={service.slug}>
                <Link
                  href={`/services/${category.slug}/${service.slug}`}
                  className="svc-card h-100 d-flex flex-column text-decoration-none"
                >
                  <div className="svc-card-media">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                    />
                    <span className="svc-chip">Treatment</span>
                  </div>
                  <div className="svc-card-body d-flex flex-column flex-grow-1">
                    <h3 className="svc-card-title h5">{service.title}</h3>
                    <p className="svc-card-text flex-grow-1">
                      {service.description}
                    </p>
                    <span className="svc-link d-inline-flex align-items-center gap-2 mt-2">
                      View details <FaArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-top">
            <h4 className="fw-bold mb-3">Explore other services</h4>
            <div className="d-flex flex-wrap gap-2">
              {otherCategories.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="btn btn-sm btn-outline-primary rounded-pill px-3"
                >
                  {item.title}
                </Link>
              ))}
            </div>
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
                Ready to start your {category.title.toLowerCase()} treatment?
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

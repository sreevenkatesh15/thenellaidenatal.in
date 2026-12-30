"use client";

import { useState } from "react";
import Link from "next/link";
import { FaArrowRight, FaChevronDown } from "react-icons/fa";
import { serviceCategories } from "@/lib/services";

function ServicesExplorer() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <div className="row g-4">
      {serviceCategories.map((category) => {
        const open = openSlug === category.slug;

        return (
          <div className="col-lg-4 col-md-6" key={category.slug}>
            <div className="svc-card h-100 d-flex flex-column">
              <Link
                href={`/services/${category.slug}`}
                className="svc-card-media d-block"
              >
                <img src={category.image} alt={category.title} loading="lazy" />
                <span className="svc-chip">
                  {category.services.length} Treatments
                </span>
                <span className="svc-media-title">{category.title}</span>
              </Link>

              <div className="svc-card-body d-flex flex-column flex-grow-1">
                <p className="svc-card-text flex-grow-1">{category.tagline}</p>

                <div className="d-flex justify-content-between align-items-center gap-2 mt-2">
                  <Link
                    href={`/services/${category.slug}`}
                    className="svc-link d-inline-flex align-items-center gap-2"
                  >
                    Explore all <FaArrowRight size={12} />
                  </Link>

                  <button
                    type="button"
                    className="svc-toggle d-inline-flex align-items-center gap-1"
                    aria-expanded={open}
                    onClick={() => setOpenSlug(open ? null : category.slug)}
                  >
                    {open ? "Hide" : "Quick view"}
                    <FaChevronDown
                      size={11}
                      style={{
                        transform: open ? "rotate(180deg)" : "none",
                        transition: "transform .3s ease",
                      }}
                    />
                  </button>
                </div>

                <div className={`svc-expand ${open ? "open" : ""}`}>
                  {category.services.map((service) => (
                    <Link
                      href={`/services/${category.slug}/${service.slug}`}
                      className="svc-mini text-decoration-none"
                      key={service.slug}
                    >
                      <img src={service.image} alt={service.title} loading="lazy" />
                      <span className="d-flex flex-column">
                        <span className="svc-mini-title">{service.title}</span>
                        <span className="svc-mini-text">
                          {service.description}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ServicesExplorer;

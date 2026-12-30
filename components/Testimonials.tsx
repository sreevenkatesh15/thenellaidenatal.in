"use client";

import { useRef, useState } from "react";
import Slider from "react-slick";

type SlickSlider = {
  slickPrev: () => void;
  slickNext: () => void;
  slickGoTo: (index: number) => void;
};

const testimonials = [
  {
    name: "John Doe",
    role: "Patient",
    image: "https://picsum.photos/seed/patient1/80",
    quote: "Amazing dental care! The team was so gentle and professional.",
  },
  {
    name: "Sarah Lee",
    role: "Patient",
    image: "https://picsum.photos/seed/patient2/80",
    quote: "I love my new smile. Highly recommended for cosmetic dentistry!",
  },
  {
    name: "Michael Smith",
    role: "Patient",
    image: "https://picsum.photos/seed/patient3/80",
    quote: "Friendly staff, clean clinic, and excellent treatment!",
  },
  {
    name: "Emily Johnson",
    role: "Patient",
    image: "https://picsum.photos/seed/patient4/80",
    quote: "Best dental experience ever. My kids love visiting here!",
  },
];

const slickSettings = {
  dots: false,
  infinite: true,
  speed: 600,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  arrows: false,
  responsive: [
    { breakpoint: 992, settings: { slidesToShow: 2 } },
    { breakpoint: 576, settings: { slidesToShow: 1 } },
  ],
};

export default function Testimonials() {
  const sliderRef = useRef<SlickSlider | null>(null);
  const [current, setCurrent] = useState(0);

  const goTo = (index: number) => {
    setCurrent(index);
    sliderRef.current?.slickGoTo(index);
  };

  const goPrev = () => sliderRef.current?.slickPrev();
  const goNext = () => sliderRef.current?.slickNext();

  return (
    <div className="testimonials-slider">
      <Slider
        ref={sliderRef}
        {...slickSettings}
        beforeChange={(_current: number, next: number) => setCurrent(next)}
      >
        {testimonials.map((t) => (
          <div className="px-2 px-md-3 h-100" key={t.name}>
            <article className="testimonial-card h-100">
              <div className="testimonial-stars" aria-label="5 star rating">
                ★★★★★
              </div>
              <p className="testimonial-quote">&quot;{t.quote}&quot;</p>
              <div className="testimonial-author">
                <img
                  className="testimonial-avatar"
                  src={t.image}
                  alt={t.name}
                  width={56}
                  height={56}
                />
                <div>
                  <p className="testimonial-name mb-0">{t.name}</p>
                  <p className="testimonial-role mb-0">{t.role}</p>
                </div>
              </div>
            </article>
          </div>
        ))}
      </Slider>

      <div className="testimonials-controls">
        <button
          type="button"
          className="testimonial-arrow"
          aria-label="Previous testimonial"
          onClick={goPrev}
        >
          ‹
        </button>

        <div className="testimonial-dots" role="tablist" aria-label="Testimonials">
          {testimonials.map((t, index) => (
            <button
              type="button"
              key={t.name}
              className={`testimonial-dot${current === index ? " active" : ""}`}
              aria-label={`Go to testimonial ${index + 1}`}
              aria-selected={current === index}
              role="tab"
              onClick={() => goTo(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="testimonial-arrow"
          aria-label="Next testimonial"
          onClick={goNext}
        >
          ›
        </button>
      </div>
    </div>
  );
}

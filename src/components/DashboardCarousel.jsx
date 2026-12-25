import React, { useEffect, useState } from "react";

const slides = [
  {
    id: 1,
    eyebrow: "SHARE SOMETHING GOOD",
    title: "Give your unused items a new purpose.",
    description:
      "A book, a bag, or a useful everyday item could make someone’s day. Share it with your community.",
    action: "Share an Item",
    page: "Share Items",
    icon: "🎁",
    visual: ["📚", "🎒", "🧸"],
    className: "carousel-slide-blue",
  },
  {
    id: 2,
    eyebrow: "A LITTLE HELP GOES A LONG WAY",
    title: "Find what you need, together.",
    description:
      "Looking for something useful? Explore community requests and let people know what you need.",
    action: "Make a Request",
    page: "Request Items",
    icon: "🤝",
    visual: ["🪴", "📦", "💛"],
    className: "carousel-slide-purple",
  },
  {
    id: 3,
    eyebrow: "STRONGER TOGETHER",
    title: "Build a kinder, connected community.",
    description:
      "Connect with people around you, support one another, and make sharing a good habit.",
    action: "Explore Community",
    page: "Community",
    icon: "🌍",
    visual: ["💬", "💚", "✨"],
    className: "carousel-slide-green",
  },
];

function DashboardCarousel({ onNavigate }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const showPrevious = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const slide = slides[activeSlide];

  return (
    <section className="dashboard-carousel" aria-label="ShareSphere highlights">
      <div className={`carousel-slide ${slide.className}`} key={slide.id}>
        <div className="carousel-copy">
          <span className="carousel-eyebrow">{slide.eyebrow}</span>
          <h2>{slide.title}</h2>
          <p>{slide.description}</p>
          <button
            type="button"
            className="carousel-action"
            onClick={() => onNavigate?.(slide.page)}
          >
            {slide.action} <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="carousel-art" aria-hidden="true">
          <div className="carousel-art-orbit">
            <span className="carousel-main-icon">{slide.icon}</span>
          </div>
          <div className="carousel-floating-items">
            {slide.visual.map((item, index) => (
              <span className={`carousel-float-item float-${index + 1}`} key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="carousel-arrow carousel-previous"
        onClick={showPrevious}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        type="button"
        className="carousel-arrow carousel-next"
        onClick={showNext}
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="carousel-indicators" aria-label="Choose a slide">
        {slides.map((item, index) => (
          <button
            type="button"
            key={item.id}
            className={`carousel-dot ${index === activeSlide ? "active" : ""}`}
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === activeSlide ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}

export default DashboardCarousel;

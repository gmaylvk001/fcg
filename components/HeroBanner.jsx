"use client";

import { useEffect, useState } from "react";

const banners = [
  "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1900&q=88",
  "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1900&q=88",
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1900&q=88",
];

export default function HeroBanner({ children }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % banners.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero hero-slider">
      {banners.map((image, index) => (
        <div
          className={`hero-slide ${index === active ? "active" : ""}`}
          style={{ backgroundImage: `linear-gradient(90deg, rgba(29,27,23,.94) 0%, rgba(29,27,23,.72) 55%, rgba(29,27,23,.25) 100%), url("${image}")` }}
          key={image}
          aria-hidden={index !== active}
        />
      ))}
      {children}
      <div className="hero-dots" aria-label="Choose banner">
        {banners.map((image, index) => (
          <button
            type="button"
            className={index === active ? "active" : ""}
            onClick={() => setActive(index)}
            aria-label={`Show banner ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
            key={image}
          />
        ))}
      </div>
    </section>
  );
}

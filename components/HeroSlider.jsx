"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const slides = [
  {
    title: "Prompt kiến trúc nội thất - Lora",
    desc: "Sử dụng tạo ảnh 3D cho kiến trúc nội thất",
    image:
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop",
    bgText: "SÁNG TẠO HÌNH ẢNH BẰNG STABLE DIFFUSION BẢN WEIJI",
  },
  {
    title: "ChatGPT For Business Prompts",
    desc: "Mẫu prompts chất lượng khi dùng ChatGPT",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    bgText: "AI PROMPTS FOR BUSINESS GROWTH",
  },
];

export default function HeroSlider() {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const slideElements = gsap.utils.toArray(".slide");

      // Initialize slides
      gsap.set(slideElements, { opacity: 0, x: 100 });
      gsap.set(slideElements[0], { opacity: 1, x: 0 });

      const animateSlide = (current, next) => {
        const tl = gsap.timeline();

        tl.to(slideElements[current], {
          opacity: 0,
          x: -100,
          duration: 0.5,
          ease: "power2.inOut",
        }).fromTo(
          slideElements[next],
          { opacity: 0, x: 100 },
          { opacity: 1, x: 0, duration: 0.5, ease: "power2.inOut" },
          "-=0.2"
        );
      };

      const timer = setInterval(() => {
        const current = currentSlide;
        const next = (current + 1) % slides.length;
        setCurrentSlide(next);
        animateSlide(current, next);
      }, 4000);

      return () => clearInterval(timer);
    }, sliderRef);

    return () => ctx.revert();
  }, [currentSlide]);

  return (
    <div ref={sliderRef} className="hero-slider">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`slide ${index === currentSlide ? "active" : ""}`}
        >
          <div className="slide-content">
            <div className="slide-text">
              <div className="slide-bg-text">{slide.bgText}</div>
              <h2 className="slide-title">{slide.title}</h2>
              <p className="slide-desc">{slide.desc}</p>
            </div>
            <div
              className="slide-image"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
          </div>
        </div>
      ))}

      <div className="slider-controls">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? "active" : ""}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      <button
        className="slider-nav prev"
        onClick={() =>
          setCurrentSlide(
            currentSlide === 0 ? slides.length - 1 : currentSlide - 1
          )
        }
      >
        ‹
      </button>
      <button
        className="slider-nav next"
        onClick={() => setCurrentSlide((currentSlide + 1) % slides.length)}
      >
        ›
      </button>
    </div>
  );
}

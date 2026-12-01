import { useState } from 'react';

function HeroCarousel({ slides }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const activeSlide = slides[currentIndex];

  return (
    <div id="homeCarousel" className="carousel slide">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img
            src={activeSlide.src}
            alt={activeSlide.alt}
            className="carousel-img d-block w-100"
          />
        </div>
      </div>

      <button className="carousel-control-prev" type="button" onClick={handlePrev}>
        <span className="fs-2 fw-bold text-white bg-dark bg-opacity-50 px-2 rounded">‹</span>
      </button>

      <button className="carousel-control-next" type="button" onClick={handleNext}>
        <span className="fs-2 fw-bold text-white bg-dark bg-opacity-50 px-2 rounded">›</span>
      </button>
    </div>
  );
}

export default HeroCarousel;
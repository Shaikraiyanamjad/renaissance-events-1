import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Renaissance transformed our annual gala into an unforgettable evening. Their attention to detail and seamless execution exceeded all expectations.",
    author: "Sarah Mitchell",
    title: "Director of Events, The Metropolitan Foundation",
  },
  {
    quote:
      "Working with Renaissance on our hotel opening was extraordinary. They understood our brand vision and delivered an experience that set the standard for luxury hospitality launches.",
    author: "James Thornton",
    title: "CEO, Thornton Hospitality Group",
  },
  {
    quote:
      "Our international convention required flawless coordination across multiple time zones and cultures. Renaissance delivered brilliantly on every front.",
    author: "Dr. Elena Rodriguez",
    title: "President, Global Medical Association",
  },
  {
    quote:
      "The arena production Renaissance created for our product launch was absolutely spectacular. They turned our vision into a reality that captivated 20,000 attendees.",
    author: "Michael Chen",
    title: "CMO, TechVision Inc.",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section-padding bg-cream">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="divider-elegant mb-6" />
          <h2 className="heading-section text-foreground mb-4">
            Client Testimonials
          </h2>
          <p className="subheading max-w-2xl mx-auto">
            Hear from the organizations that trust us with their most important events.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Quote Icon */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
            <Quote className="w-12 h-12 text-primary/20" />
          </div>

          {/* Testimonial Card */}
          <div className="bg-card rounded-lg shadow-card p-8 md:p-12 text-center">
            <blockquote className="font-body text-xl md:text-2xl text-foreground leading-relaxed mb-8 italic">
              "{testimonials[currentIndex].quote}"
            </blockquote>
            <div className="divider-gold mb-6" />
            <cite className="not-italic">
              <p className="font-heading text-lg font-semibold text-foreground">
                {testimonials[currentIndex].author}
              </p>
              <p className="font-body text-sm text-muted-foreground mt-1">
                {testimonials[currentIndex].title}
              </p>
            </cite>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-primary w-6"
                      : "bg-border hover:bg-primary/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={nextSlide}
              className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

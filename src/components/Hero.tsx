import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-gala.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Royal Blue Overlay */}
      <div className="absolute inset-0 overlay-royal" />
      
      {/* Content */}
      <div className="relative z-10 container-narrow text-center text-primary-foreground py-20">
        <div className="max-w-4xl mx-auto">
          {/* Decorative Line */}
          <div className="w-20 h-0.5 bg-gold mx-auto mb-8 animate-fade-in" />
          
          <h1 className="heading-display text-primary-foreground mb-6 animate-fade-in-up">
            Where Vision Meets<br />Flawless Execution
          </h1>
          
          <p className="text-xl md:text-2xl font-body font-light mb-10 opacity-90 animate-fade-in-delay-1 max-w-2xl mx-auto">
            The trusted partner for world-class conventions, galas, and arena-scale events.
          </p>
          
          
          {/* Decorative Line */}
          <div className="w-20 h-0.5 bg-gold mx-auto mt-16 animate-fade-in-delay-3" />
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/70 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

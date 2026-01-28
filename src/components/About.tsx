;

const About = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative animate-fade-in-left">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src='/about.png'
                alt="Corporate meeting in luxury setting"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary -z-10" />
          </div>

          {/* Content */}
          <div className="animate-fade-in-right">
            <div className="divider-elegant mb-6 mx-0" />
            <h2 className="heading-section text-foreground mb-6">
              A Legacy of Excellence in Event Management
            </h2>
            <p className="subheading mb-6">
              For over two decades, Renaissance Meetings & Special Events has been the 
              cornerstone of extraordinary gatherings that define industries and create 
              lasting impressions.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              Our commitment to precision, elegance, and flawless execution has made us 
              the trusted partner of Fortune 500 companies, luxury hospitality brands, 
              and prestigious organizations worldwide. From intimate corporate retreats 
              to arena-scale productions, we transform visions into unforgettable experiences.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              Every event we orchestrate reflects our unwavering dedication to excellence, 
              attention to the finest details, and understanding that your event is a 
              reflection of your brand's prestige.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

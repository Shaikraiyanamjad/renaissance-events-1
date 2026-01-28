import serviceHotel from "@/assets/service-hotel.jpg";
import serviceConvention from "@/assets/service-convention.jpg";
import serviceGala from "@/assets/service-gala.jpg";
import serviceAutoshow from "@/assets/service-autoshow.jpg";
import serviceAwards from "@/assets/service-awards.jpg";
import serviceArena from "@/assets/service-arena.jpg";

const services = [
  {
    title: "Hotels & Resort Openings",
    description: "Grand unveilings that set the stage for hospitality excellence",
    image: serviceHotel,
  },
  {
    title: "Mega Events & Conventions",
    description: "Large-scale gatherings that bring industries together",
    image: serviceConvention,
  },
  {
    title: "Benefit Galas",
    description: "Elegant fundraising events that inspire generosity",
    image: serviceGala,
  },
  {
    title: "Auto Shows",
    description: "Spectacular showcases for the automotive industry",
    image: serviceAutoshow,
  },
  {
    title: "Award Ceremonies",
    description: "Prestigious events celebrating excellence and achievement",
    image: serviceAwards,
  },
  {
    title: "Arena-Scale Productions",
    description: "Massive productions that captivate thousands",
    image: serviceArena,
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-cream">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="divider-elegant mb-6" />
          <h2 className="heading-section text-foreground mb-4">
            Our Expertise
          </h2>
          <p className="subheading max-w-2xl mx-auto">
            From intimate gatherings to spectacular productions, we deliver 
            exceptional experiences across every event category.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="card-elegant group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500" />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

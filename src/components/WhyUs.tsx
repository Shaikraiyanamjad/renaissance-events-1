import { Award, Eye, Globe } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Decades of Experience",
    description:
      "Over 25 years of orchestrating world-class events for Fortune 500 companies and prestigious organizations.",
  },
  {
    icon: Eye,
    title: "Attention to Detail",
    description:
      "Every element meticulously planned and executed, ensuring flawless experiences that exceed expectations.",
  },
  {
    icon: Globe,
    title: "Global Network",
    description:
      "Extensive partnerships with premier venues, vendors, and talent across six continents.",
  },
];

const WhyUs = () => {
  return (
    <section id="why-us" className="section-padding bg-primary text-primary-foreground">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="w-20 h-0.5 bg-gold mx-auto mb-6" />
          <h2 className="heading-section mb-4">
            Why Choose Renaissance
          </h2>
          <p className="text-lg md:text-xl font-body font-light opacity-90 max-w-2xl mx-auto">
            When excellence is non-negotiable, discerning clients trust 
            Renaissance to deliver beyond expectations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center group"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-primary-foreground/30 mb-6 group-hover:border-gold group-hover:bg-primary-foreground/5 transition-all duration-300">
                <feature.icon className="w-8 h-8 text-gold" />
              </div>
              
              {/* Content */}
              <h3 className="font-heading text-2xl font-semibold mb-4">
                {feature.title}
              </h3>
              <p className="font-body text-primary-foreground/80 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;

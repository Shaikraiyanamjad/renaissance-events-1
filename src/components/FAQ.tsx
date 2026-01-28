import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is the typical lead time required for planning a major event?",
    answer:
      "For large-scale conventions and galas, we recommend 6-12 months of planning time. Arena-scale productions typically require 12-18 months. However, our experienced team has successfully executed exceptional events in shorter timeframes when needed.",
  },
  {
    question: "Do you handle events internationally?",
    answer:
      "Absolutely. Our global network spans six continents, with established partnerships with premier venues and vendors worldwide. We've successfully produced events in over 40 countries, bringing the same level of excellence regardless of location.",
  },
  {
    question: "Can you customize packages to fit specific budgets?",
    answer:
      "Yes, every event we produce is fully customized to our clients' vision and budget. We work closely with you to prioritize elements that matter most while delivering maximum impact within your investment parameters.",
  },
  {
    question: "What types of venues can you work with?",
    answer:
      "From intimate private estates to massive convention centers and arenas, we have experience transforming any space. Our venue partnerships include luxury hotels, historic landmarks, museums, and custom-built temporary structures.",
  },
  {
    question: "How do you ensure event success during unexpected situations?",
    answer:
      "Comprehensive contingency planning is central to our process. We prepare for every scenario, maintain backup resources, and our on-site teams are trained to handle any situation seamlessly, ensuring your event proceeds flawlessly.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="section-padding bg-background">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="divider-elegant mb-6" />
          <h2 className="heading-section text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="subheading max-w-2xl mx-auto">
            Find answers to common questions about our event planning services.
          </p>
        </div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-lg px-6 bg-card"
              >
                <AccordionTrigger className="font-heading text-lg text-left hover:text-primary hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-body text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

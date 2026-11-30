import SectionTitle from "../../../Components/SectionTitle/SectionTitle";
import ServicesCard from "../../../Components/ServicesCard/ServicesCard";

const Services = () => {
  return (
    <section id="services" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          code="02"
          subHeading="Optic"
          animateSubHeading="Capabilities"
          heading="Specialized services across Wix, AI Workflows & React"
        />
        <ServicesCard />
      </div>
    </section>
  );
};

export default Services;

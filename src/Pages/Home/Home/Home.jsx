import { Helmet } from "react-helmet-async";
import Banner from "../Banner/Banner";
import StatementSection from "../StatementSection";
import MarqueeBand from "../../../Components/MarqueeBand";
import CapabilitiesSection from "../../../Components/CapabilitiesSection";
import ProcessSection from "../../../Components/ProcessSection";
import Portfolio from "../Portfolio/Portfolio";
import ClientsSection from "../../../Components/ClientsSection";
import FaqAccordion from "../../../Components/FaqAccordion";
import CtaSection from "../../../Components/CtaSection";

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>NexDevly — Design • Develop • Grow | Web &amp; CMS Agency</title>
      </Helmet>
      <Banner />
      <StatementSection />
      <MarqueeBand />
      <CapabilitiesSection />
      <ProcessSection />
      <Portfolio />
      <CtaSection />
      <ClientsSection />
      <FaqAccordion />
    </div>
  );
};

export default Home;

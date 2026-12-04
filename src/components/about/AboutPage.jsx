import AboutHero from "./components/AboutHero.jsx";
import CompanyIntro from "./CompanyIntro.jsx";
import VisionMission from "./VisionMission.jsx";

import OurJourney from "./OurJourney.jsx";
import AboutCTA from "./AboutCTA.jsx";

const AboutPage = () => {
  return (
    <main className="w-full overflow-hidden bg-white">
      <AboutHero />
      <CompanyIntro />
      <VisionMission />
  
      <OurJourney />
   
      <AboutCTA />
    </main>
  );
};

export default AboutPage;
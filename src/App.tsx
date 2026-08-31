import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Hero } from "./components/sections/Hero";
import { TrustIntro } from "./components/sections/TrustIntro";
import { Treatments } from "./components/sections/Treatments";
import { SmileTransformation } from "./components/sections/SmileTransformation";
import { Dentists } from "./components/sections/Dentists";
import { WhyChooseUs } from "./components/sections/WhyChooseUs";
import { ClinicExperience } from "./components/sections/ClinicExperience";
import { Reviews } from "./components/sections/Reviews";
import { AppointmentCTA } from "./components/sections/AppointmentCTA";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustIntro />
        <Treatments />
        <SmileTransformation />
        <Dentists />
        <WhyChooseUs />
        <ClinicExperience />
        <Reviews />
        <AppointmentCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;

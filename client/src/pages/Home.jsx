import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";
import Statistics from "../components/Statistics";
import AboutAI from "../components/AboutAI";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";

function Home() {
  return (
    <>
  <Navbar />
  <Hero />
  <Statistics />
  <AboutAI />
  <Features />
  <HowItWorks />
  <FAQ />
  <Contact />
  <Footer />
</>
  );
}

export default Home;
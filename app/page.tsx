import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";

import Footer from "./components/Footer";
import DoctorsSection from "./sections/DoctorsSection";

export default function Home() {
  return (
    <main className="">
      <Navbar/>
      <Hero/>
      <Services/>
      <DoctorsSection/>
    
      <Footer/>
    </main>
  );
}

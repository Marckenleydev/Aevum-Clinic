import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import AboutClient from "../sections/AboutClient";


export const metadata = {
  title: "About — Aevum Clinic",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <AboutClient />
      <Footer />
    </>
  );
}
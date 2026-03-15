
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ServicesClient from "../sections/ServiceClient";

export const metadata = { title: "Services — Aevum Clinic" };

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <ServicesClient />
      <Footer />
    </>
  );
}
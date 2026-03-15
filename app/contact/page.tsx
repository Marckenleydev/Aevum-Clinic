
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ContactClient from "../sections/ContactClient";

export const metadata = { title: "Contact — Aevum Clinic" };

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <ContactClient />
      <Footer />
    </>
  );
}
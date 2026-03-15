import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PhysiciansClient from "../sections/Physiciansclient";


export const metadata = { title: "Physicians — Aevum Clinic" };

export default function PhysiciansPage() {
  return (
    <>
      <Navbar />
      <PhysiciansClient />
      <Footer />
    </>
  );
}
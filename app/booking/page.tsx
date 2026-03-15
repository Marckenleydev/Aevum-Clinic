
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import BookingClient from "../sections/BookingClient";

export const metadata = { title: "Book Appointment — Aevum Clinic" };

export default function BookingPage() {
  return (
    <>
      <Navbar />
      <BookingClient />
      <Footer />
    </>
  );
}
import { Route, Routes } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header/Header";
import Cards from "./pages/Cards/Cards";
import Footer from "./components/Footer/Footer";
import CardOfTheDay from "./pages/CardOfTheDay/CardOfTheDay";
import RandomCard from "./pages/RandomCard/RandomCard";
import Home from "./pages/Home/Home";
import BookingModal from "./components/BookingModal/BookingModal";
import "./App.css";

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  function handleOpenBooking() {
    setIsBookingOpen(true);
  }

  function handleCloseBooking() {
    setIsBookingOpen(false);
  }

  return (
    <div className="page">
      <main className="page__content">
        <Header onBookAppointment={handleOpenBooking} />
        <Routes>
          <Route
            path="/"
            element={<Home onBookAppointment={handleOpenBooking} />}
          />
          <Route path="/daily" element={<CardOfTheDay />} />
          <Route path="/random" element={<RandomCard />} />
          <Route path="/cards" element={<Cards />} />
        </Routes>
      </main>
      <Footer />
      <BookingModal isOpen={isBookingOpen} onClose={handleCloseBooking}>
        {" "}
      </BookingModal>
    </div>
  );
}

export default App;

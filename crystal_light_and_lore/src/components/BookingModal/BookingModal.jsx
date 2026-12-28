import { X, Clock, Mail } from "lucide-react";

function BookingModal({ isOpen, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="booking-modal__overlay">
      <div className="booking__modal">
        <button className="close__button" type="button" onClick={onClose}>
          <X />
        </button>
        <h2 className="booking-modal__title">Book a Reading</h2>
        <p className="booking-modal__intro">
          Choose a reading and a time that works for you. We look forward to
          connecting.
        </p>
      </div>
    </div>
  );
}

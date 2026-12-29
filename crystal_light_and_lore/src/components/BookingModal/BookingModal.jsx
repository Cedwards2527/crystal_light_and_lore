import { X, Clock, Mail } from "lucide-react";

const readingOptions = [
  {
    id: "reading-30",
    title: "30 minute reading",
    price: "$35",
    description: "A focused reading to explore a question or situation.",
  },

  {
    id: "reading-60",
    title: "60 minute reading",
    price: "$65",
    description: "More time to explore questions, themes, and guidance",
  },

  {
    id: "reading-email",
    title: "email reading",
    price: "$25",
    description:
      "Not up for chatting? Send Crystal three questions, and she'll provide a personal reading with answers delivered to your email.",
  },
];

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
        <div className="reading-options">
          {readingOptions.map((option) => (
            <div className="reading-option" key={option.id}>
              <h3 className="option__title">{option.title}</h3>
              <p className="reading__price">{option.price}</p>
              <p className="reading__description">{option.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BookingModal;

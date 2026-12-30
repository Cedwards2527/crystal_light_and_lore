import { X, Clock, Mail } from "lucide-react";
import "./BookingModal.css";

const readingOptions = [
  {
    id: "reading-30",
    title: "30 minute reading",
    price: "$35",
    description: "A focused reading to explore a question or situation.",
    background: "linear-gradient(135deg, #fdf9f6 0%, #efe6dc 100%)",
    borderColor: "rgba(211, 164, 140, 0.35)",
  },

  {
    id: "reading-60",
    title: "60 minute reading",
    price: "$65",
    description: "More time to explore questions, themes, and guidance",
    background: "linear-gradient(135deg, #f0f9fa 0%, #e0f2f5 100%)",
    borderColor: "rgba(134, 195, 206, 0.4)",
  },

  {
    id: "reading-email",
    title: "email reading",
    price: "$25",
    description:
      "Not up for chatting? Send Crystal three questions, and she'll provide a personal reading with answers delivered to your email.",
    background: "linear-gradient(135deg, #f5f8f1 0%, #e3eadb 100%)",
    borderColor: "rgba(142, 160, 125, 0.4)",
  },
];

function BookingModal({ isOpen, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className=" modal modal__isOpened">
      <div className="booking__modal">
        <button className="close__button" type="button" onClick={onClose}>
          <X className="close__button" strokeWidth={1} />
        </button>
        <h2 className="booking-modal__title">Book a Reading</h2>
        <p className="booking-modal__intro">
          Choose a reading and a time that works for you. We look forward to
          connecting.
        </p>
        <div className="reading-options">
          {readingOptions.map((option) => (
            <button
              className="reading-option"
              type="button"
              key={option.id}
              style={{
                background: option.background,
                borderColor: option.borderColor,
              }}
            >
              {option.id === "reading-email" ? (
                <Mail className="mail" strokeWidth={1} />
              ) : (
                <Clock className="clock" strokeWidth={1} />
              )}
              <h3 className="option__title">{option.title}</h3>
              <p className="reading__price">{option.price}</p>
              <p className="reading__description">{option.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BookingModal;

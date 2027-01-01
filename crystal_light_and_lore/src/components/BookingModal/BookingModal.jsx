import { X, Clock, Mail } from "lucide-react";
import "./BookingModal.css";

const readingOptions = [
  {
    id: "reading-30",
    title: "30 minute reading",
    price: "$35",
    description: "A focused reading to explore a question or situation.",
    background: "linear-gradient(135deg, #f0f9fa 0%, #e0f2f5 100%)",
    borderColor: "rgba(134, 195, 206, 0.4)",
    iconColor: "linear-gradient(135deg, #86c3ce, #4a7f84)",
    titleColor: "#4a7f84",
    priceColor: "#315e63",
    textColor: "#5f9297",
  },

  {
    id: "reading-60",
    title: "60 minute reading",
    price: "$65",
    description: "More time to explore questions, themes, and guidance",
    background: "linear-gradient(135deg, #f0f9fa 0%, #e0f2f5 100%)",
    borderColor: "rgba(134, 195, 206, 0.4)",
    iconColor: "linear-gradient(135deg, #86c3ce, #4a7f84)",
    titleColor: "#4a7f84",
    priceColor: "#315e63",
    textColor: "#5f9297",
  },

  {
    id: "reading-email",
    title: "email reading",
    price: "$25",
    description:
      "Not up for chatting? Send Crystal three questions, and she'll provide a personal reading with answers delivered to your email.",
    background: "linear-gradient(135deg, #f0f9fa 0%, #e0f2f5 100%)",
    borderColor: "rgba(134, 195, 206, 0.4)",
    iconColor: "linear-gradient(135deg, #86c3ce, #4a7f84)",
    titleColor: "#4a7f84",
    priceColor: "#315e63",
    textColor: "#5f9297",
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
        <h2 className="booking-modal__title">Choose A Reading</h2>
        <p className="booking-modal__intro">
          Choose a reading and a time that works for you. We look forward to
          connecting.
        </p>
        <div className="reading__options">
          {readingOptions.map((option) => (
            <button
              className="reading__option"
              type="button"
              key={option.id}
              style={{
                background: option.background,
                borderColor: option.borderColor,
              }}
            >
              <div
                className="reading-icon__container"
                style={{
                  background: option.iconColor,
                }}
              >
                {option.id === "reading-email" ? (
                  <Mail className="mail__icon" strokeWidth={1} />
                ) : (
                  <Clock className="clock__icon" strokeWidth={1} />
                )}
              </div>
              <div className="content__option">
                <h3
                  className="option__title"
                  style={{ color: option.titleColor }}
                >
                  {option.title}
                </h3>
                <p
                  className="reading__price"
                  style={{ color: option.priceColor }}
                >
                  {option.price}
                </p>
                <p
                  className="reading__description"
                  style={{ color: option.textColor }}
                >
                  {option.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BookingModal;

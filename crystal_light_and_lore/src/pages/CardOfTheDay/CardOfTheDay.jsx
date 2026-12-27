import { useState, useEffect } from "react";
import { Sun, Sparkles } from "lucide-react";
import { getCard } from "../../data/tarotApi";
import BackToHome from "../../components/BackToHome/BackToHome";
import TarotCardDisplay from "../../components/TarotCardDisplay/TarotCardDisplay";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import "./CardOfTheDay.css";

function getReadingDate() {
  const now = new Date();
  if (now.getHours() < 3) {
    now.setDate(now.getDate() - 1);
  }
  return now;
}

function CardOfTheDay() {
  const [selectedCard, setSelectedCard] = useState(null);
  const [orientation, setOrientation] = useState(null);
  const [error, setError] = useState(null);
  const currentDate = getReadingDate().toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const cardDeck = await getCard();

        if (cardDeck.length === 0) {
          throw new Error("No tarot cards were returned by the API");
        }

        const readingDate = getReadingDate().toLocaleDateString();
        const savedReading = localStorage.getItem("dailyTarotCard");

        if (savedReading) {
          const parsedReading = JSON.parse(savedReading);
          if (parsedReading.readingDate === readingDate) {
            setSelectedCard(parsedReading.card);
            setOrientation(parsedReading.orientation);
            return;
          }
        }

        const card = cardDeck[Math.floor(Math.random() * cardDeck.length)];
        setSelectedCard(card);

        let orientation;

        if (Math.random() >= 0.5) {
          orientation = "Upright";
        } else {
          orientation = "Reversed";
        }
        setOrientation(orientation);
        const newReading = { card, orientation, readingDate };
        localStorage.setItem("dailyTarotCard", JSON.stringify(newReading));
      } catch (error) {
        console.error(error);
        setError(
          "We couldn't load your daily tarot card. Please try again later."
        );
      }
    };
    fetchCards();
  }, []);

  return (
    <section className="daily__page">
      <BackToHome />
      <div className="daily__container">
        <Sun className="daily__sun" strokeWidth={1.2} />
        <h2 className="daily__title">Daily Tarot Card</h2>
        <p className="date">{currentDate}</p>
        <p className="daily__quote">
          "This is your divine message for today. Carry its wisdom with you
          throughout your journey."
        </p>

        {error && <ErrorMessage message={error} />}

        {selectedCard ? (
          <TarotCardDisplay card={selectedCard} orientation={orientation} />
        ) : (
          <></>
        )}
        <div className="daily__footer">
          <p className="footer__text">
            Meditate on this card's message. A new card will be revealed
            tomorrow at dawn.
          </p>
          <div className="footer__sparkles">
            <Sparkles className="day__sparkles" strokeWidth={1.5} />
            <Sparkles className="day__sparkles" strokeWidth={1.5} />
            <Sparkles className="day__sparkles" strokeWidth={1.5} />
          </div>
        </div>
      </div>
    </section>
  );
}
export default CardOfTheDay;

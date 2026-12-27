import { useState, useEffect } from "react";
import { Sparkles, Heart } from "lucide-react";
import { revealingMessages } from "../../components/RevealingMessage/RevealingMessage.jsx";
import { getCard } from "../../data/tarotApi.js";
import TarotCardDisplay from "../../components/TarotCardDisplay/TarotCardDisplay";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage.jsx";
import BackToHome from "../../components/BackToHome/BackToHome";
import "./RandomCard.css";

const randomDots = [...Array(7)].map((_, i) => (
  <div key={i} className="random__dot" />
));

function RandomCard() {
  const [showCard, setShowCard] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [revealingMessage, setRevealingMessage] = useState("");
  const [cards, setCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [orientation, setOrientation] = useState(null);
  const [error, setError] = useState(null);

  function handleClick() {
    if (cards.length === 0) {
      return;
    }
    setShowCard(false);
    setIsRevealing(true);
    setSelectedCard(null);

    const randomMessage =
      revealingMessages[Math.floor(Math.random() * revealingMessages.length)];
    setRevealingMessage(randomMessage);

    setTimeout(() => {
      setShowCard(true);
      setIsRevealing(false);
    }, 1000);

    const card = cards[Math.floor(Math.random() * cards.length)];
    setSelectedCard(card);

    if (Math.random() >= 0.5) {
      setOrientation("Upright");
    } else {
      setOrientation("Reversed");
    }
  }

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const cardDeck = await getCard();

        if (cardDeck.length === 0) {
          throw new Error("No tarot cards were returned by the API");
        }
        setCards(cardDeck);
      } catch (err) {
        console.error(err);
        setError(
          "We couldn't load your random tarot card. Please try again later."
        );
      }
    };
    fetchCards();
  }, []);

  return (
    <section className="random__page">
      <BackToHome />
      <div
        className={`random__container ${
          showCard ? "random__container--revealed" : ""
        }`}
      >
        <div className="random-icon__container">
          <Sparkles className="random__icon" strokeWidth={1} />
          <Heart className="random__icon" strokeWidth={1} />
          <Sparkles className="random__icon" strokeWidth={1} />
        </div>
        <h2 className="random__title">Draw Your Card</h2>
        <p className="random__instructions">
          Take a deep breath. Center yourself. When you're ready, ask yourself a
          question and draw a card.
        </p>
        <p className="random__quote">
          "Trust the devine timing. The card you need will always find you."
        </p>
        <div
          className={
            showCard
              ? "before-card__revealed fade-in"
              : isRevealing
                ? "revealing__container"
                : "before-card__placeholder"
          }
        >
          {showCard ? (
            <TarotCardDisplay card={selectedCard} orientation={orientation} />
          ) : isRevealing ? (
            <>
              <div className="revealing__icons">
                <Sparkles className="revealing__sparkle" strokeWidth={1} />
                <Heart className="revealing__heart" strokeWidth={1} />
                <Sparkles className="revealing__sparkle" strokeWidth={1} />
              </div>
              <p className="revealing__message">{revealingMessage} </p>
            </>
          ) : (
            <Sparkles className="container__sparkle" strokeWidth={1} />
          )}
        </div>
        {error && <ErrorMessage message={error} />}

        <button
          className="random-card__button"
          type="button"
          onClick={handleClick}
          disabled={isRevealing || cards.length === 0}
        >
          <Sparkles className="button__sparkles" strokeWidth={1.5} />
          Draw Card
          <Sparkles className="button__sparkles" strokeWidth={1.5} />
        </button>
        <p className="random-footer__text">
          Each card drawn is a sacred moment. Take time to reflect on its
          message before drawing again.
        </p>
        <div className="random__dots">{randomDots}</div>
      </div>
    </section>
  );
}

export default RandomCard;

import { Sparkles } from "lucide-react";
import "./TarotCardDisplay.css";

function TarotCardDisplay({ card, orientation }) {
  return (
    <section className="card__display">
      <div className="card__top" />
      <img
        className={
          orientation === "Reversed" ? "tarot__image-reversed" : "tarot__image"
        }
        src={card.image}
        alt="tarot image"
      ></img>
      <h2 className="tarot__name">{card.name}</h2>
      <h3 className="tarot__orientation">{orientation}</h3>
      <div className="card__divider">
        <div className="card__divider-line card__divider-line-left" />
        <Sparkles className="card__sparkles" strokeWidth={1.5} />
        <div className="card__divider-line card__divider-line-right" />
      </div>
      <p className="tarot__meaning">
        {orientation === "Upright" ? card.upright : card.reversed}
      </p>

      <div className="card__content" />
    </section>
  );
}

export default TarotCardDisplay;

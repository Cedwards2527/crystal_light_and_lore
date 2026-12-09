import "./TarotCardDisplay.css";

function TarotCardDisplay() {
  return (
    <section className="card__display">
      <div className="card__top" />
      <img className="tarot__image"></img>
      <h2 className="tarot__name"></h2>
      <h3 className="tarot__orientation"></h3>
      <p className="tarot__meaning"></p>

      <div className="card__content" />
    </section>
  );
}

export default TarotCardDisplay;

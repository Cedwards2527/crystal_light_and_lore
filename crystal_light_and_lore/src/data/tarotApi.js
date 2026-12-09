const handleServerResponse = (res) => {
  return res.ok ? res.json() : Promise.reject(`Error: ${res.status}`);
};

export const getCard = async () => {
  const res = await fetch(
    "https://tarostarot.com/tarot-card-data/tarot-cards.json"
  );

  const data = await handleServerResponse(res);
  const { cards } = data;
  return cards;
};

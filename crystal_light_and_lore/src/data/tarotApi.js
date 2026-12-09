const handleServerResponse = (res) => {
  return res.ok ? res.json() : Promise.reject(`Error: ${res.status}`);
};

export const getCard = async () => {
  return await fetch("https://tarostarot.com/tarot-card-data/tarot-cards.json");
};

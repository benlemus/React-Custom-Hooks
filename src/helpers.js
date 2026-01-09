import { v1 as uuid } from "uuid";

/* Select a random element from values array. */
function choice(values) {
  const randIdx = Math.floor(Math.random() * values.length);
  return values[randIdx];
}

function formatPlayingCard(cardData) {
  return {
    id: uuid(),
    image: cardData.cards[0].image,
  };
}

function formatPokemon(pokeData) {
  return {
    id: uuid(),
    front: pokeData.sprites.front_default,
    back: pokeData.sprites.back_default,
    name: pokeData.name,
    stats: pokeData.stats.map((stat) => ({
      value: stat.base_stat,
      name: stat.stat.name,
    })),
  };
}

export { choice, formatPlayingCard, formatPokemon };

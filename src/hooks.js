import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { formatPlayingCard, formatPokemon } from "./helpers";

function useFlip(initialIsFacingUp = false) {
  const [isFacingUp, setIsFacingUp] = useState(initialIsFacingUp);
  const flipCard = () => {
    setIsFacingUp((isUp) => !isUp);
  };
  return [isFacingUp, flipCard];
}

function useAxios(key) {
  const [data, setData] = useLocalStorage(key, []);
  const addData = async (url) => {
    let res;
    try {
      res = await axios.get(url);
      console.log(res);
    } catch (e) {
      console.error("Error fetching data:", e);
    }
    try {
      if (url.includes("deckofcardsapi")) {
        setData((data) => [...data, formatPlayingCard(res.data)]);
        return;
      }
      if (url.includes("pokeapi")) {
        setData((data) => [...data, formatPokemon(res.data)]);
        return;
      }
    } catch (e) {
      console.error("Error formatting data:", e);
    }
  };

  const removeData = () => {
    setData([]);
  };

  return [data, addData, removeData];
}

function useLocalStorage(key, defaultValue) {
  const getInitial = () => {
    const stored = window.localStorage.getItem(key);
    if (stored !== null) {
      try {
        return JSON.parse(stored);
      } catch {
        return defaultValue;
      }
    }
    return defaultValue;
  };

  const [value, setValue] = useState(getInitial);

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export { useFlip, useAxios, useLocalStorage };

import { useState, useEffect } from "react";

export type TimeOfDay = "day" | "night";

function getTimeOfDay(): TimeOfDay {
  const h = new Date().getHours();
  return h >= 6 && h < 18 ? "day" : "night";
}

export function useDayNight(): TimeOfDay {
  const [tod, setTod] = useState<TimeOfDay>(getTimeOfDay);

  useEffect(() => {
    const interval = setInterval(() => {
      setTod(getTimeOfDay());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (tod === "night") {
      root.classList.add("is-night");
      root.classList.remove("is-day");
    } else {
      root.classList.add("is-day");
      root.classList.remove("is-night");
    }
  }, [tod]);

  return tod;
}

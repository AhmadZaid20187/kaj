"use client";

import { useSyncExternalStore } from "react";
import { getDhakaTime, getDhakaToday } from "@/lib/dates";

// Looks often, so it is also right soon after the computer was asleep. React only
// draws again when the text below changes, which is once a minute.
function subscribe(onChange) {
  const timer = setInterval(onChange, 5000);
  return () => clearInterval(timer);
}

const getNow = () => `${getDhakaToday()} ${getDhakaTime()}`;
const getServerNow = () => ""; // also used for the first browser render, so both match

// { today: "2026-12-26", time: "15:20" } in Bangladesh, or {} on the server
export default function useDhakaNow() {
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);
  if (!now) return {};
  const [today, time] = now.split(" ");
  return { today, time };
}

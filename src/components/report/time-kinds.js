import { Coffee, Hourglass, Target } from "lucide-react";

// The icon and color of each kind in TIME_KINDS. The colors can be told apart by people
// who are color blind, and there is always a word next to them too.
export const KIND_LOOKS = {
  useful: { icon: Target, color: "#0369e0" },
  rest: { icon: Coffee, color: "#0d9488" },
  wasted: { icon: Hourglass, color: "#d97706" },
};

import type { Complex } from "../quantum/simulator";

export function decimal(n: number, digits = 5) {
  return Number(n.toFixed(digits)).toString();
}

export function amplitude([real, imag]: Complex, digits = 5) {
  const a = decimal(real, digits);
  const b = decimal(imag, digits);
  if (b === "0") return a;
  if (a === "0") return b + "i";
  return (
    a + (imag >= 0 ? " + " : " − ") + decimal(Math.abs(imag), digits) + "i"
  );
}

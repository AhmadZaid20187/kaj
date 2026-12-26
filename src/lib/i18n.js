// Languages and translating. No server code here, so both the browser and the server
// can use it. The Bangla text is in messages/bn.js.

export const LANGUAGES = ["bn", "en"];
export const LANGUAGE_COOKIE = "kaj-language";

export function isLanguage(value) {
  return LANGUAGES.includes(value);
}

// The key is the English text itself. Text without a translation stays in English.
// "Achieved|chart" is shown as "Achieved": the part after | is for a word that needs two
// different translations.
// translate(messages, "{done} of {count} done", { done: 2, count: 5 })
export function translate(messages, text, values = {}) {
  const translated = messages && Object.hasOwn(messages, text) ? messages[text] : text.split("|")[0];
  // In one go, so a "{...}" that a user typed in a title is left alone
  return translated.replace(/\{(\w+)\}/g, (match, name) =>
    Object.hasOwn(values, name) ? String(values[name]) : match,
  );
}

// Marks a text that is translated later, with t(label), such as the choices of a list.
// It changes nothing: scripts/check-bangla.mjs looks for it.
export const markText = (text) => text;

// "19:05" -> "১৯:০৫"
export function toBanglaDigits(text) {
  return String(text).replace(/\d/g, (digit) => "০১২৩৪৫৬৭৮৯"[digit]);
}

// "১৯" -> "19", for numbers that people type
export function toEnglishDigits(text) {
  return text.replace(/[০-৯]/g, (digit) => "০১২৩৪৫৬৭৮৯".indexOf(digit));
}

const numberFormat = new Intl.NumberFormat("en-IN");

// 125000 -> "1,25,000" or "১,২৫,০০০"
export function formatNumber(number, language) {
  const text = numberFormat.format(number);
  return language === "bn" ? toBanglaDigits(text) : text;
}

// Makes the t() function of a language: t("{done} of {count} done", { done, count }).
// In Bangla, numbers in the values get Bangla digits.
export function createT(language, messages) {
  return (text, values = {}) => {
    if (language !== "bn") return translate(messages, text, values);
    const shown = Object.entries(values).map(([name, value]) => [
      name,
      typeof value === "number" ? formatNumber(value, language) : value,
    ]);
    return translate(messages, text, Object.fromEntries(shown));
  };
}

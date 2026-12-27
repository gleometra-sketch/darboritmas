import { numberWordsToDigits } from "./numbers";

// Padiktuoto teksto pastabai biurui valymas (be React, kad būtų galima testuoti).
// Iš to, ką žmogus pasakė, paliekama tik esmė: medžiaga ar žinutė. Pašalinama: sveikinimai,
// „pranešk biurui“, „man reikia“, užsikirtimai („ee“, „nu“, „tipo“), pasikartojantys žodžiai ir pabaigos („viskas, ačiū“).

const B = String.raw`(?<![\p{L}\p{N}])`;
const E = String.raw`(?![\p{L}\p{N}])`;
const SEP = String.raw`(?:[\s,.:;!?\-–]+|$)`;

const FILLERS = new RegExp(
  `${B}(?:ee+|ėė+|ė|m{3,}|hm+|aa+|eh|uh|um|nu|na|tipo|vot|žodžiu|sakykim|sakykime|ta prasme|kaip čia|taip sakant|trumpai tariant)${E}`,
  "giu",
);

const GREETING = String.raw`(?:labas rytas|laba diena|labas vakaras|labas|sveiki|alio|klausyk|klausykit)`;
const REPORT_VERB = String.raw`(?:prašau\s+)?(?:pranešk|pranešti|praneškite|parašyk|parašykite|užrašyk|užrašykite|užsirašyk|užfiksuok|įrašyk|pasakyk|perduok)(?:\s+(?:man|mums))?(?:\s+(?:biurui|biure|į biurą|ofisui|vadovui|šefui))?(?:\s+kad)?`;
const LABEL = String.raw`(?:(?:pastaba|žinutė|užrašas|pranešimas)(?:\s+biurui)?|biurui|biure|ofisui)(?:\s+kad)?`;
const NEED = String.raw`(?:(?:man|mums)\s+)?(?:reikia|reikės|reikėtų|prašau|prašom|prašome|norėčiau|noriu|užsakykite|užsakyti|atvežkite|atvežkit|atvežk|nupirkite|nupirkit|nupirk|užsakykit)(?:\s+kad)?`;
const LEADING = new RegExp(`^\\s*(?:${GREETING}|${REPORT_VERB}|${LABEL}|${NEED}|kad)${SEP}`, "iu");
const ONLY_CLOSING = /^(?:tai ir viskas|tai viskas|ir viskas|viskas|tiek|ačiū|dėkui|baigiau|gerai|aišku|ok|okey)[\s.!?]*$/iu;

const TRAILING = new RegExp(
  `(?:[\\s,.:;!?\\-–]+(?:tai ir viskas|tai viskas|ir viskas|viskas|tiek žinučių|tiek|ačiū labai|ačiū|dėkui|baigiau|gerai|aišku|ok|okey))+[\\s.!?]*$`,
  "iu",
);

const REPEATED_WORD = /(?<![\p{L}\p{N}])(\p{L}{3,})(?:\s+\1)+(?![\p{L}\p{N}])/giu;

/** Grąžina išvalytą tekstą arba tuščią eilutę, jei pasakyta tik įžanga be turinio. */
export function cleanDictation(input: string): string {
  let s = input.replace(/\s+/g, " ").trim();
  if (!s) return "";
  s = s.replace(FILLERS, " ").replace(/\s+/g, " ").trim();
  for (let i = 0; i < 8; i++) {
    const next = s.replace(LEADING, "").trim();
    if (next === s) break;
    s = next;
  }
  s = s.replace(TRAILING, "").trim();
  if (ONLY_CLOSING.test(s)) return "";
  s = s.replace(REPEATED_WORD, "$1");
  s = numberWordsToDigits(s);
  s = s
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/([,;:])(?:\s*[,;:])+/g, "$1")
    .replace(/^[\s,.:;!?\-–]+/, "")
    .replace(/[\s,;:\-–]+$/, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!s) return "";
  return s.charAt(0).toLocaleUpperCase("lt") + s.slice(1);
}

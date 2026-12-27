// Lietuviški skaičiai žodžiais -> skaitmenys ir matavimo vienetų santrumpos (be React, testuojama).
// „dvidešimt milimetrų“ -> „20 mm“, „du šimtai penkiasdešimt“ -> „250“, „vienas kablelis penki metro“ -> „1,5 m“.

type Kind = "U" | "T" | "D" | "H" | "K";
type Tok = { kind: Kind; value: number };

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ė/g, "e");

const T: Record<string, Tok> = {};
const add = (kind: Kind, value: number, forms: string) => forms.split(/\s+/).forEach((f) => (T[fold(f)] = { kind, value }));

add("U", 1, "vienas viena vieno vienos vienam vienai vienu vieną vienus vienų");
add("U", 2, "du dvi dviejų dviem dvejus dvejų");
add("U", 3, "trys trijų trims tris");
add("U", 4, "keturi keturios keturių keturiems keturis keturias");
add("U", 5, "penki penkios penkių penkiems penkis penkias");
add("U", 6, "šeši šešios šešių šešiems šešis šešias");
add("U", 7, "septyni septynios septynių septyniems septynis septynias");
add("U", 8, "aštuoni aštuonios aštuonių aštuoniems aštuonis aštuonias");
add("U", 9, "devyni devynios devynių devyniems devynis devynias");
add("D", 10, "dešimt dešimties dešimčiai");
add("T", 11, "vienuolika vienuolikos");
add("T", 12, "dvylika dvylikos");
add("T", 13, "trylika trylikos");
add("T", 14, "keturiolika keturiolikos");
add("T", 15, "penkiolika penkiolikos");
add("T", 16, "šešiolika šešiolikos");
add("T", 17, "septyniolika septyniolikos");
add("T", 18, "aštuoniolika aštuoniolikos");
add("T", 19, "devyniolika devyniolikos");
add("D", 20, "dvidešimt dvidešimties");
add("D", 30, "trisdešimt trisdešimties");
add("D", 40, "keturiasdešimt keturiasdešimties");
add("D", 50, "penkiasdešimt penkiasdešimties");
add("D", 60, "šešiasdešimt šešiasdešimties");
add("D", 70, "septyniasdešimt septyniasdešimties");
add("D", 80, "aštuoniasdešimt aštuoniasdešimties");
add("D", 90, "devyniasdešimt devyniasdešimties");
add("H", 100, "šimtas šimtai šimto šimtų šimtus šimtą");
add("K", 1000, "tūkstantis tūkstančiai tūkstančių tūkstantį tūkstančio");

const ALLOWED: Record<Kind, Kind[]> = { U: ["H", "K"], T: ["K"], D: ["U", "K"], H: ["U", "T", "D", "K"], K: ["U", "T", "D", "H"] };

/** Vienas skaičius iš žodžių eilės: true, jei žodis gali tęsti skaičių. */
function valueOf(run: Tok[]): number {
  let total = 0;
  let cur = 0;
  for (const t of run) {
    if (t.kind === "H") cur = (cur || 1) * 100;
    else if (t.kind === "K") {
      total += (cur || 1) * 1000;
      cur = 0;
    } else cur += t.value;
  }
  return total + cur;
}

const UNITS: [RegExp, string][] = [
  [/(\d)\s+kvadratin\p{L}*\s+metr\p{L}*/giu, "$1 m²"],
  [/(\d)\s+kubin\p{L}*\s+metr\p{L}*/giu, "$1 m³"],
  [/(\d)\s+milimetr\p{L}*/giu, "$1 mm"],
  [/(\d)\s+centimetr\p{L}*/giu, "$1 cm"],
  [/(\d)\s+kilogram\p{L}*/giu, "$1 kg"],
  [/(\d)\s+litr\p{L}*/giu, "$1 l"],
  [/(\d)\s+metr\p{L}*/giu, "$1 m"],
  [/(\d)\s+vienet\p{L}*/giu, "$1 vnt."],
];

/** „dvidešimt milimetrų“ -> „20 mm“. Tekstas be skaičių žodžiais lieka toks pat. */
export function numberWordsToDigits(input: string): string {
  const parts = input.split(/(\s+)/); // žodžiai ir tarpai pakaitomis
  const out: string[] = [];
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    const m = /^([\p{P}]*)([\p{L}]+)([\p{P}]*)$/u.exec(p);
    const tok = m ? T[fold(m[2])] : undefined;
    if (!m || !tok) {
      out.push(p);
      continue;
    }
    // „dar vieną“, „vieno ventilio“: pavienis „vienas“ be vieneto lieka žodžiu (tai ne kiekis, o įprasta kalba)
    if (tok.value === 1 && tok.kind === "U" && !m[3]) {
      const next = fold(/^[\p{P}]*([\p{L}]+)/u.exec(parts[i + 2] ?? "")?.[1] ?? "");
      const nextTok = T[next];
      if (!nextTok && !/^(metr|litr|kilogram|gram|milimetr|centimetr|vienet|kvadrat|kubin|kablel)/.test(next)) {
        out.push(p);
        continue;
      }
    }
    // renkame eilę iš kelių skaičių žodžių, atskirtų tik tarpais
    const run: Tok[] = [tok];
    let j = i;
    let trailing = m[3];
    while (!trailing && j + 2 < parts.length) {
      const n = /^([\p{P}]*)([\p{L}]+)([\p{P}]*)$/u.exec(parts[j + 2]);
      const nt = n && !n[1] ? T[fold(n[2])] : undefined;
      if (!n || !nt || !ALLOWED[run[run.length - 1].kind].includes(nt.kind)) break;
      run.push(nt);
      trailing = n[3];
      j += 2;
    }
    out.push(`${m[1]}${valueOf(run)}${trailing}`);
    i = j;
  }
  let s = out.join("");
  s = s.replace(/(\d+)\s+kablel\p{L}*\s+(\d+)/giu, "$1,$2");
  s = s.replace(/(?<![\p{L}\p{N}])pusantr[oa]s?(?![\p{L}\p{N}])/giu, "1,5");
  for (const [re, to] of UNITS) s = s.replace(re, to);
  return s;
}

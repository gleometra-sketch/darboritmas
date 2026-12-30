/**
 * Funkcijų sąrašas pagal tai, ką programa dabar tikrai daro (žr. docs/DARBUOTOJAS.md, docs/ADMINISTRATORIUS.md,
 * docs/MEDZIAGOS.md). Pridedant naują funkciją programoje, papildykite ir šį sąrašą.
 */
export type Feature = { title: string; text: string; tone: "blue" | "red" };

export const FEATURES: Feature[] = [
  {
    title: "Objektų ir darbų valdymas",
    text: "Kurkite darbų objektus ir užduotis, priskirkite darbuotojus bei darbų atlikimo datas. Darbuotojai telefone mato objekto adresą su nuoroda į žemėlapį, užsakymo numerį ir atliktų užduočių eigą.",
    tone: "blue",
  },
  {
    title: "Darbų planavimo kalendorius",
    text: "Mėnesio ir savaitės kalendoriuje matykite, kiek darbų suplanuota kiekvienai dienai. Perkelkite darbus į kitą dieną, o darbus be nustatytos datos patogiai raskite atskirame sąraše.",
    tone: "red",
  },
  {
    title: "Darbo laiko apskaita telefone",
    text: "Darbuotojai telefone gali pradėti darbą, pažymėti pertrauką, tęsti ir užbaigti darbo laiką. Įrašus fiksuoja serveris, o laikmačio būsena matoma telefone ir kompiuteryje. Nedirbama diena pažymima vienu paspaudimu.",
    tone: "blue",
  },
  {
    title: "Darbo valandos ir atlyginimo skaičiavimas",
    text: "Peržiūrėkite dirbtas valandas už dieną, savaitę ar mėnesį, patikrinkite ankstesnių mėnesių istoriją ir apskaičiuokite atlyginimą pagal valandinį įkainį. Valandinis įkainis saugomas tik darbuotojo įrenginyje.",
    tone: "red",
  },
  {
    title: "Medžiagų užsakymas objektams",
    text: "Darbuotojai gali vienu prašymu pateikti kelių reikalingų medžiagų sąrašą, nurodyti kiekius, matavimo vienetus ir objektą. Biuras mato bendrą užsakymų sąrašą, gali filtruoti prašymus, koreguoti kiekius ir pažymėti medžiagas kaip nupirktas.",
    tone: "blue",
  },
  {
    title: "Pastabos ir informacija prie darbų",
    text: "Darbuotojai gali parašyti arba padiktuoti pastabą tiesiai prie konkretaus darbo. Biuras mato su užduotimi susijusią informaciją vienoje vietoje, todėl sumažėja poreikis ieškoti žinučių ar skambinti dėl detalių.",
    tone: "red",
  },
  {
    title: "Darbuotojų ir įmonės darbų valdymas",
    text: "Administratorius gali tvarkyti objektus, kviesti darbuotojus, keisti jų vaidmenis ir koreguoti darbo laiko įrašus, pavyzdžiui, jei darbuotojas pamiršo paspausti darbo pabaigos mygtuką.",
    tone: "blue",
  },
  {
    title: "Atskiri kiekvienos įmonės duomenys",
    text: "Kiekviena įmonė mato tik savo objektus, darbus ir darbuotojų darbo valandas. Duomenys saugomi serveryje, todėl jie nėra priklausomi vien nuo telefono atminties.",
    tone: "red",
  },
];

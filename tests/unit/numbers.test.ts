import { test } from "node:test";
import assert from "node:assert/strict";
import { numberWordsToDigits as n } from "../../src/lib/work/numbers";

test("vienaženkliai ir linksniai", () => {
  assert.equal(n("du metrai vamzdžio"), "2 m vamzdžio");
  assert.equal(n("dviejų metrų vamzdžio"), "2 m vamzdžio");
  assert.equal(n("trys čiaupai"), "3 čiaupai");
  assert.equal(n("penkių movų"), "5 movų");
  assert.equal(n("šešios alkūnės"), "6 alkūnės");
  assert.equal(n("aštuonis varžtus"), "8 varžtus");
});

test("dešimtys, paaugliai ir sudėtiniai skaičiai", () => {
  assert.equal(n("dvidešimt milimetrų"), "20 mm");
  assert.equal(n("dvidešimt penki kaiščiai"), "25 kaiščiai");
  assert.equal(n("penkiolika litrų"), "15 l");
  assert.equal(n("vienuolika vamzdžių"), "11 vamzdžių");
  assert.equal(n("šimtas dvidešimt kilogramų"), "120 kg");
  assert.equal(n("du šimtai penkiasdešimt"), "250");
  assert.equal(n("du tūkstančiai trys šimtai"), "2300");
});

test("vienetai, kvadratai ir kablelis", () => {
  assert.equal(n("dvidešimt kvadratinių metrų plytelių"), "20 m² plytelių");
  assert.equal(n("vienas kablelis penki metro"), "1,5 m");
  assert.equal(n("pusantro metro vamzdžio"), "1,5 m vamzdžio");
  assert.equal(n("keturi vienetai"), "4 vnt.");
});

test("du atskiri skaičiai nesusilieja", () => {
  assert.equal(n("du trys"), "2 3");
  assert.equal(n("dvi dvidešimt"), "2 20");
  assert.equal(n("penki penki"), "5 5");
});

test("be skaičių žodžiais tekstas nesikeičia; skaitmenys ir vienetai lieka", () => {
  assert.equal(n("Plytelių klijai 25 kg"), "Plytelių klijai 25 kg");
  assert.equal(n("vamzdis 20 mm"), "vamzdis 20 mm");
  assert.equal(n("metrų juosta ir litrų kibiras"), "metrų juosta ir litrų kibiras");
  assert.equal(n("Sandėlyje dešimtis dėžių"), "Sandėlyje dešimtis dėžių");
});

test("skyryba aplink skaičius išlieka", () => {
  assert.equal(n("reikia dviejų, trijų ir penkių"), "reikia 2, 3 ir 5");
  assert.equal(n("movos – dvidešimt."), "movos – 20.");
});

test("pavienis „vienas“ be vieneto nekeičiamas", () => {
  assert.equal(n("reikia dar vieną"), "reikia dar vieną");
  assert.equal(n("vieno ventilio"), "vieno ventilio");
  assert.equal(n("vienas metras"), "1 m");
  assert.equal(n("šimtas vienas"), "101");
});

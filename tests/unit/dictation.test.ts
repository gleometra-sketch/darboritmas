import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanDictation } from "../../src/lib/work/dictation";

test("pašalina sveikinimą, „pranešk biurui“ ir pabaigos žodžius", () => {
  assert.equal(cleanDictation("Labas, pranešk biurui, kad reikia dviejų metrų vamzdžio, ačiū"), "2 m vamzdžio");
  assert.equal(cleanDictation("Pranešk biurui kad reikia 5 movų 20 mm. Viskas."), "5 movų 20 mm");
  assert.equal(cleanDictation("Biurui: reikia plytelių klijų 25 kg, tai ir viskas"), "Plytelių klijų 25 kg");
});

test("pašalina užsikirtimus ir pasikartojančius žodžius", () => {
  assert.equal(cleanDictation("ee reikia penkių movų nu 20 mm ėė viskas"), "5 movų 20 mm");
  assert.equal(cleanDictation("man reikia reikia 3 vamzdžių vamzdžių"), "3 vamzdžių");
  assert.equal(cleanDictation("tipo sakykim 2 čiaupų"), "2 čiaupų");
});

test("pastabos be medžiagų lieka tokios pačios (tik pirma raidė didžioji)", () => {
  assert.equal(cleanDictation("klientas prašo skambinti"), "Klientas prašo skambinti");
  assert.equal(cleanDictation("Pastaba: klientas prašo skambinti rytoj"), "Klientas prašo skambinti rytoj");
  assert.equal(cleanDictation("Plytelių klijai 25 kg"), "Plytelių klijai 25 kg");
});

test("vidurio žodis „reikia“ ir skaičiai nekeičiami", () => {
  assert.equal(cleanDictation("Sandėlyje reikia 5 vamzdžių po 2 m"), "Sandėlyje reikia 5 vamzdžių po 2 m");
  assert.equal(cleanDictation("pjūklas 1,5 mm ir 22 varžtai"), "Pjūklas 1,5 mm ir 22 varžtai");
});

test("tik įžanga be turinio -> tuščia", () => {
  assert.equal(cleanDictation("Labas, pranešk biurui"), "");
  assert.equal(cleanDictation("ee nu viskas"), "");
  assert.equal(cleanDictation("   "), "");
});

test("žodžiai su užsikirtimų raidėmis viduje nesugadinami", () => {
  assert.equal(cleanDictation("nuoroda ir naujas tipologijos darbas"), "Nuoroda ir naujas tipologijos darbas");
  assert.equal(cleanDictation("Vamzdžio movos ir nutekėjimas"), "Vamzdžio movos ir nutekėjimas");
});

test("„tai viskas“ ir daugiskaitos įsakmai", () => {
  assert.equal(cleanDictation("nu tipo reikia kaiščių, žodžiu, penkiasdešimt vienetų, tai viskas"), "Kaiščių, 50 vnt.");
  assert.equal(cleanDictation("Atvežkit silikono, 4 vamzdelius"), "Silikono, 4 vamzdelius");
});

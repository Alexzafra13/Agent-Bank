// Pruebas de la lógica de index.html (datos de bancos y comprobador de IBAN).
// Ejecutar: node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { generar, leerCapturas } from "../tools/capturas.mjs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const pure = html.slice(html.indexOf("// @@PURE-START"), html.indexOf("// @@PURE-END"));
const ctx = {};
vm.runInNewContext(pure + "\nthis.BANKS=BANKS;this.ibanCheck=ibanCheck;this.steps=steps;this.DEMO_IBAN=DEMO_IBAN;", ctx);
const { BANKS, ibanCheck, steps, DEMO_IBAN } = ctx;

test("hay bancos y todos tienen los campos necesarios", () => {
  assert.ok(BANKS.length >= 10);
  for (const b of BANKS) {
    for (const k of ["n", "app", "tab", "acc", "opts", "pick", "tip"])
      assert.ok(b[k], `${b.n ?? "?"}: falta «${k}»`);
  }
});

test("la opción a pulsar existe en el menú de cada banco", () => {
  for (const b of BANKS) assert.ok(b.opts.includes(b.pick), `${b.n}: «${b.pick}» no está en opts`);
});

test("cada banco tiene color y una disposición válida", () => {
  for (const b of BANKS) {
    assert.match(b.color, /^#[0-9a-f]{6}$/i, `${b.n}: color`);
    assert.ok(["lista", "botones", "puntos", "visible", "cabecera"].includes(b.layout), `${b.n}: layout «${b.layout}»`);
  }
});

test("cada banco indica si su ruta está comprobada, y las comprobadas tienen fuente", () => {
  for (const b of BANKS) {
    assert.ok(["oficial", "pendiente"].includes(b.estado), `${b.n}: estado «${b.estado}»`);
    if (b.estado === "oficial") assert.ok(b.fuente, `${b.n}: falta la fuente`);
  }
});

test("no hay bancos repetidos", () => {
  const names = BANKS.map((b) => b.n.toLowerCase());
  assert.equal(new Set(names).size, names.length);
});

test("cada banco tiene 4 pasos", () => {
  for (const b of BANKS) assert.equal(steps(b).length, 4, b.n);
});

test("el IBAN de ejemplo es válido", () => {
  assert.equal(ibanCheck(DEMO_IBAN).state, "ok");
});

test("IBAN válidos (con y sin espacios, minúsculas, extranjeros)", () => {
  for (const x of ["ES9121000418450200051332", "es91 2100 0418 4502 0005 1332",
                   "ES79 2100 0813 6101 2345 6789", "DE89370400440532013000", "LT121000011101001000"])
    assert.equal(ibanCheck(x).state, "ok", x);
});

test("detecta un dígito cambiado o dos dígitos intercambiados", () => {
  assert.equal(ibanCheck("ES9121000418450200051333").state, "bad");
  assert.equal(ibanCheck("ES9121000418450200051323").state, "bad");
});

test("avisa si faltan o sobran caracteres en un IBAN español", () => {
  assert.equal(ibanCheck("ES912100").state, "short");
  assert.match(ibanCheck("ES912100").msg, /Faltan 16/);
  assert.equal(ibanCheck("ES91210004184502000513321").state, "bad");
});

test("vacío y basura", () => {
  assert.equal(ibanCheck("").state, "empty");
  assert.equal(ibanCheck("   ").state, "empty");
  assert.equal(ibanCheck("hola").state, "bad");
  assert.equal(ibanCheck("1234567890123456").state, "bad");
});

test("la página no tiene campos de contraseña ni envía datos", () => {
  assert.doesNotMatch(html, /type=["']?password/i);
  assert.doesNotMatch(html, /\bfetch\(|XMLHttpRequest|<form/i);
});

test("capturas: cada carpeta corresponde a un banco y sus zonas son válidas", () => {
  const caps = leerCapturas();
  for (const [n, c] of Object.entries(caps)) {
    assert.ok(BANKS.some((b) => b.n === n), `capturas de «${n}»: no hay banco con ese nombre`);
    assert.ok(c.fecha && c.pasos.length, `${n}: falta fecha o pasos`);
    c.pasos.forEach((p, i) => {
      const ultima = i === c.pasos.length - 1;
      if (!(ultima && c.completa)) assert.ok(p.zona, `${n} paso ${i + 1}: falta la zona a pulsar`);
      if (p.zona) {
        const [x, y, w, h] = p.zona;
        assert.ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 100 && y + h <= 100, `${n} paso ${i + 1}: zona fuera de la imagen`);
      }
    });
  }
});

test("capturas/capturas.js está al día (ejecuta: node tools/capturas.mjs)", () => {
  const actual = readFileSync(new URL("../capturas/capturas.js", import.meta.url), "utf8");
  assert.equal(actual, generar());
});

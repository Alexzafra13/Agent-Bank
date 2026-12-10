# Revisión banco a banco

Objetivo: que el simulador siga el **mismo recorrido** que la app real de cada banco hasta el IBAN
(mismas pantallas, en el mismo orden, con los mismos nombres de botón y el botón en el mismo sitio).

## Cómo revisar un banco

1. Abre la app real (la tuya o la de un compañero) y ve hasta el IBAN.
2. Apunta, pantalla a pantalla:
   - nombre de la pestaña donde empiezas (p. ej. «Posición global»),
   - qué pulsas y dónde está (lista, botón redondo bajo el saldo, ⋯ arriba a la derecha, nombre de la cuenta…),
   - el texto exacto de cada botón.
3. Si quieres, haz capturas **tapando tus datos** (saldo, nombre, IBAN) para comparar.
4. Pásalo con este formato y se actualiza la lista `BANKS` de `index.html`:

```
Banco: Santander
Fecha y versión de la app: 12/2026, v.X
Pestaña inicial: ...
Paso 1: pulso ... (dónde está: ...)
Paso 2: pulso ... (dónde está: ...)
El IBAN aparece en: ...
¿Botón de copiar/compartir?: ...
```

## Estado

| Banco | Estado | Fuente / notas |
|---|---|---|
| CaixaBank | ✔ oficial + 📷 capturas | Comprobado en la app (capturas 12/2026): Inicio › «Ver todas» › Mis cuentas › cuenta › «Datos de cuenta» › IBAN. [Ayuda CaixaBank](https://www.caixabank.es/particular/atencioclient/faqs/accesolo_faq7_es.html) |
| BBVA | ✔ oficial | [Guía BBVA](https://www.bbva.es/finanzas-vistazo/tu-guia-bbva/cuentas/numero-de-cuenta-online.html): Posición global › cuenta › volver a pulsar la cuenta |
| Santander | ⚠ pendiente | App nueva desde el 17/03/2026: inicio en una única posición global con productos por categorías ([nota de prensa oficial](https://www.santander.com/es/sala-de-comunicacion/notas-de-prensa/2026/03/santander-espana-estrena-la-nueva-app-global-del-grupo-con-una-version-para-menores-de-edad)). Pasos Cuentas › cuenta › IBAN con opción de copiar: [MovilZona, 06/2025](https://www.movilzona.es/noticias/aplicaciones/copiar-iban-cuenta-bancaria-app/), app anterior. Santander no publica guía oficial del IBAN. Falta comprobarlo en la app nueva |
| Banco Sabadell | ⚠ pendiente | Sin guía oficial encontrada |
| ING | ✔ oficial (sin capturas) | [FAQ oficial ING](https://www.ing.es/preguntas-frecuentes/cuentas): IBAN «justo debajo de su nombre» al entrar en la cuenta; o tres puntos superiores › «Acceder a detalle de la cuenta» › «Copiar» (también impresora y sobre). Falta comprobar la pantalla de inicio de la app |
| Bankinter | ⚠ pendiente | |
| Unicaja | ⚠ pendiente | |
| Abanca | ⚠ pendiente | |
| Kutxabank | ⚠ pendiente | |
| Ibercaja | ⚠ pendiente | |
| Cajamar | ⚠ pendiente | |
| Caja Rural (Ruralvía) | ⚠ pendiente | |
| Openbank | ⚠ pendiente | |
| imagin | ⚠ pendiente | |
| Revolut | ⚠ pendiente | |
| N26 | ⚠ pendiente | |

Cuando un banco se compruebe, cambia en `index.html` su `estado` a `"oficial"` y pon en `fuente`
el enlace de la ayuda o una nota («Comprobado en la app por X, 12/2026»). Los tests exigen la fuente.

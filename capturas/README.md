# Capturas reales por banco

Cada banco con capturas tiene su carpeta (`capturas/<banco>/`) con:

- las imágenes de cada pantalla, en orden (`1.jpg`, `2.jpg`…), **con los datos personales tapados**
  (saldo, nombre, iniciales, IBAN, números de cuenta);
- `pasos.json`:

```json
{
  "banco": "CaixaBank",            // igual que el nombre en BANKS (index.html)
  "fecha": "2026-12",              // cuándo se hicieron las capturas
  "completa": false,               // true cuando la última captura ya muestra el IBAN
  "pasos": [
    { "imagen": "1.jpg",
      "texto": "Qué hay que pulsar (se puede usar <b>negrita</b>)",
      "zona": [x, y, ancho, alto] } // zona a pulsar, en % de la imagen; se omite en la última
  ]
}
```

Después de cambiar algo aquí, ejecuta `node tools/capturas.mjs`, que regenera `capturas/capturas.js`.
GitHub Actions lo hace solo al compilar el .exe.

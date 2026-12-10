# Guía IBAN

Programa de escritorio para Windows que enseña, paso a paso, dónde está el IBAN en la app de cada banco español. Sirve para guiar a una persona que quiere hacerse socia y no sabe dónde mirar su IBAN.

- Simulador de móvil que se puede tocar, con el recorrido de cada banco hasta el IBAN.
- Modo **Guiado** (marca dónde tocar) y modo **Práctica** (sin pistas).
- Pasos escritos al lado, sección «Sin app» y comprobador de IBAN.
- Funciona sin internet. No pide claves ni guarda o envía datos.

## Descargar el .exe

- **Última versión:** pestaña *Releases* del repositorio.
- **Último cambio:** pestaña *Actions* → última ejecución → artefacto `GuiaIBAN`.

Requiere Windows 10/11 (usa Microsoft WebView2, que ya viene instalado).
Como el .exe no está firmado, Windows puede avisar la primera vez: «Más información» → «Ejecutar de todas formas».

## Cambiar los datos de un banco

Todo está en `index.html`, en la lista `BANKS` del principio del script:

| campo  | qué es |
|--------|--------|
| `n`    | nombre del banco |
| `app`  | nombre de la app |
| `tab`  | pestaña donde empezar |
| `acc`  | cómo aparece la cuenta |
| `opts` | opciones al entrar en la cuenta |
| `pick` | la opción que hay que tocar (debe estar en `opts`) |
| `tip`  | consejo extra |
| `color` | color aproximado para reconocer el banco (no el oficial, sin logo) |
| `layout` | dónde está el botón: `lista`, `botones`, `puntos` (⋯), `visible` (IBAN bajo el nombre) o `cabecera` (volver a pulsar la cuenta) |
| `estado` | `oficial` si la ruta está comprobada, `pendiente` si no |
| `fuente` | enlace a la ayuda oficial o nota de quién lo comprobó |

## Pantallas reales

Si un banco tiene capturas en `capturas/<banco>/`, el simulador muestra **la pantalla real** de la app con la zona
que hay que pulsar marcada (se puede cambiar a la simulación). Cómo añadirlas: [`capturas/README.md`](capturas/README.md).
Las capturas deben llevar **tapados los datos personales**: el repositorio es público.

La revisión banco a banco se lleva en [`docs/BANCOS.md`](docs/BANCOS.md).

Para probar sin compilar, abre `index.html` en el navegador.

## Tests y compilación

```bash
node --test tests/*.test.mjs   # datos de bancos y comprobador de IBAN
cargo test                     # en Windows
cargo build --release          # crea target/release/guia-iban.exe
```

Cada vez que se sube un cambio a `main`, GitHub Actions pasa los tests y genera el .exe.
Cada cambio en `main` publica además una versión nueva en *Releases* con el .exe adjunto.

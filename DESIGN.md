# Dirección de diseño: «Del papel al sistema»

## Brief
- **Tema:** Sebastian convierte en software los procesos que las pymes todavía llevan en papel, Excel y WhatsApp (actas, inventarios, visitas de campo, pedidos).
- **Audiencia:** dueños y gerentes de pymes en Colombia y LatAm, además de reclutadores técnicos.
- **Trabajo principal de la página:** que el visitante entienda en segundos qué hace Sebastian y le escriba por WhatsApp.

## Tokens
| Nombre | Hex | Uso |
|---|---|---|
| papel | `#FBFBF7` | fondo |
| banda | `#E2EDDD` | franja verde del papel continuo de impresora contable |
| pauta | `#B7D0BA` | líneas de libro contable, bordes |
| tinta | `#1C2868` | texto principal y botones (azul de bolígrafo) |
| grafito | `#4B4F58` | texto secundario |
| sello | `#C4372C` | solo el sello y las novedades de la demo |

- **Tipografía:**
  - **Bricolage Grotesque** para títulos, condensada (`wdth` 75) y pesada; el ancho variable es parte del diseño.
  - **IBM Plex Sans** para el texto, por su origen de ingeniería.
  - **Caveat** solo para la letra a mano del acta en papel.
- **Bordes redondeados:** 4 px en formularios y campos, 10 px en contenedores. Nunca forma de píldora.

## Layout
```
[Sebastian Henao      Casos  Servicios  Cómo trabajo  Blog     [Escribirme por WhatsApp]]
H1 condensado (izq., 5 col.)              | DEMO: acta de entrega (7 col.)
párrafo + 2 botones                       | papel pautado ⇄ registro digital
                                          | [Pasar a digital]
--------------------------------------------------------------------------
Casos: arte propio (SVG «Registro continuo») + texto, alineado a la izquierda
Servicios: tabla de dos columnas «Si hoy…» / «Te construyo…»
Cómo trabajo: 4 pasos numerados (es una secuencia real)
Quién está detrás: foto a color + bio en prosa + stack en prosa
Contacto: banda verde de papel continuo; WhatsApp y correo
```
Todo va alineado a la izquierda. Las líneas de texto no pasan de 70 caracteres.

## Principios
1. Toda la audacia va en la demo del hero; el resto es tranquilo y disciplinado.
2. Las texturas vienen del mundo del cliente (papel continuo, pauta contable, sello), no de una plantilla.
3. La única animación responde a una acción del usuario: el botón «Pasar a digital». Se respeta `prefers-reduced-motion`.
4. Sin etiquetas en mayúsculas, sin «·» como separador, sin flechas en los botones y sin palabras resaltadas en los titulares.

## Iteraciones descartadas
- v1: plantilla oscura con verde neón (genérica).
- v2: oscura con azul cobalto (seguía siendo genérica).
- v3: editorial crema + Instrument Serif + naranja + etiquetas en mono (es el patrón n.º 1 y n.º 5 de diseño generado por IA).

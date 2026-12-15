---
version: alpha
name: Dr. Ronny Kershenovich · Genética Médica
description: Sitio estático de un médico genetista en CDMX. Tres páginas, bilingüe ES/EN, un solo site.css y site.js.
colors:
  luz: "#ffffff"
  pared: "#eef1f0"
  tinta: "#1c2322"
  tinta-suave: "#4d5856"
  azul: "#0c4878"
  azul-hondo: "#0c1848"
  celeste: "#48b4e4"
typography:
  display: { fontFamily: Alegreya, fontSize: 7.5rem, fontWeight: 500, lineHeight: 0.92 }
  heading: { fontFamily: Alegreya, fontSize: 3.25rem, fontWeight: 500, lineHeight: 1.05 }
  body: { fontFamily: Alegreya Sans, fontSize: 1.1875rem, fontWeight: 400, lineHeight: 1.55 }
rounded:
  boton: 3px
components:
  boton: { backgroundColor: "{colors.azul}", textColor: "{colors.luz}", rounded: "{rounded.boton}" }
  boton-claro: { backgroundColor: "{colors.luz}", textColor: "{colors.azul}", rounded: "{rounded.boton}" }
---

# DESIGN.md

Dial: ENERGY 2 / RHYTHM 3 / MOTION 1

## Overview
Consultorio real, para pacientes y familias que llegan preocupados. La portada es él en el laboratorio (`fotoprof1.avif`); el color lo pone el logo. Voz en primera persona, de tú.

## Por qué cada decisión
- **Foto de portada:** la eligió la familia. Es vertical y mide 600×900, por eso va a un lado y nunca a más de 600 px de ancho. La foto del escritorio (`Foto Ronny 1.jpeg`) no se usa: la bata trae el logo del INMEGEN, donde ya no trabaja.
- **Azules del logo:** tomados del archivo original. `azul` para actuar (botones, enlaces clave) y la banda de horarios; `azul-hondo` para el nombre en la barra y el botón con el mouse encima; `celeste` solo para las figuras rellenas de los árboles (no pasa contraste como texto).
- **Logo:** la hélice sola (`logo-helice.png`) en la barra, junto al nombre escrito, porque ahí las letras del logo no se leerían. El logo completo (`logo.jpg`) va en el pie.
- **Alegreya y Alegreya Sans:** familia de libro creada en Argentina, pensada para leer textos largos; lleva bien los acentos del español.
- **Horarios justo debajo de la portada:** es lo primero que pregunta un paciente.
- **Árboles familiares:** la notación real con la que un genetista dibuja a una familia. Es el motivo del sitio y marca cada etapa de la vida.
- **Especialidades en lista por etapa:** el paciente busca por su momento (embarazo, hijo, adulto), no por nombre médico.
- **Opiniones:** una grande y dos de apoyo, para que se lea al menos una.
- **Prensa como bibliografía:** son referencias, no productos; por eso no van en tarjetas.
- **Video de ADN:** en blanco y negro, en un solo lugar y quieto hasta que alguien lo activa.

## Do's and Don'ts
- Do mantener contraste AA: hoy el mínimo es 6.5:1.
- Do dejar un solo botón lleno por pantalla.
- Don't usar tarjetas, sombras, degradados, vidrio, íconos decorativos, etiquetas en mayúsculas ni animaciones de entrada.
- Don't usar guion largo ni unir datos con "·".
- Don't presentar puestos pasados como actuales: hoy es Director Médico en Géntodos.

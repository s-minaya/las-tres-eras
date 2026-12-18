# Las Tres Eras

[English version](README.en.md)

Una panadería-cafetería con obrador que no existe, con todo lo que tendría una de verdad: su web, su equipo y sus papeles. La creé para el último día de un taller de inteligencia artificial para comercios y emprendedores.

**[s-minaya.github.io/las-tres-eras](https://s-minaya.github.io/las-tres-eras/)**

![La portada de Las Tres Eras](img/readme/portada.webp)

## El problema

En diciembre de 2026 di un taller práctico y gratuito de inteligencia artificial en Punto Vuela Cúllar Vega (Granada), repartido en tres días. Vinieron emprendedores, comercios, asociaciones y clubes, casi todos con muy poca soltura con la tecnología.

El tercer día era para Gemini Notebook (antes NotebookLM): subir tus documentos y trabajar con ellos. Para aprender a usarlo hacen falta documentos, y ahí estaba la dificultad:

- No todos tenían claro qué papeles tiene un negocio ni cuáles le servirían a la herramienta.
- Los suyos podían tener datos privados, que no deben acabar en una IA ni en el proyector.
- Con este nivel, una demostración abstracta no sirve: hay que ver un caso concreto que se parezca a su día a día.

## La solución

Un negocio inventado, pero completo, para enseñar con él en el proyector mientras cada uno lo repetía con sus propios documentos.

**Las Tres Eras** tiene lo que tendría una panadería real:

- **Sus documentos:** la carta con alérgenos, las condiciones de los encargos, las normas de los talleres de Navidad, el manual del empleado, el plan de higiene, el recetario y el inventario del almacén (una hoja de cálculo hecha con Gemini).
- **Documentos reales**, por su dirección: el manual de la cafetera, un seguro de comercio, las fichas de seguridad de tres productos de limpieza y la página de la Zona de Bajas Emisiones de Granada. Así se veía que la herramienta funciona igual con documentos largos que nadie se ha leído, como un seguro.
- **Un equipo** con nombre y cara, para que la historia tuviera a quién pasarle cosas.

## Cómo estaba pensado el día

El hilo era **David**, el camarero de refuerzo de Navidad. Como cualquier empleado nuevo, no se ha leído los papeles de la empresa, y el primer día le llueven los problemas. La idea era que los asistentes salieran al proyector y se pusieran en su lugar: no hace falta haberse leído nada para encontrar la respuesta en un momento.

| Momento | El problema de la panadería | Lo que se aprende |
|---|---|---|
| 0 · El cuaderno | Reunir los papeles del negocio | Crear el cuaderno, subir documentos y decirle cómo contestar |
| 1 · Preguntar | La cafetera pide descalcificarla; una tarta para el sábado, ¿llego?; ¿qué me pedirá el inspector de sanidad?; ¿qué hay que pedir al almacén? | Preguntar a tus documentos y comprobar de dónde sale cada respuesta |
| 2 · Aprender | El nuevo entra el sábado | Un pódcast para el autobús, tarjetas de estudio sobre higiene y alérgenos |
| 3 · Verlo de un vistazo | Se fue la luz y la cámara frigorífica estuvo apagada: ¿lo cubre el seguro? ¿Puede la furgoneta de 2005 entrar a repartir? | Mapas mentales de documentos largos |
| 4 · Explicárselo a otros | Un taller con niños, productos de limpieza que no se pueden mezclar, las familias que preguntan lo mismo | Un cómic, un cartel para la cocina y una infografía |

Después de cada momento, los asistentes lo hacían con lo suyo. Quien no traía documentos tenía otros de reserva: la carta de un gastrobar, una oferta de empleo, un torneo de pádel, recetas, la Constitución…

En todo el taller se insistió en lo mismo: qué no compartir con la IA, no pulsar los pulgares de valoración con información privada y dejar el cuaderno en acceso restringido.

## Las páginas

| Página | Para quién |
|---|---|
| [`/`](https://s-minaya.github.io/las-tres-eras/) | Los clientes: la web de la panadería, con sus documentos públicos |
| [`/taller/`](https://s-minaya.github.io/las-tres-eras/taller/) | Yo, en el proyector: el día en orden, con los documentos y los encargos de cada momento listos para copiar |
| [`/alumnos/`](https://s-minaya.github.io/las-tres-eras/alumnos/) | Los asistentes: crear su cuaderno en cuatro pasos y los documentos de reserva |
| [`/empleados/`](https://s-minaya.github.io/las-tres-eras/empleados/) | Todos: las caras del «Quién es quién» del manual del empleado |

Las tres últimas no tienen enlace desde la web de la panadería.

## Decisiones

- **Pensado para quien no tiene soltura.** Cada paso de `/alumnos/` lleva su captura con el botón marcado, y todo lo que hay que escribir se copia con un botón. En el taller no se decía *prompt*, sino *encargo*.
- **Los asistentes, en su propia página.** En `/alumnos/` está solo lo que necesitan; mis encargos se quedan en `/taller/`, para que el ejercicio no llegue resuelto.
- **Que nadie crea que existe.** Las páginas piden a los buscadores que no las muestren, y no hay Instagram ni WhatsApp: un nombre de cuenta inventado podría ser de alguien.
- **Lo ajeno, por su dirección.** Los documentos reales no se copian en la web, porque son de otros; se abren desde su sitio. La excepción es la Constitución, que no tiene derechos de autor.
- **PDF que la IA puede leer.** Comprobado que de cada PDF se saca el texto, con tildes y euros, que es lo que lee Gemini Notebook.
- **Un horario vivo.** La portada dice si ahora está abierto y cuándo abre, también en Navidad, y cada taller se apaga cuando pasa su fecha. Se puede probar con otra fecha: `?fecha=2026-12-24T15:30`.
- **Probada en un portátil con la escala de Windows al 125 %** y en pantalla grande.

## Cómo está hecha

- HTML, CSS y JavaScript, sin frameworks ni dependencias.
- La web sigue el día de la panadería: el fondo va de la noche al día y vuelve a la noche, la cabecera cambia con él y el plato de la portada gira al bajar. Con el movimiento reducido activado, se queda quieto.
- Las imágenes, en WebP con varios tamaños; las letras (Gloock y Karla), alojadas en la propia web.
- Las fotos, el logo y los retratos del equipo, hechos con ChatGPT; la paleta, sacada de las fotos.
- Los PDF se generan desde los textos en Markdown con un script de Node que no está en este repositorio.
- Publicada con GitHub Pages.

## Verla en tu ordenador

Con un servidor local, desde la carpeta del repositorio:

```
python -m http.server 8765
```

Y en el navegador, `http://localhost:8765/`.

## Créditos

Los documentos reales son de sus autores y se enlazan desde su sitio. Las letras Gloock y Karla tienen licencia SIL Open Font License.

---

Hecho por **Sofía Minaya**, con mucho ☕ · [LinkedIn](https://www.linkedin.com/in/sofia-minaya/)

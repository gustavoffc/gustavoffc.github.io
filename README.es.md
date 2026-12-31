# gustavoffc.github.io

[English version](README.md)

Portfolio de Gustavo Fernández Calvi: **https://gustavoffc.github.io/?lang=es**

[![Una estación de tren en una noche de lluvia, con el nombre y una pantalla en el edificio que muestra los proyectos](img/portada.jpg)](https://gustavoffc.github.io/?lang=es)

Es una estación de tren de noche, y al desplazarse por la página se mueve una cámara. La pantalla del edificio abre los proyectos, la máquina expendedora tiene las tecnologías, la experiencia llega en tren, y Saku y Mochi esperan en el andén.

- HTML, CSS y JavaScript, sin bibliotecas y sin rastreo.
- En inglés y en español.
- Rueda, teclado, barra de desplazamiento y pantalla táctil. Un viaje se puede dar vuelta por la mitad: la cámara frena y regresa sin saltos. El camino entre dos paradas sale de *Smooth and efficient zooming and panning* (Van Wijk y Nuij, 2003).
- Si el sistema pide menos movimiento, la cámara pasa de un lugar al otro con un corte, sin viajar.
- Los teléfonos y las ventanas angostas tienen una página propia, con el mismo contenido.

## Cómo abrirlo

Tiene que servirse desde la raíz de un sitio:

```
python -m http.server 8000
```

Después, abrir http://localhost:8000.

| | |
|---|---|
| `js/datos.js`, `js/textos.js` | Los proyectos y los textos, en los dos idiomas |
| `index.html`, `js/estacion/`, `css/camara.css` | La estación: cámara, máquina expendedora y pantalla de proyectos |
| `mobile/`, `js/mobile/` | La página para teléfonos |
| `js/fuwa-vivos.js` | Cómo parpadean, miran y reaccionan Saku y Mochi |

## Licencia

[MIT](LICENSE) para el código. Las imágenes, los textos y el CV quedan fuera de esa licencia: © 2026 Gustavo Fernández Calvi, todos los derechos reservados.

Saku y Mochi Fuwa son personajes originales. [Tampoco están incluidos en la licencia MIT](img/fuwa/LICENSE.txt): no se permite usarlos en otros proyectos.

Las letras son Chakra Petch y DotGothic16, con la [SIL Open Font License](css/OFL.txt).

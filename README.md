# gustavoffc.github.io

[Versión en español](README.es.md)

My portfolio: **https://gustavoffc.github.io**

[![A train station on a rainy night, with my name and a screen on the building that shows my projects](img/portada.jpg)](https://gustavoffc.github.io/)

It is a train station at night, and scrolling moves a camera through it. The screen on the building opens my projects, the vending machine holds the technologies I use, my experience arrives by train, and Saku and Mochi wait on the platform.

- HTML, CSS and JavaScript, with no libraries and no tracking.
- English and Spanish.
- Mouse wheel, keyboard, scroll bar and touch. A trip can be turned around halfway, and the camera slows down and comes back without a jump. The path between two stops comes from *Smooth and efficient zooming and panning* (Van Wijk and Nuij, 2003).
- If the system asks for reduced motion, the camera cuts from one place to the next instead of travelling.
- Phones and narrow windows get a page of their own, with the same content.

## Running it

It needs to be served from the root of a site:

```
python -m http.server 8000
```

Then open http://localhost:8000.

| | |
|---|---|
| `js/datos.js`, `js/textos.js` | Projects and texts, in both languages |
| `index.html`, `js/estacion/`, `css/camara.css` | The station: camera, vending machine and project screen |
| `mobile/`, `js/mobile/` | The page for phones |
| `js/fuwa-vivos.js` | How Saku and Mochi blink, look around and react |

## License

[MIT](LICENSE) for the code. The images, the texts and the CV are not covered by it: © 2026 Gustavo Fernández Calvi, all rights reserved.

Saku and Mochi Fuwa are original characters. They are [not covered by the MIT license](img/fuwa/LICENSE.txt) either, so please don't reuse them.

The typefaces are Chakra Petch and DotGothic16, under the [SIL Open Font License](css/OFL.txt).

/* Los textos de la pagina en ingles estan en index.html (atributo data-t); aca va su traduccion.
   Tambien suma a los proyectos de datos.js la API de gastos, el papel que tuvo en cada uno y las escenas de los mellizos. */
DATOS.proyectos.splice(3, 0, { id: "gastos", codigo: "P5", nombre: "SquatGym Expenses", nombreEs: "Gastos de SquatGym", jp: "経費", lenguaje: "Python", stack: "Python, FastAPI, PostgreSQL, Docker",
  aviso: { en: "Receipts in, clear numbers out.", es: "Entran comprobantes, salen cuentas claras." },
  facil: { en: "An API that reads the text of a supplier's receipt, works out who charged, how much and for what, and saves it. It can also produce a PDF report with every expense.",
           es: "Una API que lee el texto de un comprobante, identifica quién cobró, cuánto y por qué, y lo guarda. También genera un informe en PDF con todos los gastos." },
  tecnico: { en: "FastAPI with injected authentication and database sessions, SQLModel over PostgreSQL 15, tokens validated with Supabase Auth and PDF reports with ReportLab. The receipt parser works with rules and lives in a single module, so an LLM can replace it without touching the routes.",
             es: "FastAPI con autenticación y sesiones de base de datos inyectadas, SQLModel sobre PostgreSQL 15, tokens validados con Supabase Auth e informes en PDF con ReportLab. El lector de comprobantes trabaja con reglas y vive en un solo módulo, así un LLM puede reemplazarlo sin tocar las rutas." },
  links: [["codigo", "https://github.com/gustavoffc/squatgym-expense-engine"]] });

window.PAPEL = {
  mobility: { en: "University team project. My part: driver eligibility, with 31 tests.", es: "Proyecto en equipo de la facultad. Mi parte: la habilitación de conductores, con 31 pruebas." },
  turnos: { en: "Personal project. Tested with 20 people asking for the same slot at once.", es: "Proyecto personal. Probado con 20 personas pidiendo el mismo horario a la vez." },
  squatgym: { en: "University team project, across two courses.", es: "Proyecto en equipo de la facultad, durante dos materias." },
  gastos: { en: "Personal project. The expense side of SquatGym.", es: "Proyecto personal. La parte de gastos de SquatGym." },
  inspyct: { en: "Personal project. A full check takes less than a minute.", es: "Proyecto personal. La revisión completa tarda menos de un minuto." },
  memorycard: { en: "Personal project. About 140 KB, with no extra libraries.", es: "Proyecto personal. Unos 140 KB, sin bibliotecas adicionales." },
  "disk-balance": { en: "Personal project. Reads close to a million files in about 30 seconds.", es: "Proyecto personal. Lee cerca de un millón de archivos en unos 30 segundos." },
  mascota: { en: "Personal project. Five characters drawn with code, 13 scenes.", es: "Proyecto personal. Cinco personajes dibujados con código, 13 escenas." },
  avisame: { en: "Personal project. Watches six stores and Steam, with no server.", es: "Proyecto personal. Vigila seis tiendas y Steam, sin servidor." },
  apuntero: { en: "Personal project. Measured on my own 2,071 files.", es: "Proyecto personal. Medido con mis 2.071 archivos." },
  "aed-ide": { en: "Personal project, made for my classmates.", es: "Proyecto personal, hecho para mis compañeros." },
};

/* Donde aparecen los mellizos en cada proyecto y con que cara: [quien, lugar, porcentaje, caras...].
   Lugares: techo (sentado arriba de la ficha), borde (asomado abajo de la foto), detras (solo orejas y ojos), espia (sale por el costado) y flota (entero, sobre la foto).
   Un proyecto nuevo que no este aca usa una de RONDA, segun su lugar en la lista. */
window.ESCENAS = {
  mobility: [["saku", "techo", 58, "normal"], ["mochi", "techo", 80, "ok", "normal"]],
  turnos: [["saku", "borde", 62, "espera"], ["mochi", "borde", 82, "feliz", "normal"]],
  squatgym: [["saku", "flota", 80, "codigo", "guino"]],
  gastos: [["mochi", "techo", 76, "ok", "feliz"]],
  inspyct: [["saku", "espia", 34, "normal"]],
  memorycard: [["mochi", "borde", 80, "gg", "guino"], ["saku", "techo", 60, "feliz", "normal"]],
  "disk-balance": [["mochi", "espia", 62, "normal"]],
  mascota: [["saku", "detras", 58, "normal"], ["mochi", "detras", 80, "normal"]],
  avisame: [["saku", "borde", 80, "alerta", "sorpresa"]],
  apuntero: [["mochi", "flota", 80, "duda", "feliz"]],
  "aed-ide": [["saku", "techo", 72, "codigo", "normal"]],
};
window.RONDA = [[["mochi", "techo", 70, "feliz", "normal"]], [["saku", "borde", 78, "guino", "normal"]], [["mochi", "espia", 34, "normal"]], [["saku", "detras", 62, "normal"], ["mochi", "detras", 82, "normal"]]];

window.UI = {
  en: { demo: "Try it", bajar: "Download", codigo: "See the code", servicio: "See the whole platform", ver: ": see the project", detalle: "Level of detail", facil: "In plain words", tecnico: "Technical", pausa: "Pause", seguir: "Play", saku: "Pet Saku", mochi: "Pet Mochi", cv: "/cv/gustavo-fernandez-calvi-cv-en.pdf", usada: "Used in", sinUso: "No public project with it yet." },
  es: { demo: "Probar", bajar: "Descargar", codigo: "Ver el código", servicio: "Ver la plataforma completa", ver: ": ver el proyecto", detalle: "Nivel de detalle", facil: "En palabras simples", tecnico: "Técnico", pausa: "Pausar", seguir: "Seguir", saku: "Acariciar a Saku", mochi: "Acariciar a Mochi", cv: "/cv/gustavo-fernandez-calvi-cv-es.pdf", usada: "Usado en", sinUso: "Todavía sin un proyecto público." },
};

window.ES = {
  titulo: "Gustavo Fernández Calvi, desarrollador backend y de software", saltar: "Ir a los proyectos", arriba: "Volver arriba", idioma: "Idioma", pantalla: "Pantalla de proyectos",
  "n.proyectos": "Proyectos", "n.lineas": "Tecnologías", "n.camino": "Experiencia", "n.contacto": "Contacto",
  rol: "Desarrollador backend y de software", bajada: "Backends confiables. Mascotas, no tanto.",
  datos: "Estudiante de Ingeniería en Sistemas de Información en la UTN, Argentina. Java primero; después Python, C#, SQL y JavaScript.",
  "b.proyectos": "Ver proyectos", ant: "Anterior", sig: "Siguiente", pista: "Se dejan acariciar", chica: "Ver la página para pantallas pequeñas",
  "p.mas": "Más en GitHub", "k.cartel": "Tecnologías bien frías", "k.afiche": "Elija una", "k.intro": "Cada lata muestra para qué la uso y en qué proyectos.",
  "e1.t": "Julio a octubre de 2026", "e1.h": "Pasante de ingeniería backend con IA, FlyRank AI", "e1.l": "Remoto, Chicago", "e1.p": "Automatización y procesamiento de datos para flujos de trabajo con LLM. Evalué el consumo de tokens, las ventanas de contexto y el costo de las APIs en cada integración, y ayudé a diseñar y documentar flujos de agentes modulares.",
  "e2.t": "Desde enero de 2024", "e2.h": "Administrador de sistemas y datos, consultorio médico", "e2.l": "Proyecto para un cliente, Argentina", "e2.p": "Me ocupo de los despliegues, las copias de seguridad y el estado de la base de datos del sistema de turnos, y resuelvo los problemas técnicos para que el día de los pacientes no se detenga.", "e2.a": "Turnos médicos es la versión que reescribí desde cero",
  "e3.t": "2026", "e3.h": "Servicio de conductores y vehículos, Movilidad urbana", "e3.l": "Equipo de la facultad", "e3.p": "Un servicio en Java 21 y Spring Boot dentro de una plataforma hecha por todo un curso: 518 pruebas, 84 rutas y 12 migraciones de base de datos. Hice la parte que decide si un conductor puede trabajar hoy y explica cada motivo cuando no.", "e3.a": "Ver Movilidad urbana",
  "e4.t": "2025 a 2026", "e4.h": "Análisis y diseño de sistemas, SquatGym", "e4.l": "Equipo de la facultad", "e4.p": "El ciclo completo de un sistema de gestión: entrevistas, especificación IEEE 830, UML, patrones de diseño y un prototipo navegable con acceso por rol.", "e4.a": "Ver SquatGym",
  "ed.h": "Educación", "ed1.h": "Ingeniería en Sistemas de Información", "ed1.p": "UTN, Facultad Regional Resistencia. 2023, en curso", "ed2.h": "Analista Desarrollador Universitario de Sistemas de Información", "ed2.p": "Título intermedio de la misma carrera. Previsto para 2027",
  "ce.h": "Certificados", "ce1.p": "AWS Academy, julio de 2026", "ce1.a": "Ver la insignia", "ce2.p": "FlyRank AI, octubre de 2026", "ce2.a": "Verificar FR-D11-02AD7-9972E", "ce3.p": "FlyRank AI, octubre de 2026", "ce3.a": "Verificar FR-D11-5BAC1-476EE", "ce4.p": "Inglés, intermedio avanzado",
  "id.h": "Idiomas", "id.p": "Español nativo. Inglés B2.",
  "m.h": "Saku y Mochi", "m.p": "Mis queridas mascotas de proyecto, aunque prefieren “compañeros de trabajo”. Saku abre las llaves, Mochi se asegura de que queden cerradas y los dos se toman la siesta muy en serio. ¡Van a aparecer seguido!", "m.g": "¡Les encantan los mimos!", "m.s": "Luna nueva", "m.m": "Luna llena",
  "c.h": "Contacto", pie: "Diseño y código: Gustavo Fernández Calvi", derechos: "Saku y Mochi Fuwa son personajes originales. © 2026, todos los derechos reservados.",
};

import { useEffect, useState } from "react";
import { campos, conId, guardarLocal, leerLocal, texto } from "./almacen.js";
import { enviar } from "./conexion.js";
import {
  borrarPublicacionEnServidor,
  cambiarEstadoPublicacion,
  guardarPublicacionEnServidor,
} from "./services/api.js";
import { publicacionesPendientes } from "./panelData.js";
import imagenCicloBasico from "./assets/images/ciclo-basico-taller.jpg";
import imagenInformatica from "./assets/images/informatica-robotica.jpg";
import imagenProgramacion from "./assets/images/programacion-proyectos.jpg";
import portadaInstitucional from "./assets/images/portada-institucional.webp";
import mirtpZuriEquipo from "./assets/images/mirtp-zuri-equipo.webp";
import mirtpCollage from "./assets/images/mirtp-collage.webp";
import mirtpZuriRobot from "./assets/images/mirtp-zuri-robot.webp";
import mirtpAirsenseEquipo from "./assets/images/mirtp-airsense-equipo.webp";
import mirtpAirsenseDispositivo from "./assets/images/mirtp-airsense-dispositivo.webp";
import bridgestoneSalida from "./assets/images/bridgestone-salida.webp";
import infoPlano from "./assets/images/informatica-plano.webp";
import infoCerradura from "./assets/images/informatica-cerradura.webp";
import infoGuante from "./assets/images/informatica-guante.webp";
import infoAirsense from "./assets/images/informatica-airsense.webp";
import infoGarena from "./assets/images/informatica-garena.webp";
import infoVpn from "./assets/images/informatica-vpn.webp";

/* Imágenes ya cargadas en el sitio, para elegir sin subir nada. */
export const biblioteca = [
  ["Taller de ciclo básico", imagenCicloBasico],
  ["Laboratorio de informática", imagenInformatica],
  ["Proyectos de programación", imagenProgramacion],
];

export const nuevoBloque = (tipo) => ({
  id: `b-${Math.random().toString(36).slice(2, 9)}`,
  tipo,
  texto:
    tipo === "titulo"
      ? "Título de la sección"
      : tipo === "destacado"
        ? "Dato importante que conviene resaltar."
        : tipo === "link"
          ? "Ir al formulario"
          : "Escribí acá el texto.",
  url: tipo === "imagen" ? imagenCicloBasico : tipo === "link" ? "" : undefined,
  epigrafe: tipo === "imagen" ? "" : undefined,
});

/* Estados: "pendiente" (espera el visto de Dirección), "publicada" (se ve en
   el sitio) y "devuelta" (Dirección pidió cambios). */

/* Notas que ya estaban publicadas en Novedades. */
const publicadas = [
  [
    "n1",
    "Institucional",
    "2026-09-08",
    "Inscripción 2027: apertura de vacantes para 1° año",
    "Del 15 al 30 de septiembre se reciben las solicitudes de ingreso al ciclo básico. Cupos por orden de presentación de la documentación completa.",
    portadaInstitucional,
  ],
  [
    "n2",
    "Académico",
    "2026-09-05",
    "Cronograma de mesas de intensificación de diciembre",
    "Ya está publicado el cronograma con materia, día, hora y aula para el ciclo básico y el superior.",
    imagenInformatica,
  ],
  [
    "n3",
    "Proyectos",
    "2026-08-29",
    "Muestra anual de prácticas profesionalizantes",
    "Los 7° años de Informática y Programación presentan sus proyectos finales el 14 de noviembre en el SUM.",
    imagenProgramacion,
  ],
  [
    "n4",
    "Proyectos",
    "2026-08-18",
    "El taller de robótica sumó equipamiento nuevo",
    "Gracias a una donación de material, el laboratorio incorporó kits de sensores y placas para los proyectos de 5° y 6°.",
    imagenInformatica,
  ],
  [
    "n5",
    "Comunidad",
    "2026-08-04",
    "Jornada de puertas abiertas para familias",
    "Recorrido por talleres y laboratorios, charla sobre las dos orientaciones técnicas y espacio de consultas.",
    imagenCicloBasico,
  ],
  [
    "n6",
    "Académico",
    "2026-07-21",
    "Nuevo régimen de evaluación por saberes",
    "Explicamos cómo se leen las valoraciones TEA, TEP y TED en el boletín y qué implica cada una.",
    imagenProgramacion,
  ],
].map(([id, categoria, fecha, titulo, resumen, imagen]) => ({
  id,
  titulo,
  seccion: "Novedades",
  ruta: "/novedades",
  categoria,
  autor: "Secretaría",
  fecha,
  estado: "publicada",
  bloques: [
    { id: `${id}-i`, tipo: "imagen", url: imagen, epigrafe: "" },
    { id: `${id}-r`, tipo: "parrafo", texto: resumen },
  ],
}));

/* Notas adaptadas de la prensa local (El Diario Sur). Texto reescrito para el
   sitio; las fotos se muestran desde la nota original, con su crédito, y cada
   nota lleva el enlace a la fuente. */
const CDN =
  "https://cdn.jorgeochipinti.online/tenants/019dfe37-2133-7e6c-9876-cb3f018a1a75/sites/019dfe37-2270-71c3-958b-771bb2f45e1c/media/";
const FOTO = "Foto: El Diario Sur";
/* Un bloque con id terminado en "-soloNota" se ve dentro de la nota abierta y no en la tarjeta. */

const deLaPrensa = [
  {
    id: "n13",
    titulo: "Del aula al trabajo real: los proyectos de Informática de 2026 en la E.E.S.T. N.° 1",
    categoria: "Proyectos",
    fecha: "2026-11-27",
    bloques: [
      { tipo: "imagen", url: bridgestoneSalida, tarjeta: bridgestoneSalida, epigrafe: "Estudiantes de Informática de la Técnica N.º 1 durante una salida educativa." },
      { tipo: "parrafo", texto: "Durante el ciclo lectivo 2026, en los talleres, laboratorios y aulas de la E.E.S.T. N.° 1 \"Cecilia Berdichevsky\" (Monte Grande, Esteban Echeverría), los estudiantes del Ciclo Superior de la especialidad Informática desarrollaron proyectos integradores que partieron de observar problemas cotidianos y transformarlos en soluciones reales de tecnología, seguridad, conectividad y cuidado de la salud. Acompañados por los docentes Pablo Gareis y Marcos Correia, los equipos no solo diseñaron sistemas, páginas web, redes sociales en funcionamiento y carpetas técnicas a lo largo del año, sino que también construyeron sus propios dispositivos y prototipos —como sistemas de alarma, cerraduras inteligentes, un guante traductor de lengua de señas, un medidor ambiental y un dispensador automático de medicamentos con red privada— para presentarlos funcionando en vivo ante toda la comunidad educativa y las familias en la Expo Técnica 2026, demostrando las capacidades adquiridas en su formación." },
      { tipo: "titulo", texto: "Bridge Arcson: sistema de seguridad, gestión y maqueta de la empresa" },
      { tipo: "parrafo", texto: "El equipo de Bridge Arcson (integrado por estudiantes de 7.° 1.ª: Andre Gutierrez, Gustavo Estevez, Sofia Balcazar, Martin Clemente, Camila Honorio, Roman Altamirano, Nicolas Gutierrez y Cesar Lopez) desarrolló una empresa de seguridad tecnológica para comercios que instala cámaras, sensores de movimiento y cerraduras inteligentes, con alertas al celular, aplicación de control y registro de eventos. Además del sistema de gestión para organizar pedidos, técnicos, stock y reclamos, los alumnos construyeron el prototipo operativo y una maqueta a escala de toda la sede con sus oficinas, pasillos, matafuegos, señales de seguridad y distribución de red." },
      { tipo: "imagen", url: infoPlano, epigrafe: "Plano de la empresa de Bridge Arcson, pasado a escala 1:45 para la maqueta." },
      { tipo: "parrafo", texto: "Para llevarlo adelante, diseñaron el plano de la empresa y lo pasaron a escala 1:45 sobre bases de telgopor y cartón, sumando paredes, puertas, muebles, matafuegos según el sector y señales de prevención y evacuación. En paralelo, armaron el sistema de gestión, las reglas de seguridad y los cálculos para optimizar los traslados y tiempos de los técnicos. Durante la exposición, Andrés Gutiérrez presentó en vivo el funcionamiento del kit Arson Bridge IoT: \"Mostramos un sistema de seguridad con sensor de movimiento, una cámara y un cerrojo de muestra que se puede abrir con tarjeta o desde la aplicación, donde podés ver en tiempo real si está abierto o cerrado y mirar la grabación en vivo de la cámara desde cualquier lugar\"." },
      { tipo: "titulo", texto: "Cerradura Inteligente DigitalRed" },
      { tipo: "parrafo", texto: "El proyecto Cerradura Inteligente DigitalRed (desarrollado por Florencia Pereyra y Franco Ramirez en 7.° 1.ª) consistió en crear un sistema de control de acceso que permite abrir una puerta acercando una tarjeta o desde una página web en funcionamiento. La propuesta ofreció una alternativa más práctica y ordenada que las llaves tradicionales, permitiendo saber quién entró, verificar horarios y habilitar o quitar permisos con facilidad." },
      { tipo: "imagen", url: infoCerradura, epigrafe: "La Cerradura Inteligente DigitalRed en funcionamiento." },
      { tipo: "parrafo", texto: "En su desarrollo, los alumnos conectaron un lector de tarjetas y una placa electrónica con conexión inalámbrica para activar una cerradura eléctrica de forma segura, separando la parte que controla la orden de la energía que mueve la cerradura. También desarrollaron la página web y la base de datos para guardar las tarjetas habilitadas y registrar cada ingreso. Al presentar el prototipo en la muestra, el equipo destacó la versatilidad del sistema: \"Presentamos este proyecto mediante una página web en la cual podés controlar accesos, verificar el horario en que se abrió la puerta, asignar permisos por usuario y abrir la cerradura tanto con tarjetas únicas como directamente desde la web\"." },
      { tipo: "titulo", texto: "Nexored y el guante traductor NovaGlove" },
      { tipo: "parrafo", texto: "La Carpeta de Campo Nexored (desarrollada por Lautaro Espinosa, Iván Machuca, Thiago Gómez, Thiara Recalde y Valeria Salas) presentó una empresa dedicada a redes, conectividad, cámaras y montaje eléctrico seguro para escuelas, comercios y PyMEs, acompañada por su plataforma web y redes sociales activas. El proyecto incluyó el diseño de un aula de informática de 24 puestos con circuitos eléctricos separados, normas de orden y seguridad, sistema de gestión y cálculos para organizar los trabajos técnicos." },
      { tipo: "parrafo", texto: "Dentro de su línea de innovación, el equipo desarrolló NovaGlove, un guante traductor de la Lengua de Señas Argentina (LSA) pensado para facilitar la comunicación diaria entre personas sordas y oyentes. Trabajado en el laboratorio entre mayo y junio de 2026, el prototipo utiliza sensores que miden cómo se doblan los dedos y cómo se inclina la mano, dentro de una carcasa impresa en 3D, para traducir señas en tiempo real. Durante la Expo Técnica, Lautaro Espinosa, Thiara Recalde, Valeria Salas, Iván Machuca y Thiago Gómez contaron la doble apuesta del proyecto: \"Además de hacer instalaciones de redes y racks para escuelas y empresas, decidimos sacar NovaGlove, un guante con sensores de flexión que transmite el mensaje de manera inmediata para que una persona pueda comunicarse con otra que no sabe lengua de señas; y hoy también estuvimos a cargo de las cámaras del streaming en vivo del colegio para mostrar todos los proyectos de los alumnos\"." },
      { tipo: "imagen", url: infoGuante, epigrafe: "Cómo funciona NovaGlove: de la mano a la voz." },
      { tipo: "titulo", texto: "AirSense: monitoreo ambiental en espacios cerrados" },
      { tipo: "parrafo", texto: "El proyecto AirSense (presentado en la Feria ACTE 2026 y en la Expo Técnica por Benjamín Novel, Martin Clemente, Gustavo Estévez y Nicolas Gutiérrez) nació para responder una pregunta concreta: si el aire, la temperatura, la humedad y el ruido de lugares cerrados como un aula son saludables sin que quienes están ahí lo perciban. El equipo desarrolló un dispositivo portátil con pantalla y batería recargable para medir estas condiciones en tiempo real y avisar si hace falta ventilar o bajar el ruido." },
      { tipo: "imagen", url: infoAirsense, epigrafe: "El dispositivo AirSense." },
      { tipo: "parrafo", texto: "Durante el año, los estudiantes pasaron de un primer armado de prueba conectado por cable a una versión portátil con pantalla de mayor lectura, batería recargable, sensor de calidad del aire y carcasa propia, sumando además una página web con panel en vivo e historial. En la exposición, Gustavo Estévez, Martín Clemente y Benjamín Novel explicaron el impacto del desarrollo: \"Nuestro dispositivo mide temperatura, humedad, ruido y pureza del aire, y envía esa información por Wi-Fi a una página web donde se ve en tiempo real, con historial y recomendaciones para concientizar sobre cómo estas condiciones afectan el bienestar y la concentración en las aulas\"." },
      { tipo: "titulo", texto: "Garena Studio: instalación y seguridad de servidores web" },
      { tipo: "parrafo", texto: "El proyecto Garena Studio (desarrollado por estudiantes de 7.° año de Informática: Sara Jara, Shirly Lovera, Soledad Fernández y Joaquín Arias) se enfocó en ofrecer soluciones de instalación, configuración y seguridad de servidores web para casas o empresas. La propuesta buscó acercar a cada cliente una atención personalizada para recomendar qué tipo de servidor conviene según su necesidad, contar con un sitio web propio y proteger los datos y el funcionamiento del servicio." },
      { tipo: "imagen", url: infoGarena, epigrafe: "El stand de Garena Studio en la Expo Técnica." },
      { tipo: "parrafo", texto: "En su desarrollo, el equipo dividió el trabajo para cubrir la imagen, la parte técnica y la protección: Sara Jara armó el logo y la identidad visual, Shirly Lovera trabajó en el área de instalación y asesoramiento según cada caso, Soledad Fernández participó en el armado de la página web y Joaquín Arias se ocupó de la seguridad del sitio y de las reglas de protección del servidor, sumando además folletos, su página en redes (@garenastudio) y una dinámica con ruleta y llaveros en la muestra. Como contaron durante la presentación: \"Nos encargamos de instalar y configurar servidores web; si querés tener tu propio servidor en tu casa o empresa, vamos con todo el equipamiento y lo instalamos\", mientras que en seguridad explicaron que el trabajo consiste en proteger el sitio y los servidores con cifrado y reglas claras para cuidar la información." },
      { tipo: "titulo", texto: "Big Mountain VPN y Phill Dispenser" },
      { tipo: "parrafo", texto: "Otro de los equipos de la especialidad presentó una doble propuesta tecnológica compuesta por Phill Dispenser, un sistema automático que dispensa pastillas de manera programada, y Big Mountain VPN, un desarrollo enfocado en la seguridad y privacidad al navegar por internet. El objetivo fue atender tanto el cuidado cotidiano de la salud mediante recordatorios precisos como la protección de los datos personales en la red." },
      { tipo: "imagen", url: infoVpn, epigrafe: "Presentación de Big Mountain VPN." },
      { tipo: "parrafo", texto: "Para el dispensador, los alumnos armaron un prototipo con un motor paso a paso, bandejas extraíbles numeradas, aviso sonoro, pantalla de configuración y botones para elegir cada medicamento, asignarle una ranura y liberarlo de forma programada o manual. Durante la muestra, los integrantes del equipo detallaron ambas soluciones y su carpeta digital accesible mediante código QR: \"Por un lado desarrollamos un sistema que dispensa pastillas de manera programada para facilitar la toma diaria, y por otro creamos Big Mountain VPN, que protege la ubicación y la información del usuario para que navegar por internet sea mucho más seguro\"." },
      { tipo: "titulo", texto: "Cómo se construyó este recorrido: materias articuladas, salidas educativas y Expo Técnica" },
      { tipo: "parrafo", texto: "Detrás de cada uno de estos desarrollos hubo un trabajo articulado entre tres espacios curriculares clave de la formación técnica: Modelos y Sistemas, Instalación, Mantenimiento y Reparación de Redes e Instalación, Mantenimiento y Reparación de Sistemas Computacionales, bajo la guía de los profesores Pablo Gareis y Marcos Correia. Unir estas materias permitió que los estudiantes dejaran de ver cada contenido por separado y entendieran cómo se planifica, se conecta, se arma y se sostiene un proyecto completo desde la idea inicial hasta su puesta en marcha." },
      { tipo: "parrafo", texto: "A lo largo del último año, ese aprendizaje dentro de la escuela se potenció con las salidas educativas a empresas e instituciones de primer nivel como Nestlé, La Serenísima, Bridgestone, YPF y F+H. Recorrer estas plantas e instalaciones les dio a los alumnos un acercamiento real al mundo del trabajo: pudieron observar cómo se organizan los procesos productivos, cómo funcionan las redes y sistemas a gran escala y qué importancia tienen la seguridad, el orden y la planificación. Esa experiencia directa no solo amplió su mirada profesional, sino que también les aportó una visión más clara y madura para encarar, corregir y enriquecer sus propios proyectos escolares." },
      { tipo: "parrafo", texto: "Todo ese camino culminó con el armado físico de los dispositivos, la puesta en marcha de sus páginas web y redes sociales y su presentación en la Expo Técnica 2026. Ver en funcionamiento el sistema de seguridad, la cerradura inteligente, el guante traductor, el monitor ambiental y el dispensador de medicamentos permitió que compañeros, docentes y familias pudieran comprobar en vivo el resultado de meses de prueba y error, dejando en evidencia las capacidades técnicas, la creatividad y el compromiso de cada estudiante al cierre de su etapa secundaria." },
    ],
  },
  {
    id: "n14",
    titulo: "Expotécnica 2026: los inventos y desarrollos de los alumnos",
    categoria: "Proyectos",
    fecha: "2026-11-20",
    bloques: [
      { tipo: "imagen", url: `${CDN}01a1fa90-dad3-719b-b495-8accc4fe50c5/hero.avif?v=mwpetchx`, epigrafe: `La Expotécnica tuvo lugar el viernes 20 de noviembre. ${FOTO}` },
      { tipo: "parrafo", texto: "La Escuela de Educación Secundaria Técnica N.º 1 de Esteban Echeverría, en Monte Grande, realizó su Expotécnica 2026 con proyectos de robótica, programación, informática y automatización creados por los estudiantes." },
      { tipo: "titulo", texto: "Una pinza robótica para juntar residuos" },
      { tipo: "parrafo", texto: "Alex presentó una pinza robótica que se controla por Bluetooth y sirve para recoger basura sin tocarla con las manos, evitando cortes con objetos como vidrios rotos. Usa servomotores para girar y para abrir y cerrar la pinza, y su autor piensa seguir mejorándola." },
      { tipo: "titulo", texto: "Una casa inteligente y sustentable" },
      { tipo: "parrafo", texto: "Victoria y sus compañeros construyeron una casa que se alimenta con paneles solares: la energía carga baterías que alimentan el circuito, y una placa Arduino actúa como controlador central, recibiendo señales y encendiendo o apagando motores. Un docente propuso el trabajo; lo empezaron varios meses antes de la muestra y el armado, con la programación y la instalación de los componentes, les llevó unos dos meses." },
      { tipo: "imagen", url: `${CDN}01a1fa99-bbdf-7655-91c0-5940d52f19d5/hero.webp?v=mwpf5jxm`, epigrafe: "Maqueta con interior, cocina y escalera." },
      { tipo: "titulo", texto: "Fútbol robótico y competencias" },
      { tipo: "parrafo", texto: "El docente e ingeniero Oscar González explicó que los estudiantes de tercer año participan del programa de fútbol robótico de la Red de Robótica de la Provincia de Buenos Aires, que propone un desafío distinto para cada año. Este año la escuela compitió en la Copa Robótica, la Roboliga y la Liga Nacional de Fútbol Robótico." },
      { tipo: "imagen", url: `${CDN}01a1fa95-10ee-7640-9ed8-f8330324a8ea/hero.webp`, epigrafe: "Un alumno sigue a su robot en un torneo de robótica." },
      { tipo: "destacado", texto: "Según los estudiantes, el equipo llegó a semifinales o finales en cada una de las competencias." },
      { tipo: "parrafo", texto: "González remarcó que construir un robot es un trabajo de toda la escuela, desde la dirección hasta los docentes de cada materia, y que el robot es el resultado final de ese esfuerzo." },
      { id: "n14-soloNota", tipo: "link", texto: "Leer la nota original en El Diario Sur", url: "https://www.eldiariosur.com/articulos/expotecnica-2026-en-monte-grande-asi-son-los-inventos-y-desarrollos-tecnologicos-de-los-alumnos" },
    ],
  },
  {
    id: "n12",
    titulo: "Mi ETP Región 5",
    categoria: "Proyectos",
    fecha: "2026-11-15",
    bloques: [
      { tipo: "imagen", url: mirtpZuriEquipo, tarjeta: mirtpCollage, epigrafe: "El equipo de ZURI junto a su stand en Mi ETP Región 5." },
      { tipo: "parrafo", texto: "Estudiantes de la Técnica N.º 1 presentaron ZURI, un robot acompañante para niños con autismo, y AIRSENSE, un dispositivo que monitorea la calidad ambiental en las aulas." },
      { tipo: "parrafo", texto: "Los dos proyectos combinan programación, informática, robótica e innovación para dar respuesta a problemáticas sociales y ambientales." },
      { tipo: "titulo", texto: "ZURI: un robot acompañante para niños con autismo" },
      { tipo: "parrafo", texto: "ZURI, “Más que un juguete, un acompañante”, fue desarrollado por las estudiantes Valentina López, Michelle Zamora y Aylen Montiel, de 6.° año 1.ª división, con la tutoría de los docentes Marcos Correia y Pablo Gareis." },
      { tipo: "parrafo", texto: "Es un robot con apariencia de oso de peluche, pensado para acompañar a niños con Trastorno del Espectro Autista (TEA) en sus actividades cotidianas. Ayuda a organizar rutinas y a ganar autonomía con pictogramas, recordatorios, estímulos visuales y sonoros e interacciones adaptadas a cada usuario." },
      { tipo: "imagen", url: mirtpZuriRobot, epigrafe: "El prototipo de ZURI: pantalla con expresiones, orejas de fieltro y carcasa impresa en 3D." },
      { tipo: "parrafo", texto: "Integra una Raspberry Pi 5, pantalla táctil, sensores, luces LED, micrófono, parlante y piezas fabricadas con impresión 3D. Todavía está en etapa de prototipado y busca ser una herramienta de apoyo para los niños y sus familias." },
      { tipo: "titulo", texto: "AIRSENSE: tecnología para monitorear la calidad ambiental" },
      { tipo: "imagen", url: mirtpAirsenseEquipo, epigrafe: "El equipo de AIRSENSE en su stand." },
      { tipo: "parrafo", texto: "AIRSENSE fue desarrollado por los estudiantes Benjamín Novel, Martín Clemente, Gustavo Estévez y Nicolás Gutiérrez. Es un dispositivo portátil que mide la temperatura, la humedad y el ruido de espacios cerrados, sobre todo aulas, y estima la calidad del aire. Los resultados se ven en una pantalla OLED." },
      { tipo: "parrafo", texto: "Funciona con sensores conectados a un microcontrolador ESP32, tiene batería recargable, una carcasa diseñada e impresa en 3D y un sistema de visualización de datos hecho en Python. Entre las próximas mejoras está la transmisión de datos por WiFi." },
      { tipo: "imagen", url: mirtpAirsenseDispositivo, epigrafe: "El dispositivo AIRSENSE y su sitio web, presentado en la muestra." },
      { tipo: "parrafo", texto: "En las primeras pruebas en espacios escolares, los estudiantes detectaron momentos en que la temperatura y el ruido superaban los valores de referencia de su investigación. La idea es que AIRSENSE sea una herramienta accesible para identificar condiciones desfavorables y promover aulas más saludables." },
      { tipo: "titulo", texto: "Educación técnica, innovación y compromiso social" },
      { tipo: "destacado", texto: "ZURI usa la robótica para favorecer la inclusión; AIRSENSE aplica la informática y la programación al cuidado del ambiente y el bienestar de las personas." },
      { tipo: "parrafo", texto: "La participación en Mi ETP Región 5 muestra cómo la educación técnica transforma lo que se aprende en el aula en soluciones concretas. Ambos proyectos ponen en valor el trabajo colaborativo, la investigación, el diseño tecnológico y la capacidad de los estudiantes para crear propuestas a partir de necesidades reales de la comunidad." },
    ],
  },
  {
    id: "n7",
    titulo: "Avanzan las obras de mejora en la Escuela Técnica N°1",
    categoria: "Institucional",
    fecha: "2025-11-20",
    bloques: [
      { tipo: "imagen", url: `${CDN}01a0fbad-928f-7005-983d-b6bb8e70f65c/hero.webp?v=mvycp6yc`, epigrafe: `Recorrida de las autoridades por la escuela. ${FOTO}` },
      { tipo: "parrafo", texto: "El intendente Fernando Gray visitó la Escuela Técnica N°1 de Monte Grande para ver cómo avanzan las obras de mejora del edificio, parte del plan del Municipio para ir renovando las escuelas del distrito." },
      { tipo: "parrafo", texto: "Lo acompañaron la vicedirectora del turno tarde, la presidenta del Consejo Escolar y el subsecretario de Obras Públicas." },
      { tipo: "titulo", texto: "Qué se está haciendo" },
      { tipo: "parrafo", texto: "El trabajo principal es la renovación de los baños: artefactos nuevos, instalación sanitaria y eléctrica, una nueva conexión a la red cloacal, revestimientos en paredes y pisos e iluminación LED." },
      { tipo: "imagen", url: `${CDN}01a0fbad-9191-755d-8f19-52904dcec1d0/hero.webp?v=mvycp831`, epigrafe: `Trabajos en marcha en la Escuela Técnica N°1. ${FOTO}` },
      { tipo: "parrafo", texto: "También se cambió el piso de las aulas y, en el salón de actos, se está pintando el interior y reparando las filtraciones." },
      { tipo: "imagen", url: `${CDN}01a0fbad-91c7-78d2-a340-6be6fb52e442/hero.webp?v=mvycp7ve`, epigrafe: FOTO },
      { id: "n7-soloNota", tipo: "link", texto: "Leer la nota original en El Diario Sur", url: "https://www.eldiariosur.com/esteban-echeverria/2025/11/20/esteban-echeverria-avanzan-las-obras-en-la-escuela-tecnica-n1-76072.html" },
    ],
  },
  {
    id: "n8",
    titulo: "La Expo Técnica volvió a abrir las puertas y mostró la innovación de los estudiantes",
    categoria: "Comunidad",
    fecha: "2025-11-14",
    bloques: [
      { tipo: "imagen", url: `${CDN}01a0fbad-0161-76e5-a8c3-889fe4d4b76b/hero.webp`, epigrafe: `Estudiantes en un taller de impresión 3D. ${FOTO}` },
      { tipo: "parrafo", texto: "La Escuela Técnica N°1 volvió a abrir sus puertas con la Expo Técnica, una muestra anual con trabajos de todos los cursos, de 1° a 7° año, realizados en los talleres de la escuela." },
      { tipo: "parrafo", texto: "Entre lo más visto estuvo VESCA, el proyecto de un equipo de 7° año: un vehículo autónomo, eléctrico y solar pensado para asistir a personas con movilidad limitada o con poca experiencia para manejar." },
      { tipo: "imagen", url: `${CDN}01a0fbad-014a-7062-a26b-b459f53ef36f/hero.webp`, epigrafe: `La Expo Técnica reunió a la comunidad educativa. ${FOTO}` },
      { tipo: "parrafo", texto: "También llamó la atención la muestra de impresión 3D en el laboratorio de electrónica, donde los estudiantes mostraron cómo trabajan con esta tecnología." },
      { tipo: "titulo", texto: "Un nombre para la escuela" },
      { tipo: "destacado", texto: "La comunidad educativa eligió que la escuela lleve el nombre de Cecilia Berdichevsky, pionera de la computación. La propuesta espera la aprobación oficial." },
      { tipo: "imagen", url: `${CDN}01a0fbad-015a-7204-8775-344856790647/hero.webp`, epigrafe: FOTO },
      { id: "n8-soloNota", tipo: "link", texto: "Leer la nota original en El Diario Sur", url: "https://www.eldiariosur.com/esteban-echeverria/2025/11/14/la-expo-de-la-tecnica-de-monte-grande-volvio-abrir-las-puertas-mostro-la-innovacion-de-los-estudiantes-75923.html" },
    ],
  },
  {
    id: "n9",
    titulo: "Expo Técnica 2024: robots, seguridad e inventos de los estudiantes",
    categoria: "Proyectos",
    fecha: "2024-11-15",
    bloques: [
      { tipo: "imagen", url: `${CDN}01a0fb94-13d4-759e-ae1f-b63740e39540/original.png?v=muqnswze`, epigrafe: `Expo Técnica 2024 en la Escuela Técnica N°1. ${FOTO}` },
      { tipo: "parrafo", texto: "La Escuela Técnica N°1 de Monte Grande presentó la Expo Técnica 2024, la muestra anual en la que los estudiantes mostraron a familias y vecinos los proyectos que desarrollaron durante el año: robots, dispositivos pensados para la industria e inventos para la vida cotidiana." },
      { tipo: "titulo", texto: "Proyectos destacados" },
      { tipo: "parrafo", texto: "Ailén Huanca y Gabriela Villalba armaron un autito controlado por Wi-Fi que sirve como sistema de seguridad para el hogar: tiene una cámara para mirar la casa a distancia y se maneja de forma remota. La idea nació pensando en el abuelo de una amiga, que vivía solo y no se sentía seguro." },
      { tipo: "parrafo", texto: "Joaquín Valenzuela, Iván Yucra y Agustín Moreira diseñaron el Sistema de Seguridad y Alerta Vehicular (SSAV), que se puede instalar en cualquier vehículo. Si detecta un choque, envía mensajes de texto a la policía, la ambulancia, los bomberos y a un número que elige el dueño, para ubicar más rápido a los ocupantes." },
      { tipo: "imagen", url: `${CDN}01a0fb94-12aa-7202-8532-8572bc414575/original.png?v=muqnsxlo`, epigrafe: `El Sistema de Seguridad y Alerta Vehicular (SSAV). ${FOTO}` },
      { tipo: "parrafo", texto: "Un equipo de 5° año, con Gustavo Estévez y Martín Clemente, construyó una pinza mecánica que se mueve en tres ejes y, con servomotores, ejerce unos 25 kilos de presión. Sus creadores la imaginan en líneas de montaje de fábricas." },
      { tipo: "imagen", url: `${CDN}01a0fb94-136c-76a1-bbb3-bc38020a5368/original.png?v=muqnsxpk`, epigrafe: `Otro de los proyectos de 5° año. ${FOTO}` },
      { tipo: "parrafo", texto: "Estudiantes de 4° año presentaron a Robi y Fobi, dos robots en los que trabajan desde el año anterior. Robi avanza y gira al azar cuando encuentra un obstáculo, y los dos se controlan desde una aplicación para celular que los mueve, reproduce música y dibuja en sus pantallas. El mismo grupo también explicó cómo funcionan distintos tipos de energía." },
      { tipo: "imagen", url: `${CDN}01a0fb94-139b-7468-ba2e-205f030b9e79/original.png?v=muqnsxs3`, epigrafe: `Los robots Robi y Fobi, creados por estudiantes de 4° año. ${FOTO}` },
      { id: "n9-soloNota", tipo: "link", texto: "Leer la nota original en El Diario Sur", url: "https://www.eldiariosur.com/esteban-echeverria/2024/11/15/alumnos-de-la-escuela-tecnica-n1-de-monte-grande-presentaron-novedosos-proyectos-en-su-muestra-anual-69318.html" },
    ],
  },
  {
    id: "n10",
    titulo: "Expotécnica 2023: los proyectos de los alumnos, a la vista de la comunidad",
    categoria: "Proyectos",
    fecha: "2023-11-15",
    bloques: [
      { tipo: "imagen", url: `${CDN}01a0fb80-7e09-7783-9ac6-528bd0e96fc4/original.jpg?v=muqn1egm`, epigrafe: `Expotécnica 2023 en la Escuela Técnica N°1. ${FOTO}` },
      { tipo: "parrafo", texto: "El miércoles 15 de noviembre de 2023, la Escuela Técnica N°1 de Monte Grande realizó su Expotécnica, una muestra abierta a la comunidad que fue de las 9:30 a las 15 horas en Güemes 2051, con los trabajos que los estudiantes hicieron durante el año." },
      { tipo: "parrafo", texto: "El director, Cristian De la Torre, contó que la escuela abrió sus puertas a familias y vecinos para mostrar tanto trabajos terminados como otros en proceso, y destacó el esfuerzo de los alumnos y el compromiso de los docentes." },
      { tipo: "titulo", texto: "Lo que se vio" },
      { tipo: "parrafo", texto: "La muestra incluyó sobre todo proyectos tecnológicos del ciclo superior, en hardware, software y programación, además de actividades artísticas. El ciclo básico presentó trabajos de herrería, carpintería y electricidad, con automatismos simples como portones automáticos." },
      { tipo: "parrafo", texto: "Alumnos de 6° año mostraron Re Trash, un proyecto para separar automáticamente residuos reciclables de los que no lo son, con motores e inteligencia artificial. Ignacio Tengman y José Antonio Torres desarrollaron una aplicación para pagar el transporte público con código QR: el colectivero carga la línea, la base y el saldo, y el pasajero escanea el código desde su celular." },
      { tipo: "imagen", url: `${CDN}01a0fb80-7c72-7cac-a0d4-9210e2ce82de/original.jpg?v=muqn1f9v`, epigrafe: `Re Trash, el proyecto para separar residuos. ${FOTO}` },
      { tipo: "parrafo", texto: "En la entrada se exhibió un vehículo adaptado por Ronald Rivas y Juan Brítez para funcionar con paneles solares: el panel recarga la batería mientras está al sol, la carga completa lleva unas siete horas y la autonomía es de entre 40 y 50 kilómetros." },
      { tipo: "imagen", url: `${CDN}01a0fb80-7cd4-7061-96d1-90469fd4bbe6/original.jpg?v=muqn1feh`, epigrafe: `Vehículo adaptado para funcionar con paneles solares. ${FOTO}` },
      { id: "n10-soloNota", tipo: "link", texto: "Leer la nota original en El Diario Sur", url: "https://www.eldiariosur.com/esteban-echeverria/2023/11/15/la-escuela-tecnica-n1-de-monte-grande-realiza-su-muestra-anual-los-proyectos-de-los-alumnos-63904.html" },
    ],
  },
  {
    id: "n11",
    titulo: "Se inauguraron cuatro aulas nuevas y baños ampliados en la Escuela Técnica N°1",
    categoria: "Institucional",
    fecha: "2023-07-13",
    bloques: [
      { tipo: "imagen", url: `${CDN}01a0fb79-90f6-7350-af68-387d741e8a0a/original.jpg?v=muqmro88`, epigrafe: `Inauguración de obras en la Escuela Técnica N°1. ${FOTO}` },
      { tipo: "parrafo", texto: "El intendente Fernando Gray inauguró cuatro aulas nuevas y baños ampliados en la Escuela Técnica N°1 de Monte Grande Sur, una escuela a la que asisten 750 estudiantes. Participaron de la jornada la comunidad educativa y el director, Cristian de la Torre." },
      { tipo: "titulo", texto: "Cómo son las aulas" },
      { tipo: "parrafo", texto: "Son dos aulas en planta baja y dos en el primer piso. Cada una mide 49 metros cuadrados, tiene lugar para 30 estudiantes y está completamente equipada: mobiliario, aire acondicionado frío-calor e iluminación LED." },
      { tipo: "imagen", url: `${CDN}01a0fb79-8fd2-7ccc-b607-603b6ab05dfc/original.jpg?v=muqmrogc`, epigrafe: FOTO },
      { tipo: "parrafo", texto: "Gray dijo estar contento de seguir entregando obras en las escuelas del distrito para que los estudiantes tengan mejores instalaciones, y recordó que el Municipio ya había construido un aula taller en la escuela, a la que ahora se suman estas cuatro." },
      { tipo: "imagen", url: `${CDN}01a0fb79-8fff-7bdb-89e9-24b3555cac1a/original.jpg?v=muqmro1g`, epigrafe: FOTO },
      { id: "n11-soloNota", tipo: "link", texto: "Leer la nota original en El Diario Sur", url: "https://www.eldiariosur.com/esteban-echeverria/2023/7/13/esteban-echeverria-inauguraron-obras-en-la-escuela-tecnica-n1-61884.html" },
    ],
  },
].map((nota) => ({
  ...nota,
  seccion: "Novedades",
  ruta: "/novedades",
  autor: "Secretaría",
  estado: "publicada",
  bloques: nota.bloques.map((b, i) => ({ id: `${nota.id}-b${i}`, ...b })),
}));

/* Borradores del relevamiento esperando el visto de Dirección. */
const pendientes = () =>
  publicacionesPendientes.map((pub) => ({
    id: pub.id,
    titulo: pub.titulo,
    seccion: pub.seccion,
    ruta: pub.ruta,
    categoria: pub.categoria,
    autor: pub.autor,
    fecha: pub.fecha,
    estado: "pendiente",
    bloques: [
      { id: `${pub.id}-i`, tipo: "imagen", url: pub.imagen, epigrafe: "" },
      { id: `${pub.id}-r`, tipo: "parrafo", texto: pub.resumen },
      ...pub.cuerpo.map((texto, i) => ({
        id: `${pub.id}-p${i}`,
        tipo: "parrafo",
        texto,
      })),
    ],
  }));

const semilla = () => [...pendientes(), ...publicadas, ...deLaPrensa];

const CLAVE = "tec1-publicaciones";

/* Una lista guardada antes de que existiera el estado sólo tenía borradores:
   se marcan como pendientes y se suman las notas ya publicadas. */
const completar = (guardada) => {
  if (guardada.some((pub) => "estado" in pub)) return guardada;

  const ids = new Set(guardada.map((pub) => pub.id));
  return [
    ...guardada.map((pub) => ({ ...pub, estado: "pendiente" })),
    ...[...publicadas, ...deLaPrensa].filter((pub) => !ids.has(pub.id)),
  ];
};

const CAMPOS = ["titulo", "seccion", "ruta", "categoria", "autor", "fecha", "estado"];

/* Cada nota con sus campos de texto y bloques bien formados; sin la forma
   esperada valen las notas originales. */
const sanear = (datos) =>
  Array.isArray(datos)
    ? conId(datos).map((pub) => ({
        ...pub,
        ...campos(pub, CAMPOS),
        bloques: conId(pub.bloques).map((b) => ({
          id: b.id,
          tipo: texto(b.tipo, "parrafo"),
          ...campos(b, ["texto", "url", "epigrafe"]),
        })),
      }))
    : semilla();

/* Las notas de la prensa se ponen una sola vez (y de nuevo si se corrige su
   texto: sube el número de versión) en la lista que ya guardó este navegador;
   si después se borran, no vuelven. */
const CLAVE_PRENSA = "tec1-publicaciones-prensa-13";

const conNotasDeLaPrensa = (guardada) => {
  if (leerLocal(CLAVE_PRENSA)) return guardada;
  guardarLocal(CLAVE_PRENSA, true);
  const nuevas = new Set(deLaPrensa.map((pub) => pub.id));
  /* La nota de inscripción pasa a llevar la portada bordó con el logo. */
  const conPortada = guardada.map((pub) =>
    pub.id === "n1"
      ? {
          ...pub,
          bloques: (pub.bloques || []).map((b) =>
            b.tipo === "imagen" && b.url === imagenCicloBasico ? { ...b, url: portadaInstitucional } : b,
          ),
        }
      : pub,
  );
  return [...conPortada.filter((pub) => !nuevas.has(pub.id)), ...deLaPrensa];
};

const leer = () => {
  const guardada = leerLocal(CLAVE);
  return Array.isArray(guardada) ? sanear(conNotasDeLaPrensa(completar(guardada))) : semilla();
};

let lista = leer();
const oyentes = new Set();

const persistir = () => {
  guardarLocal(CLAVE, lista);
  oyentes.forEach((fn) => fn(lista));
};

/* Lo que llega del servidor al abrir el sitio. null = todavía no se cargó
   ninguna nota, así que valen las que trae el sitio (no la copia de este
   navegador, que pudo dejar otra persona). */
export const hidratarPublicaciones = (deServidor) => {
  lista = sanear(deServidor);
  persistir();
};

export const guardarPublicacion = async (pub) => {
  lista = lista.map((item) => (item.id === pub.id ? pub : item));
  persistir();

  const respuesta = await enviar((token) => guardarPublicacionEnServidor(token, pub));

  /* El servidor decide el estado: lo que carga secretaría o jefatura queda
     esperando el visto de dirección, aunque acá se viera como publicada. */
  if (respuesta.ok && respuesta.datos?.publicacion) {
    lista = lista.map((item) => (item.id === pub.id ? respuesta.datos.publicacion : item));
    persistir();
  }

  return respuesta;
};

export const quitarPublicacion = (id) => {
  lista = lista.filter((item) => item.id !== id);
  persistir();

  return enviar((token) => borrarPublicacionEnServidor(token, id));
};

const cambiarEstado = (id, estado, accion) => {
  lista = lista.map((pub) => (pub.id === id ? { ...pub, estado } : pub));
  persistir();

  return enviar((token) => cambiarEstadoPublicacion(token, id, accion));
};

export const aprobarPublicacion = (id) => cambiarEstado(id, "publicada", "aprobar");
export const devolverPublicacion = (id) => cambiarEstado(id, "devuelta", "devolver");

export const nuevaPublicacion = () => {
  const pub = {
    id: `pub-${Date.now().toString(36)}`,
    titulo: "Nueva publicación",
    seccion: "Novedades",
    ruta: "/novedades",
    categoria: "Institucional",
    autor: "Sin asignar",
    fecha: new Date().toISOString().slice(0, 10),
    estado: "pendiente",
    bloques: [nuevoBloque("imagen"), nuevoBloque("parrafo")],
  };

  lista = [pub, ...lista];
  persistir();
  return pub;
};

export function usePublicaciones() {
  const [actual, setActual] = useState(lista);

  useEffect(() => {
    oyentes.add(setActual);
    return () => oyentes.delete(setActual);
  }, []);

  return actual;
}

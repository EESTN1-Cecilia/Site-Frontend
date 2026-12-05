import { Icon } from "@iconify/react";
import CirculosEncabezado from "../components/CirculosEncabezado.jsx";
import { CORREO } from "../asistenteRespuestas.js";
import "../styles/descargar.css";
import { APK_URL } from "../data.js";

/* El APK se descarga desde la página del build en Expo (cuenta tecnica1).
   Si se publica una versión nueva, actualizá el link de abajo. */
const SCHOOL_LOGO_URL = `${import.meta.env.BASE_URL}logo-escuela.png`;
const APK_QR_URL = `${import.meta.env.BASE_URL}descargas/qr-expo.png`;
const SHA256 =
  "78FC4B61FA2AC795F1BB85322A22D488A74DDC0E3F48B98C5CD7A694368787DE";

const pasos = [
  {
    icono: "ph:download-simple",
    titulo: "Descargá el APK",
    texto:
      "Tocá el botón «Descargar APK» de esta página. El archivo se guarda en la carpeta Descargas de tu celular. Descargalo siempre desde el sitio de la escuela.",
  },
  {
    icono: "ph:gear",
    titulo: "Permití instalar desde esta fuente",
    texto:
      "Antes de abrir el archivo, andá a Ajustes → Seguridad (o Ajustes → Aplicaciones) → Instalar aplicaciones desconocidas y permití al navegador o al administrador de archivos que usaste para bajarlo. Android solo te lo va a pedir la primera vez.",
  },
  {
    icono: "ph:wrench",
    titulo: "Abrí el archivo e instalá",
    texto:
      "Abrí la notificación de la descarga o la carpeta Descargas, tocá el archivo y confirmá «Instalar». Cuando termine, vas a ver el ícono de Prece Digital en la pantalla.",
  },
  {
    icono: "ph:lock",
    titulo: "Ingresá con tus credenciales",
    texto:
      "La primera vez necesitás usuario y contraseña. Si no los tenés o no podés entrar, escribinos al correo de la escuela y te ayudamos.",
  },
  {
    icono: "ph:fingerprint",
    titulo: "Activá el ingreso rápido (opcional)",
    texto:
      "Si tu celular tiene huella o reconocimiento facial, podés activar «Ingreso con biometría» desde la app. Es opcional: siempre podés seguir entrando con usuario y clave.",
  },
];

const permisos = [
  {
    icono: "ph:globe",
    titulo: "Internet",
    texto:
      "Necesario para iniciar sesión y consultar notas, novedades y mensajes del colegio. Se concede automáticamente al instalar: no aparece como una pregunta aparte.",
    etiqueta: "Necesario",
  },
  {
    icono: "ph:folder-open",
    titulo: "Archivos y almacenamiento",
    texto:
      "Se usa para abrir o compartir los documentos que te envía la escuela. En Android 13 o superior no se pide: la app trabaja en su propia carpeta temporal.",
    etiqueta: "Según el Android",
  },
  {
    icono: "ph:fingerprint",
    titulo: "Huella o reconocimiento facial",
    texto:
      "Solo si activás el ingreso con biometría. Sirve para desbloquear la sesión sin escribir la contraseña. Si no lo activás, la app no lo usa.",
    etiqueta: "Opcional",
  },
  {
    icono: "ph:bell",
    titulo: "Vibración",
    texto:
      "Para una confirmación leve al usar la app. No se solicita por separado ni se usa para avisos publicitarios.",
    etiqueta: "Automático",
  },
];

const dudas = [
  [
    "¿Es gratuita y oficial?",
    "Sí. Prece Digital es la aplicación del sistema de gestión de Técnica 1, desarrollada por la comunidad educativa de la escuela. No tiene costo ni anuncios: se publica únicamente desde este sitio.",
  ],
  [
    "¿Por qué no está en Google Play?",
    "Por ahora se distribuye en forma directa como APK desde la página de la escuela, para que estudiantes y familias puedan instalarla sin depender de una tienda. Por eso Android puede mostrar un aviso de Play Protect (está explicado más arriba).",
  ],
  [
    "¿Funciona en iPhone o iPad?",
    "No. Esta versión es solo para Android. Desde un iPhone podés usar el sitio web de Técnica 1 con el navegador, que está adaptado a pantallas chicas.",
  ],
  [
    "¿Qué versión de Android necesito?",
    "Android 7.0 (Nougat) o superior. Si tu celular es más viejo, el instalador va a avisar que la app no es compatible.",
  ],
  [
    "¿Cuánto espacio ocupa?",
    "El archivo bajado pesa alrededor de 65 MB. Conviene tener al menos 200 MB libres para poder descargar e instalar sin problemas.",
  ],
  [
    "¿Cómo actualizo la app cuando sale una versión nueva?",
    "Volvé a esta página: si el número de versión del archivo es mayor que el que tenés, descargalo e instalalo tocando «Instalar» encima de la app existente. No hace falta desinstalarla primero, así se conservan tus datos.",
  ],
  [
    "¿Puedo usarla sin internet?",
    "Para entrar y consultar los datos del colegio necesitás conexión, por Wi-Fi o datos móviles. Sin conexión no se pueden cargar las novedades ni enviar información.",
  ],
  [
    "¿Qué pasa si desinstalo la app?",
    "Se borran los datos guardados en el celular, como la sesión iniciada y la biometría activada. Los datos del colegio siguen en el sistema: al volver a instalar, ingresá de nuevo con tus credenciales.",
  ],
  [
    "Me dice «La app no está certificada», ¿es peligroso?",
    "No es un virus: es el aviso que muestra Play Protect cuando una app no viene de Google Play. Verificá que el archivo sea el de esta página (podés comparar la huella SHA-256) y seguí las instrucciones de la sección «Play Protect».",
  ],
  [
    "¿A quién consulto si no puedo instalarla?",
    `Escribinos a ${CORREO} o acercate a la escuela (Güemes 2051, Esteban Echeverría). Te ayudamos a revisar el permiso, el espacio disponible o el aviso de Play Protect.`,
  ],
];

export default function DescargarApp() {
  return (
    <main className="descarga-app">
      <header className="pagina__hero descarga__hero">
        <div className="contenedor">
          <p className="chip chip--claro chip--logo">
            <img src={SCHOOL_LOGO_URL} alt="" />
            PRECE DIGITAL
          </p>
          <h1 className="pagina__titulo">
            Descargá la <span className="pagina__destacado">aplicación</span>
          </h1>
          <p className="pagina__bajada">
            Prece Digital es la app de Técnica 1 para el celular: notas, novedades
            y comunicaciones del colegio en un solo lugar. Es gratuita y se
            instala desde este sitio, en pocos pasos.
          </p>
          <CirculosEncabezado />
        </div>
      </header>

      {/* ---------- Descarga ---------- */}
      <section className="seccion contenedor descarga__principal" id="descargar">
        <article className="apk">
          <div className="apk__icono">
            <img src={SCHOOL_LOGO_URL} alt="Logo de la escuela Técnica 1" />
          </div>
          <div className="apk__datos">
            <p className="chip">ANDROID · APK</p>
            <h2 className="apk__titulo">Prece Digital</h2>
            <p className="apk__texto">
              Instalá la aplicación oficial con tus credenciales de Técnica 1.
              No necesitás Google Play ni pagar nada.
            </p>
            <dl className="apk__ficha">
              <div>
                <dt>Versión</dt>
                <dd>0.3.4</dd>
              </div>
              <div>
                <dt>Tamaño</dt>
                <dd>≈ 65 MB</dd>
              </div>
              <div>
                <dt>Requiere</dt>
                <dd>Android 7.0 o superior</dd>
              </div>
            </dl>
          </div>
          <div className="apk__accion">
            <a className="pill apk__boton" href={APK_URL} target="_blank" rel="noopener noreferrer">
              <Icon icon="ph:download-simple" width={20} height={20} aria-hidden="true" />
              Descargar APK
            </a>
            <div className="apk__qr">
              <p>O escaneá el QR para abrir el build en Expo</p>
              <a href={APK_URL} target="_blank" rel="noopener noreferrer">
                <img src={APK_QR_URL} alt="Código QR de descarga de Prece Digital" />
              </a>
            </div>
            <p className="apk__ayuda">
              Si el navegador abre el archivo en vez de bajarlo, mantené presionado
              el enlace y elegí «Descargar enlace».
            </p>
          </div>
        </article>
        <p className="descarga__huella">
          <Icon icon="ph:shield-check" width={18} height={18} aria-hidden="true" />
          <span>
            Huella SHA-256 del archivo: <code>{SHA256}</code>
          </span>
        </p>
      </section>

      {/* ---------- Tutorial ---------- */}
      <section className="seccion-alt" id="como-instalar">
        <div className="contenedor">
          <div className="encabezado">
            <div>
              <p className="chip">TUTORIAL</p>
              <h2 className="titulo">
                Cómo <span className="titulo__destacado">instalarla</span>
              </h2>
            </div>
            <p className="texto">
              El proceso lleva pocos minutos. Hacélo con el celular en la mano y
              seguí estos pasos en orden.
            </p>
          </div>
          <ol className="linea">
            {pasos.map((paso, i) => (
              <li className="linea__item" key={paso.titulo}>
                <span className="linea__numero" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="linea__titulo">
                    <Icon icon={paso.icono} width={17} height={17} aria-hidden="true" />{" "}
                    {paso.titulo}
                  </h3>
                  <p className="linea__texto">{paso.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Permisos ---------- */}
      <section className="seccion contenedor" id="permisos">
        <div className="encabezado">
          <div>
            <p className="chip">PERMISOS</p>
            <h2 className="titulo">
              Qué permisos pide y <span className="titulo__destacado">por qué</span>
            </h2>
          </div>
          <p className="texto">
            La app pide solo lo necesario para funcionar. Tu usuario y contraseña
            se guardan en el almacenamiento seguro del teléfono, nunca en texto
            abierto.
          </p>
        </div>
        <div className="tarjetas-4 descarga__permisos">
          {permisos.map((permiso) => (
            <article className="mini" key={permiso.titulo}>
              <span className="mini__icono">
                <Icon icon={permiso.icono} width={24} height={24} aria-hidden="true" />
              </span>
              <p className="descarga__etiqueta">{permiso.etiqueta}</p>
              <h3 className="mini__titulo">{permiso.titulo}</h3>
              <p className="mini__texto">{permiso.texto}</p>
            </article>
          ))}
        </div>
        <p className="descarga__no-pide">
          <Icon icon="ph:check-circle" width={18} height={18} aria-hidden="true" />
          La app no pide acceso a ubicación, cámara, micrófono ni contactos.
        </p>
      </section>

      {/* ---------- Play Protect ---------- */}
      <section className="seccion-alt" id="play-protect">
        <div className="contenedor descarga__play">
          <div>
            <p className="chip">PLAY PROTECT</p>
            <h2 className="titulo">
              Si aparece una <span className="titulo__destacado">advertencia</span>
            </h2>
            <p className="texto">
              Play Protect es la protección de Google que revisa las apps del
              celular. Como Prece Digital se instala desde el sitio de la escuela
              y no desde Google Play, a veces muestra un aviso de «app no
              certificada» o bloquea la instalación. Eso no significa que tenga un
              virus: significa que Google no verificó la firma del archivo.
            </p>
            <p className="descarga__alerta">
              <Icon icon="ph:warning" width={18} height={18} aria-hidden="true" />
              Instalá el APK solo desde esta página. Nunca uses un archivo que te
              llegue por un enlace desconocido.
            </p>
          </div>
          <ol className="descarga__pasos-play">
            <li>
              <span>1</span>
              <p>
                Confirmá que el archivo viene de <strong>eestn1.com</strong>. Si
                podés, compará la huella SHA-256 que figura arriba.
              </p>
            </li>
            <li>
              <span>2</span>
              <p>
                Si el aviso ofrece «<strong>Instalar de todos modos</strong>» o «Instalar
                sin verificar», tocá esa opción para continuar.
              </p>
            </li>
            <li>
              <span>3</span>
              <p>
                Si el instalador lo bloquea: abrí <strong>Play Store → tu foto → Play
                Protect → Configuración</strong> y apagá temporalmente «Analizar
                apps con Play Protect». Instalá el APK y volvé a encenderlo.
              </p>
            </li>
            <li>
              <span>4</span>
              <p>
                Si todavía no funciona, escribinos a {CORREO} y lo resolvemos
                juntos.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* ---------- Dudas ---------- */}
      <section className="seccion contenedor" id="dudas">
        <div className="encabezado">
          <div>
            <p className="chip">DUDAS FRECUENTES</p>
            <h2 className="titulo">
              Preguntas y <span className="titulo__destacado">respuestas</span>
            </h2>
          </div>
          <p className="texto">
            Tocá cada pregunta para ver la respuesta. Si te queda otra duda,
            escribinos sin problema.
          </p>
        </div>
        <div className="descarga__faq">
          {dudas.map(([pregunta, respuesta]) => (
            <details className="descarga__duda" key={pregunta}>
              <summary>
                <span>{pregunta}</span>
                <Icon icon="ph:caret-down" width={18} height={18} aria-hidden="true" />
              </summary>
              <p>{respuesta}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="descarga__contacto">
        <div className="contenedor">
          <div>
            <p className="chip chip--claro">¿SEGUÍS CON DUDAS?</p>
            <h2 className="pagina__titulo">Estamos para ayudarte</h2>
            <p className="pagina__bajada">
              Escribinos y te decimos cómo instalarla en tu celular, paso a paso.
            </p>
          </div>
          <a className="pill descarga__boton-claro" href={`mailto:${CORREO}`}>
            <Icon icon="ph:envelope-simple" width={19} height={19} aria-hidden="true" />
            Escribir a la escuela
          </a>
        </div>
      </section>
    </main>
  );
}

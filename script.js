// URL según plan
const URL_POR_PLAN = {
  "boox tv-Sports ⚽️": "http://legazy.us:8880",
  "boox tv-MÁX": "http://allinonestream.fans:8080",
  "boox tv-Balance": "https://homelife.blogsite.org:8443"
};

// DNS fijo para 000 PLAYER
const DNS_000_PLAYER = "1920";

// Construye las líneas de DATOS DE ACCESO según la aplicación elegida
function construirLineasDatos(app, plan, usuario, contrasena) {
  const url = URL_POR_PLAN[plan] || "";

  switch (app) {

    case "XCIPTV PLAYER":
      return (
        "*URL:* " + url + "\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena
      );

    case "SMARTERS PRO SAMSUNG/LG":
      return (
        "*Nombre:* boox\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena + "\n" +
        "*URL:* " + url
      );

    case "BOOX TV APP ANDROID/FIRE STICK":
      return (
        "*Nombre:* boox\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena
      );

    case "000 PLAYER":
      return (
        "*Nombre:* boox\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena + "\n" +
        "*DNS:* " + DNS_000_PLAYER
      );

    case "BOOX TV ROKU":
      return (
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena
      );

    case "PC-APP BOOX TV":
      return (
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena
      );

    case "PC-APP INSTALADA":
      return (
        "*Nombre:* boox\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena + "\n" +
        "*URL:* " + url
      );

    case "SMARTERS PLAYER":
      return (
        "*URL:* " + url + "\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena
      );

    default:
      return (
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena
      );
  }
}

function generar() {
  const usuario = document.getElementById("usuario").value.trim();
  const contrasena = document.getElementById("contrasena").value.trim();
  const plan = document.getElementById("plan").value;
  const app = document.getElementById("app").value;

  if (!usuario || !contrasena) {
    alert("Por favor, llena usuario y contraseña antes de generar el mensaje.");
    return;
  }

  const precio = {
    "boox tv-Sports ⚽️": "http://legazy.us:8880",
    "boox tv-MÁX": "199",
    "boox tv-Balance": "249"
  }[plan];

  // Usamos SIEMPRE una plantilla base por plan (Smarters 4d)
  const clavePlantilla = `${plan} | Smarters 4d`;
  let mensaje = mensajesBoox[clavePlantilla];

  if (!mensaje) {
    document.getElementById("mensaje").value = "⚠️ Error: plantilla no encontrada para este plan.";
    return;
  }

  // Rellenar placeholders
  mensaje = mensaje
    .replaceAll("{usuario}", usuario)
    .replaceAll("{contrasena}", contrasena)
    .replaceAll("{precio}", precio);

  // Limpiar CTA antiguo y URL vieja de Sports
  mensaje = mensaje.replace(/👉🏻.*COMPLETADO[\s\S]*?$/m, "").trim();
  mensaje = mensaje.replace(/http:\/\/gzytv\.vip:8880\/?/g, "http://zgazy.com");

  // --- Reemplazar bloque de DATOS DE ACCESO dentro del mensaje ---
  const inicioDatos = mensaje.indexOf("🔑");
  let finDatos = -1;

  if (inicioDatos !== -1) {
    // Buscamos el siguiente bloque, normalmente donde empieza el *Plan*
    const indicePlan = mensaje.indexOf("🔵", inicioDatos + 1);
    if (indicePlan !== -1) {
      finDatos = indicePlan;
    }
  }

  if (inicioDatos !== -1 && finDatos !== -1) {
    const antes = mensaje.slice(0, inicioDatos);
    const despues = mensaje.slice(finDatos);

    const lineasDatos = construirLineasDatos(app, plan, usuario, contrasena);
    const bloqueNuevo =
      "🔑 DATOS DE ACCESO\n\n" +
      lineasDatos +
      "\n\n";

    mensaje = antes + bloqueNuevo + despues;
  } else {
    // Si por alguna razón no encontramos el bloque, como respaldo lo añadimos al final
    const lineasDatos = construirLineasDatos(app, plan, usuario, contrasena);
    mensaje += "\n\n🔑 DATOS DE ACCESO\n\n" + lineasDatos;
  }

  document.getElementById("mensaje").value = mensaje;
}

function copiarMensaje() {
  const textarea = document.getElementById("mensaje");
  const mensaje = textarea.value.trim();

  if (!mensaje) {
    alert("Primero genera el mensaje antes de copiarlo.");
    return;
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(mensaje)
      .then(() => {
        alert("✅ Mensaje copiado al portapapeles. Ahora solo pégalo en WhatsApp.");
      })
      .catch((error) => {
        console.error("Error al copiar:", error);
        alert("No se pudo copiar automáticamente. Copia el texto manualmente desde el cuadro de texto.");
      });
  } else {
    textarea.focus();
    textarea.select();
    try {
      const exito = document.execCommand("copy");
      if (exito) {
        alert("✅ Mensaje copiado. Si no se copió, usa Ctrl+C o mantén presionado para copiar.");
      } else {
        alert("No se pudo copiar automáticamente. Copia el texto manualmente.");
      }
    } catch (err) {
      console.error("Error al usar execCommand:", err);
      alert("Tu navegador no permite copiar automáticamente. Copia el texto manualmente.");
    }
  }
}

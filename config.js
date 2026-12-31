window.KAIROX_SESSION = {
  // Actualizar cada semana con el ponente que pase Adrian.
  speaker: "Jesús De Paz",
  title: "Despierta el líder que hay en ti",
  // 15:00 España en invierno = 14:00 UTC = 9:00 Perú. Actualizar cada semana; si la fecha pasa, la página calcula sola el miércoles siguiente a las 14:00 UTC.
  startsAt: "2027-01-06T15:00:00+01:00",
  durationMinutes: 60,
  // Solo sesión 6 ene 2027: código nuevo por emisión en directo. Demás miércoles: ztt-kfdf-tpn.
  meetUrl: "https://meet.google.com/voz-svjn-kmo",
  streamUrl: "https://stream.meet.google.com/stream/707bb752-ca8e-4281-addb-4f8f18319f81",
  flyer: "assets/flyer-jesus-de-paz.svg?v=20261231b", // archivo real en el repo, ruta pública
  youtubeUrl: "https://www.youtube.com/channel/UCOI9FL3pfipc1tiRUuODx2g"
};

window.KAIROX_BREVO = {
  // Formulario Brevo «InteligenciaEmocional» -> lista «Inteligencia Emocional» #8.
  action: "https://76a6f6b9.sibforms.com/serve/MUIFAN2LM-IEbbSytUjPViZBZObmZZRyS-3rq4ErwCkQ-v_Av5YDel9fLTcAgjzJnGdv4ZUInaksjcGMJZfibrx-BVEa3s37gApvPvenx_IqmegKxIWKsVwMBCuizJYS7v6kBEu6iXgt3cKdP0NXEl_awsS0EwIONbPL8afZVCeB7BnC4yRTOMnJ-PezVcgOGGbxct8jhRsbLmKLIw==",
  method: "POST",
  fields: {
    name: "NOMBRE",
    email: "EMAIL",
    country: "PAIS",
    consent: "OPT_IN"
  },
  hidden: {
    email_address_check: "",
    locale: "es"
  }
};

// Copia de seguridad de cada registro en la hoja privada de Adrian (Google Sheet).
// Formulario «Respaldo registros · Inteligencia Emocional», hoja «Respuestas de formulario 1».
window.KAIROX_BACKUP = {
  action: "https://docs.google.com/forms/d/1bKZetk0u4yoGZWXeL3VEMqHtd3B64fyZtID_k-HKOss/formResponse",
  fields: {
    name: "entry.30936753",
    email: "entry.31819086"
  }
};

window.kxBackupToSheet = function (name, email) {
  var cfg = window.KAIROX_BACKUP;
  if (!cfg || !cfg.action || !name || !email) return;
  var body = new URLSearchParams();
  body.append((cfg.fields && cfg.fields.name) || 'entry.0', name);
  body.append((cfg.fields && cfg.fields.email) || 'entry.1', email);
  try { fetch(cfg.action, { method: 'POST', mode: 'no-cors', body: body }); } catch (e) {}
};

// Contador de ventas acumuladas de arriba de la landing.
// Se muestra solo si value tiene contenido. No poner cifras aqui hasta que Adrian las apruebe.
window.KAIROX_COUNTER = {
  headline: {
    value: 25000423,
    label: "bebidas vendidas",
    // Ritmo basado en QV-MLM de las semanas completas 49-51 de 2026.
    // 78.457,67 puntos/semana × 28/20 = 109.840,73 bebidas/semana.
    // El martes va a 1,5x; los otros seis dias se ajustan para conservar el total semanal.
    pace: {
      startAt: "2026-12-31T22:50:00+01:00",
      weeklySticks: 109840.73333333333,
      timeZone: "Europe/Madrid",
      tuesdayMultiplier: 1.5
    }
  },
  note: "Desde 2011",
  // Las semanas de entrenamiento suben +1 cada lunes: 791 en la semana del 28 dic 2026 (792 el 4 ene 2027).
  semanas: { base: 791, desde: "2026-12-28" },
  stats: [
    { value: "791", label: "semanas de entrenamiento", auto: "semanas" }
  ]
};

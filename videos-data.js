// ============================================================
// REPOSITORIO DE VIDEOS KAIROX NATION — ARCHIVO EDITABLE
// ============================================================
// Para añadir un video, copia un bloque de ejemplo dentro de
// "videos: [ ... ]" y cambia sus datos. No borres las comas.
//
// Campos:
// - titulo:      título exacto del video en YouTube.
// - ponente:     quién habla (Adrian Ward, Jesús De Paz, etc.).
// - fecha:       "AAAA-MM-DD" (ejemplo: "2026-12-30").
// - categoria:   una de estas, escrita igual:
//                "Inteligencia Emocional"
//                "KairoX domingos"
//                "Historia y liderazgo"
//                "Negocio"
// - tema:        palabras clave para el buscador, separadas por comas.
// - url:         enlace completo de YouTube del video.
// - descripcion: una o dos líneas sobre qué se trabaja en el video.
//
// Ejemplo (está comentado, no se publica):
// {
//   titulo: "Título exacto del video",
//   ponente: "Nombre del ponente",
//   fecha: "2026-12-30",
//   categoria: "Inteligencia Emocional",
//   tema: "paradigmas, decisiones, liderazgo",
//   url: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
//   descripcion: "Qué se trabaja en esta sesión."
// },

window.KAIROX_VIDEOS = {
  canalUrl: "https://www.youtube.com/channel/UCOI9FL3pfipc1tiRUuODx2g",
  canalNombre: "KairoxNation",
  categorias: [
    "Inteligencia Emocional",
    "KairoX domingos",
    "Historia y liderazgo",
    "Negocio"
  ],
  // Añade aquí los videos verificados del canal, del más nuevo al más antiguo.
  videos: []
};

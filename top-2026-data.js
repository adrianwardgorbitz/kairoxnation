// ============================================================
// TOP DEL AÑO 2026 KAIROX NATION — ARCHIVO EDITABLE
// ============================================================
// Alcance: KairoX es todos. El Top 2026 incluye a TODA la
// organización, contando también la línea de Sergio/STL.
// No es un top solo fuera de Sergio.
// Solo publicar nombres y cifras verificadas en Offix.
// Si una categoría aún no tiene dato verificado, deja su lista
// vacía: la página mostrará «Por publicar» automáticamente.
//
// Para completar una categoría, añade hasta 10 personas así,
// en orden del puesto 1 al 10:
//
// { nombre: "Nombre Apellido", dato: "cifra verificada", nota: "opcional" },
//
// - nombre: nombre exacto como figura en Offix.
// - dato:   cifra verificada con su unidad (ejemplo: "12.345 puntos").
// - nota:   opcional; déjala como "" si no hace falta.
//
// Categorías:
// - ventas:       Top ventas del año.
// - afiliaciones: Top afiliaciones del año.
// - crecimiento:  Mayor crecimiento del año.
// - ingresos:     Top ingresos, SOLO con dato verificado y autorizado
//                 para publicar. Si no, dejar la lista vacía.

window.KAIROX_TOP_2026 = {
  anio: 2026,
  actualizado: "", // Fecha de corte verificada, ejemplo: "31 de diciembre de 2026".
  categorias: [
    {
      id: "ventas",
      titulo: "Top ventas",
      descripcion: "Las personas que más vendieron en 2026.",
      personas: []
    },
    {
      id: "afiliaciones",
      titulo: "Top afiliaciones",
      descripcion: "Las personas que más socios afiliaron en 2026.",
      personas: []
    },
    {
      id: "crecimiento",
      titulo: "Mayor crecimiento",
      descripcion: "El mayor crecimiento del año en la organización.",
      personas: []
    },
    {
      id: "ingresos",
      titulo: "Top ingresos",
      descripcion: "Se publica solo con dato verificado y autorizado.",
      personas: []
    }
  ]
};

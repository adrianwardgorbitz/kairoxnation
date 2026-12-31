// ============================================================
// RANKING SEMANAL KAIROX NATION — ARCHIVO EDITABLE
// ============================================================
// Dos tablas lado a lado: Ventas de la semana (izquierda) y
// Afiliaciones de la semana (derecha). Top 20 cada una.
// Alcance: KairoX es todos. Incluye a TODA la organización,
// contando también la línea de Sergio/STL.
// Se actualiza cada día con datos verificados de Offix.
// Nunca publicar ganancias, comisiones ni Wallet.
//
// Cómo actualizar cada día:
// 1. Cambia "periodo" por la semana vigente (ejemplo:
//    "Semana 52 · 29 dic 2026 - 4 ene 2027").
// 2. Cambia "actualizado" por la fecha de corte verificada.
// 3. En cada tabla deja hasta 20 personas en orden 1 a 20:
//    { nombre: "Nombre Apellido", dato: "1.234 puntos",
//      posicionAnterior: 3 },
//    - nombre: exacto como figura en Offix.
//    - dato: cifra verificada con unidad. Ventas = métrica de
//      ventas de la semana en Offix. Afiliaciones = afiliados
//      directos con primera compra en el periodo.
//    - posicionAnterior: puesto de ayer. Usa null si es nuevo
//      en el top: la página mostrará «Nuevo». Si subió muestra
//      flecha arriba, si bajó flecha abajo, si sigue igual «—».
// 4. Si una tabla aún no tiene dato verificado, deja su lista
//    vacía: la página mostrará «Por publicar» automáticamente.
//
// Tabla Pro 1-2-3 del periodo vigente, toda la organización
// contando a Sergio. Validar SIEMPRE en Offix Indicadores >
// Pro > periodo vigente antes de publicar un nombre.
// - Pro 1: EF activo + 6 CP personalmente patrocinados de
//   35+ PC-PV cada uno + 500 PC-PV total en el periodo.
// - Pro 2: Pro 1 + 4 EF personalmente patrocinados Pro 1 en
//   el mismo periodo.
// - Pro 3: Pro 2 + 2 EF personalmente patrocinados Pro 2 en
//   el mismo periodo.
// En "pro" añade nombres verificados así:
// { nombre: "Nombre Apellido", dato: "506 PC-PV" },

window.KAIROX_RANKING = {
  periodo: "Semana vigente",
  actualizado: "",
  tablas: [
    {
      id: "ventas",
      titulo: "Ventas de la semana",
      descripcion: "Top 20 de ventas de toda la organización, contando a Sergio.",
      personas: []
    },
    {
      id: "afiliaciones",
      titulo: "Afiliaciones de la semana",
      descripcion: "Top 20 de afiliaciones con primera compra, contando a Sergio.",
      personas: []
    }
  ],
  pro: [
    { id: "pro1", titulo: "Pro 1", descripcion: "6 CP de 35+ PC-PV + 500 PC-PV en el periodo.", personas: [] },
    { id: "pro2", titulo: "Pro 2", descripcion: "Pro 1 + 4 directos Pro 1 en el periodo.", personas: [] },
    { id: "pro3", titulo: "Pro 3", descripcion: "Pro 2 + 2 directos Pro 2 en el periodo.", personas: [] }
  ]
};

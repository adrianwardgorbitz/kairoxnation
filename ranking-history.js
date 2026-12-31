// ============================================================
// RANKING — PERIODOS CERRADOS (histórico)
// Lo escribe el agente de ranking al cerrar cada periodo, antes
// de que ranking-data.js pase al periodo siguiente.
// Mismo formato de filas que ranking-data.js. El más reciente
// va primero. Con el archivo vacío, la página no muestra el
// botón «Periodos anteriores».
//
// window.KAIROX_RANKING_HISTORY = [
//   {
//     periodo: "Periodo 13-2026 · semanas 49-52",
//     actualizado: "5 ene 2027",
//     tablas: [
//       {
//         id: "ventas",
//         titulo: "Ventas del periodo",
//         personas: [ { nombre: "Nombre Apellido", dato: "1.280 QV", posicionAnterior: null } ]
//       }
//     ]
//   }
// ];
// ============================================================

window.KAIROX_RANKING_HISTORY = [];

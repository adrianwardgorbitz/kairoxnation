// ============================================================
// HALL DE LA FAMA KAIROX NATION — ARCHIVO EDITABLE
// ============================================================
// Aquí se archiva el cierre de cada periodo, para siempre.
// Nada de campeones provisionales: un periodo solo entra al
// Hall cuando el periodo cerró y los datos están verificados
// en Offix. Nunca publicar ganancias, comisiones ni Wallet.
//
// Cómo archivar un periodo al cierre:
// 1. Agrega un objeto nuevo AL PRINCIPIO de "periodos"
//    (el más reciente va primero; los anteriores no se borran).
// 2. Completa cada campo con el dato verificado del cierre:
//    {
//      periodo: "Periodo 13-2026",
//      detalle: "Semanas 49-52 · cierre verificado en Offix",
//      campeonVentas: { nombre: "Nombre Apellido", dato: "1.234 QV" },
//      campeonAfiliaciones: { nombre: "Nombre Apellido", dato: "3 afiliaciones · 326 puntos" },
//      pro3: ["Nombre Apellido"],
//      pro2: ["Nombre Apellido"],
//      totalPro1: 183,
//      topVentas: [
//        { nombre: "Nombre Apellido", dato: "1.234 QV" }
//        // ... hasta 10 personas, en orden 1 a 10
//      ],
//      topAfiliaciones: [
//        { nombre: "Nombre Apellido", dato: "3 afiliaciones · 326 puntos" }
//        // ... hasta 10 personas, en orden 1 a 10
//      ]
//    }
// 3. Pro exclusivo también en el Hall: si una persona es
//    Pro 2 o Pro 3, no va contada como Pro 1. "totalPro1" es
//    el total de Pro 1 exclusivos del periodo cerrado.
// 4. Si un nivel quedó vacío al cierre (ejemplo: sin Pro 3),
//    deja su lista vacía []: la página lo mostrará como
//    «Sin Pro 3 en este periodo» automáticamente.
//
// Mientras "periodos" esté vacío, la página muestra:
// «El primer Hall se publica al cierre del periodo 13».
// ============================================================

window.KAIROX_HALL = {
  // Mensaje visible mientras aún no hay periodos archivados.
  mensajeVacio: "El primer Hall se publica al cierre del periodo 13",
  detalleVacio: "Al cerrar el periodo, aquí quedan para siempre el campeón de ventas, el campeón de afiliaciones, los Pro 3 y Pro 2, el total de Pro 1 y el top 10 de ventas y afiliaciones. Sin campeones provisionales: solo datos verificados de Offix al cierre.",
  periodos: []
};

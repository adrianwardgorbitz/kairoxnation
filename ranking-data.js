// ============================================================
// RANKING DEL PERIODO KAIROX NATION — ARCHIVO EDITABLE
// ============================================================
// Dos tablas lado a lado: Ventas del periodo (izquierda) y
// Afiliaciones del periodo (derecha). Top 20 cada una.
// Alcance: KairoX es todos. Incluye a TODA la organización,
// contando también la línea de Sergio/STL.
// Se actualiza cada día con datos verificados de Offix.
// Nunca publicar ganancias, comisiones ni Wallet.
//
// Cómo actualizar cada día:
// 1. Cambia "periodo" por el periodo vigente (ejemplo:
//    "Periodo 13-2026 · semanas 49-52").
// 2. Cambia "actualizado" por la fecha de corte verificada.
// 3. En cada tabla deja hasta 20 personas en orden 1 a 20:
//    { nombre: "Nombre Apellido", dato: "1.234 QV",
//      posicionAnterior: 3 },
//    - nombre: identidad exacta de Offix, capitalizada para
//      presentación sin cambiar la identidad.
//    - dato: cifra verificada con unidad. Ventas = TOTAL QV
//      del periodo en Top Producers de Offix. Afiliaciones =
//      cantidad del periodo en Top Afiliación, con sus puntos.
//    - posicionAnterior: puesto del corte anterior. Usa null
//      si es nuevo en el top: la página mostrará «Nuevo».
//      Si subió muestra flecha arriba, si bajó flecha abajo,
//      si sigue igual «—».
// 4. Si una tabla aún no tiene dato verificado, deja su lista
//    vacía: la página mostrará «Por publicar» automáticamente.
//
// Tabla Pro 1-2-3 del periodo vigente, toda la organización
// contando a Sergio. Validar SIEMPRE en Offix Indicadores >
// Pro > periodo vigente antes de publicar un nombre.
// PRO EXCLUSIVO: si una persona es Pro 2 o Pro 3, NO va en
// Pro 1. Cada persona aparece solo en su nivel Pro más alto.
// - Pro 1: EF activo + 6 CP personalmente patrocinados de
//   35+ PC-PV cada uno + 500 PC-PV total en el periodo.
// - Pro 2: Pro 1 + 4 EF personalmente patrocinados Pro 1 en
//   el mismo periodo.
// - Pro 3: Pro 2 + 2 EF personalmente patrocinados Pro 2 en
//   el mismo periodo.
// En "pro" añade nombres verificados así:
// { nombre: "Nombre Apellido" },
// Si un nivel está vacío con dato verificado, usa
// vacioTitulo/vacioTexto para explicar el estado real.

window.KAIROX_RANKING = {
  periodo: "Periodo 13-2026 · semanas 49-52",
  actualizado: "31 dic 2026",
  tablas: [
    {
      id: "ventas",
      titulo: "Ventas del periodo",
      descripcion: "Top 20 de ventas TOTAL QV del periodo, de toda la organización contando a Sergio.",
      personas: [
        { nombre: "Diana Milagros Herrera Garrido", dato: "1.880 QV", posicionAnterior: null },
        { nombre: "María Julia Alvarado Rosillo", dato: "1.660 QV", posicionAnterior: null },
        { nombre: "Erica Janeth Delgado Alarcon", dato: "1.540 QV", posicionAnterior: null },
        { nombre: "Flor de María Velasquez Palomino", dato: "1.280 QV", posicionAnterior: null },
        { nombre: "Jesús Armando Depaz Obregon", dato: "1.190 QV", posicionAnterior: null },
        { nombre: "Maria Isabel Villalobos de Rodriguez", dato: "1.140 QV", posicionAnterior: null },
        { nombre: "Mirian Patricia Quispe Huayllas", dato: "1.040 QV", posicionAnterior: null },
        { nombre: "Katherine Lisbet Romero Fernandez", dato: "1.020 QV", posicionAnterior: null },
        { nombre: "Rosa Elena Ramirez Romero", dato: "1.020 QV", posicionAnterior: null },
        { nombre: "Ruth Nilda Rivas Vda de Salvatierra", dato: "1.020 QV", posicionAnterior: null },
        { nombre: "Milagros Yessenia Cabrera Ccasani", dato: "980 QV", posicionAnterior: null },
        { nombre: "Yessica Margoth Valdivia Ramos", dato: "980 QV", posicionAnterior: null },
        { nombre: "Julia Karina Silva Palomino", dato: "960 QV", posicionAnterior: null },
        { nombre: "Narda Leydi Alvarado Rojas", dato: "940 QV", posicionAnterior: null },
        { nombre: "Maritza Haydee Perez Villalobos", dato: "940 QV", posicionAnterior: null },
        { nombre: "Flor de Maria Vargas Perez", dato: "900 QV", posicionAnterior: null },
        { nombre: "Patricia Silva Alva", dato: "880 QV", posicionAnterior: null },
        { nombre: "Ana Elizabeth Castañeda Diaz", dato: "880 QV", posicionAnterior: null },
        { nombre: "Sonia Patricia Guillen Martinez", dato: "880 QV", posicionAnterior: null },
        { nombre: "Miriam Soledad Sanchez Rodriguez", dato: "880 QV", posicionAnterior: null }
      ]
    },
    {
      id: "afiliaciones",
      titulo: "Afiliaciones del periodo",
      descripcion: "Top 20 de afiliaciones del periodo, de toda la organización contando a Sergio.",
      personas: [
        { nombre: "Mirian Patricia Quispe Huayllas", dato: "13 · 1.260 puntos", posicionAnterior: null },
        { nombre: "Maritza Haydee Perez Villalobos", dato: "12 · 960 puntos", posicionAnterior: null },
        { nombre: "Diana Milagros Herrera Garrido", dato: "11 · 1.420 puntos", posicionAnterior: null },
        { nombre: "Erica Janeth Delgado Alarcon", dato: "10 · 1.280 puntos", posicionAnterior: null },
        { nombre: "María Julia Alvarado Rosillo", dato: "10 · 1.240 puntos", posicionAnterior: null },
        { nombre: "Rosa Elena Ramirez Romero", dato: "9 · 780 puntos", posicionAnterior: null },
        { nombre: "Nancy Alvarado Rosillo", dato: "7 · 820 puntos", posicionAnterior: null },
        { nombre: "Miriam Soledad Sanchez Rodriguez", dato: "7 · 720 puntos", posicionAnterior: null },
        { nombre: "Flor de María Velasquez Palomino", dato: "7 · 640 puntos", posicionAnterior: null },
        { nombre: "Maria Isabel Villalobos de Rodriguez", dato: "6 · 760 puntos", posicionAnterior: null },
        { nombre: "Ruth Nilda Rivas Vda de Salvatierra", dato: "6 · 740 puntos", posicionAnterior: null },
        { nombre: "Karina Milagros Rodriguez Villalobos", dato: "6 · 680 puntos", posicionAnterior: null },
        { nombre: "Julia Karina Silva Palomino", dato: "6 · 620 puntos", posicionAnterior: null },
        { nombre: "Jessica Magali Rojas Garcia", dato: "5 · 700 puntos", posicionAnterior: null },
        { nombre: "Ruth Aracely Salvatierra Rivas", dato: "5 · 620 puntos", posicionAnterior: null },
        { nombre: "Marisol Milagros Villalobos Garcia", dato: "5 · 600 puntos", posicionAnterior: null },
        { nombre: "Jessica Fiorella Depaz Obregon", dato: "5 · 560 puntos", posicionAnterior: null },
        { nombre: "Katherine Lisbet Romero Fernandez", dato: "5 · 540 puntos", posicionAnterior: null },
        { nombre: "Ruth Margoth Valdivia Ramos", dato: "5 · 540 puntos", posicionAnterior: null },
        { nombre: "Elvis Walter Silva Palomino", dato: "4 · 600 puntos", posicionAnterior: null }
      ]
    }
  ],
  pro: [
    {
      id: "pro1",
      titulo: "Pro 1",
      descripcion: "Top 20 de 183 Pro 1 exclusivos del periodo. 6 CP de 35+ PC-PV + 500 PC-PV.",
      personas: [
        { nombre: "Hector Curilla Yangali" },
        { nombre: "Elsa Beatriz Herrera Sosa" },
        { nombre: "Jessica Milagros Arango Barrientos" },
        { nombre: "Angie Dayanne Curilla Meza" },
        { nombre: "Pierre Antony Agurto Chavez" },
        { nombre: "Maritza Liliana Coronado Ramirez" },
        { nombre: "Janette Benavides" },
        { nombre: "Alexis Rolando Ocas Venturo" },
        { nombre: "Jhon Paul Gutierrez Pizarro" },
        { nombre: "Katherin Lizbeth Villarreal Montalvan" },
        { nombre: "Katirin Velazco Ccallo" },
        { nombre: "Maria Ines Rabanal Bazan" },
        { nombre: "Graciela Diaz Chuquimango" },
        { nombre: "Ylania del Carmen Sandoval Rojas" },
        { nombre: "Olga Guerrero Flores" },
        { nombre: "Jorge Yussepy Medrano Alarcon" },
        { nombre: "Jesus Roberto Cordova Guevara" },
        { nombre: "Alejandra Ulloa Peña" },
        { nombre: "Abel Barzola Osorio" },
        { nombre: "Juan Humberto Quispe Giovannetti EIRL" }
      ]
    },
    {
      id: "pro2",
      titulo: "Pro 2",
      descripcion: "Los 5 Pro 2 exclusivos del periodo. Pro 1 + 4 directos Pro 1.",
      personas: [
        { nombre: "Glenda Gissela Meza Barrientos" },
        { nombre: "Kevin Jasmany Meza Barrientos" },
        { nombre: "Bill Roller Vilchez Alejo" },
        { nombre: "Jesús Armando Depaz Coral" },
        { nombre: "Darcy Robles Tucno" }
      ]
    },
    {
      id: "pro3",
      titulo: "Pro 3",
      descripcion: "Pro 2 + 2 directos Pro 2 en el periodo.",
      personas: [],
      vacioTitulo: "Aún sin Pro 3",
      vacioTexto: "Aún sin Pro 3 en el periodo."
    }
  ]
};

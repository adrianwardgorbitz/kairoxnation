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
        { nombre: "Hector Curilla Yangali", dato: "1.280 QV", posicionAnterior: null },
        { nombre: "Angie Dayanne Curilla Meza", dato: "1.221 QV", posicionAnterior: null },
        { nombre: "Glenda Gissela Meza Barrientos", dato: "1.121 QV", posicionAnterior: null },
        { nombre: "Jessica Milagros Arango Barrientos", dato: "1.121 QV", posicionAnterior: null },
        { nombre: "Olga Guerrero Flores", dato: "1.091 QV", posicionAnterior: null },
        { nombre: "Pierre Antony Agurto Chavez", dato: "1.067 QV", posicionAnterior: null },
        { nombre: "Elsa Beatriz Herrera Sosa", dato: "1.042 QV", posicionAnterior: null },
        { nombre: "Janette Benavides", dato: "1.000 QV", posicionAnterior: null },
        { nombre: "Maritza Liliana Coronado Ramirez", dato: "986 QV", posicionAnterior: null },
        { nombre: "Alexis Rolando Ocas Venturo", dato: "960 QV", posicionAnterior: null },
        { nombre: "Jhon Paul Gutierrez Pizarro", dato: "914 QV", posicionAnterior: null },
        { nombre: "Katherin Lizbeth Villarreal Montalvan", dato: "911 QV", posicionAnterior: null },
        { nombre: "Katirin Velazco Ccallo", dato: "900 QV", posicionAnterior: null },
        { nombre: "Maria Ines Rabanal Bazan", dato: "885 QV", posicionAnterior: null },
        { nombre: "Graciela Diaz Chuquimango", dato: "872 QV", posicionAnterior: null },
        { nombre: "Ylania Del Carmen Sandoval Rojas", dato: "835 QV", posicionAnterior: null },
        { nombre: "Carmen Amelia Blas Herrera", dato: "815 QV", posicionAnterior: null },
        { nombre: "Jorge Yussepy Medrano Alarcon", dato: "793 QV", posicionAnterior: null },
        { nombre: "Elba Liz Alegre Cerna", dato: "788 QV", posicionAnterior: null },
        { nombre: "Nilda Roxana Antonio Laura", dato: "763 QV", posicionAnterior: null }
      ]
    },
    {
      id: "afiliaciones",
      titulo: "Afiliaciones del periodo",
      descripcion: "Top 20 de afiliaciones del periodo, de toda la organización contando a Sergio.",
      personas: [
        { nombre: "Cristian Manuel Ruiz Villalobos", dato: "3 · 326 puntos", posicionAnterior: null },
        { nombre: "Lourdes Soriano Uriarte", dato: "3 · 236 puntos", posicionAnterior: null },
        { nombre: "Reyna Lisbet Da Silva Sánchez", dato: "2 · 276 puntos", posicionAnterior: null },
        { nombre: "Ana Petronila Gutierrez Perez", dato: "2 · 254 puntos", posicionAnterior: null },
        { nombre: "Ivy Pamela Velez Rivera", dato: "2 · 238 puntos", posicionAnterior: null },
        { nombre: "Katirin Velazco Ccallo", dato: "2 · 209 puntos", posicionAnterior: null },
        { nombre: "Raquel Ojanama Ishuiza", dato: "2 · 204 puntos", posicionAnterior: null },
        { nombre: "Adocinda Quiroz De Quijano", dato: "2 · 204 puntos", posicionAnterior: null },
        { nombre: "Dagny Vasquez Huayambe", dato: "2 · 204 puntos", posicionAnterior: null },
        { nombre: "Freddy Manuel Osorio Frías", dato: "2 · 203 puntos", posicionAnterior: null },
        { nombre: "Joel Eduardo Guerrero Soto", dato: "2 · 120 puntos", posicionAnterior: null },
        { nombre: "Anastasia Iamachkine Samarina", dato: "2 · 107 puntos", posicionAnterior: null },
        { nombre: "Andrea Ortiz", dato: "1 · 401 puntos", posicionAnterior: null },
        { nombre: "Adrian Ward Gorbitz", dato: "1 · 328 puntos", posicionAnterior: null },
        { nombre: "Marisol Vila Sosa", dato: "1 · 312 puntos", posicionAnterior: null },
        { nombre: "Carmen Amelia Blas Herrera", dato: "1 · 300 puntos", posicionAnterior: null },
        { nombre: "Mary Del Carmen Rodriguez Obregon", dato: "1 · 190 puntos", posicionAnterior: null },
        { nombre: "Carlos Fernando Parodi Manrique", dato: "1 · 152 puntos", posicionAnterior: null },
        { nombre: "Liz Magnolia Ranilla Condori", dato: "1 · 144 puntos", posicionAnterior: null },
        { nombre: "Dante Hugo Ramírez Tuesta", dato: "1 · 139 puntos", posicionAnterior: null }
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

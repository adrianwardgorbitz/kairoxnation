// ============================================================
// RANKING DEL PERIODO KAIROX NATION — ARCHIVO EDITABLE
// ============================================================
// Dos tablas lado a lado: Ventas del periodo (izquierda) y
// Afiliaciones del periodo (derecha). Top 20 cada una.
// Alcance: toda la organización.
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
// Tabla Pro 1-2-3 del periodo vigente, toda la organización.
// Validar SIEMPRE en Offix Indicadores >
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
      descripcion: "Top 30 de ventas del periodo.",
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
        { nombre: "Nilda Roxana Antonio Laura", dato: "763 QV", posicionAnterior: null },
        { nombre: "Jesus Roberto Cordova Guevara", dato: "757 QV", posicionAnterior: null },
        { nombre: "Alejandra Ulloa Peña", dato: "754 QV", posicionAnterior: null },
        { nombre: "Abel Barzola Osorio", dato: "750 QV", posicionAnterior: null },
        { nombre: "Luz Beatriz Caqui Inga", dato: "730 QV", posicionAnterior: null },
        { nombre: "Juan Humberto Quispe Giovannetti Eirl", dato: "720 QV", posicionAnterior: null },
        { nombre: "Socorro Margarita Llanos Roncal", dato: "720 QV", posicionAnterior: null },
        { nombre: "Andrea Ortiz", dato: "715 QV", posicionAnterior: null },
        { nombre: "Oscar Hugo Mori Celiz", dato: "705 QV", posicionAnterior: null },
        { nombre: "William Cconohuilca Rocca", dato: "696 QV", posicionAnterior: null },
        { nombre: "Claudia Andrade Amado", dato: "694 QV", posicionAnterior: null }
      ]
    },
    {
      id: "afiliaciones",
      titulo: "Afiliaciones del periodo",
      descripcion: "Top 20 de afiliaciones del periodo.",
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
      descripcion: "Los Pro 1 del periodo.",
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
        { nombre: "Ylania Del Carmen Sandoval Rojas" },
        { nombre: "Olga Guerrero Flores" },
        { nombre: "Jorge Yussepy Medrano Alarcon" },
        { nombre: "Jesus Roberto Cordova Guevara" },
        { nombre: "Alejandra Ulloa Peña" },
        { nombre: "Abel Barzola Osorio" },
        { nombre: "Juan Humberto Quispe Giovannetti Eirl" },
        { nombre: "William Cconohuilca Rocca" },
        { nombre: "Claudia Andrade Amado" },
        { nombre: "Leandro Gustavo Bojórquez Maguiña" },
        { nombre: "Nery Lopez Martinez" },
        { nombre: "Noemi Maribel Galbo Robles" },
        { nombre: "Luz Beatriz Caqui Inga" },
        { nombre: "Sandra Isabel Valdiglesia Montesinos" },
        { nombre: "Karen Yohani Gálvez Burga" },
        { nombre: "Jackelin Susan Milla Neponoceno" },
        { nombre: "Jossue Rudy Borja Mallma" },
        { nombre: "Jean Carlos Flores De La Cruz" },
        { nombre: "Carlos Cayo San Martin Pinedo" },
        { nombre: "Karola Viviana Vasquez Flores" },
        { nombre: "Carmen Amelia Blas Herrera" },
        { nombre: "Rafit Neri Rojas Villafuerte" },
        { nombre: "Steven William Santos Medina" },
        { nombre: "Audina Ramos León" },
        { nombre: "Oscar Hugo Mori Celiz" },
        { nombre: "Moises Huancas Chinchay" },
        { nombre: "Elvira Vasquez Colunche" },
        { nombre: "James Alemberth Quijano Quiroz" },
        { nombre: "Ida Espinoza Santiago" },
        { nombre: "Ana Mabel Cieza Castro" },
        { nombre: "Clara Rosales Porras" },
        { nombre: "Liseth Fiorela Huillca Nina" },
        { nombre: "Maribel Portocarrero López" },
        { nombre: "Nilda Roxana Antonio Laura" },
        { nombre: "Beatriz Delia Mera Piscoya" },
        { nombre: "Maria Esther Rodríguez Ramos" },
        { nombre: "Esther Maria Huamani Siviriche" },
        { nombre: "Alexandra Valencia Cruz" },
        { nombre: "Aurora Victoria Diaz Torres" },
        { nombre: "Emma Ines Boyer Valles" },
        { nombre: "María Angeles Sánchez Figueroa" },
        { nombre: "Maria Felicita Ticlla Vasquez De Huaman" },
        { nombre: "Liz Blanca Gonzáles Inga" },
        { nombre: "Claudia Lucia Valdez Aucca" },
        { nombre: "Damaris Raisel Ramos Mamani" },
        { nombre: "Leydi Yessica Flores Maravi" },
        { nombre: "Jose Luis Cruzado Chalan" },
        { nombre: "Christian Junior Zarate Obregon" },
        { nombre: "Ana Petronila Gutierrez Perez" },
        { nombre: "Daniel Jesus Trigos Alvarez" },
        { nombre: "Rosa Maria Ancaypuro Pezo" },
        { nombre: "Rosa Luz Moreno Puell" },
        { nombre: "Romel Rolly Tolentino Castillo" },
        { nombre: "Omar Andres Huaman Aparicio" },
        { nombre: "Edson Aaron Polo Del Mazo" },
        { nombre: "Yahaira Nicole Gonzales Zarate" },
        { nombre: "Silvia Patricia Nole Granda" },
        { nombre: "Yirca Katherine Camargo Celestino" },
        { nombre: "Gloria Zamora Cabanillas" },
        { nombre: "Sergio Hernández Noriega" },
        { nombre: "Luis Alberto García Camones" },
        { nombre: "Maria Virginia Pacheco Helguero" },
        { nombre: "Juan Carlos Huaman Ticlla" },
        { nombre: "Adocinda Quiroz De Quijano" },
        { nombre: "Khristell Saavedra Reategui" },
        { nombre: "Lusbet Caman Vega" },
        { nombre: "Amanda Ruiz Sacha" },
        { nombre: "Yanina Alba Velasquez" },
        { nombre: "Erika Mabel De Los Santos Paz" },
        { nombre: "Aryheri Vilma Garcia Callan" },
        { nombre: "Lizbeth Marilu Torres Yupanqui" },
        { nombre: "Jaqueline Amelia Cabrera Torres" },
        { nombre: "Darwin Mijahuanca Quintos" },
        { nombre: "Karen Katherine Valles Piña E.I.R.L." },
        { nombre: "Christian Rojas Calderon" },
        { nombre: "Karla Briggithe Figueroa Figueroa" },
        { nombre: "Freni Arones Huaman" },
        { nombre: "Brizeth Marfory Huarmiyuri Arones" },
        { nombre: "Mary Del Carmen Rodriguez Obregon" },
        { nombre: "Luz Maribel Villegas Mera" },
        { nombre: "Diocelina Magleny Alejo Lopez" },
        { nombre: "Eduwin Caruajulca Villoslada" },
        { nombre: "Mayda Luz Ore Borda" },
        { nombre: "Cally Yesenia Carbajal Huamani" },
        { nombre: "Alicia Raquel Carrion Robles" },
        { nombre: "Elodia Valqui Villegas" },
        { nombre: "Yulisa Alicia Rojas Gonzales" },
        { nombre: "Maria Mercedes Correa Peña" },
        { nombre: "Elba Liz Alegre Cerna" },
        { nombre: "Kelly Melisa Ramirez Lozano" },
        { nombre: "Betty Roxana Pacotaype Rayme" },
        { nombre: "Janet Esmeralda Goñez Depaz" },
        { nombre: "Walter Jara Condori" },
        { nombre: "Liset Violeta Cruz López" },
        { nombre: "Luis Marcial Landa Loo" },
        { nombre: "Eugenia Edith Maguiña Soto" },
        { nombre: "Ricardo Cristian Muñoz Carrillo" },
        { nombre: "Melly Mercedes Cacha Maguiña" },
        { nombre: "Sonia Najarro Vicente" },
        { nombre: "Iris Marilyn Guerrero Lopez" },
        { nombre: "Maria Yanet Del Aguila Zelada" },
        { nombre: "Mariselly Noahly Jimeno Suélperes" },
        { nombre: "Mirtha Katerine Hidalgo Lama" },
        { nombre: "William Kevin Oscuvilca Basilio" },
        { nombre: "Luisa Galvez Guillen" },
        { nombre: "Roxana Yamillet Acevedo Ramos" },
        { nombre: "Yamila Marcelita Castillo Saenz" },
        { nombre: "Cesar Rodolfo Leyva Izquierdo" },
        { nombre: "Elias Huancas Salvador" },
        { nombre: "Kellizabeth Labajos Vasquez" },
        { nombre: "Susan Lizbeth Chavez Terrones" },
        { nombre: "Marisol Vila Sosa" },
        { nombre: "Jeampier Cristopher Farromeque Ramirez" },
        { nombre: "Juana Luz Enrique Ruiz" },
        { nombre: "Erica Rodriguez" },
        { nombre: "Gladis Simona Sanchez Sanchez" },
        { nombre: "Sheyla Liz Giraldo Mendoza" },
        { nombre: "Mayli Tavara Chapilliquen" },
        { nombre: "Alina Rosy Sulca Quispe" },
        { nombre: "María Eugenia Yáñez Lavarte" },
        { nombre: "Nisela Flor Ita Zambrano" },
        { nombre: "Marioly Martha Cárdenas Escalante" },
        { nombre: "Juana Leydi Saavedra Cosi" },
        { nombre: "Elvira Maria Camacho Rodriguez" },
        { nombre: "Mily Cubas Menor" },
        { nombre: "Yumberlis Karina Parraga Castillo" },
        { nombre: "Janet Alicia Moreno Chiroque" },
        { nombre: "Gloria Galvez Guillen" },
        { nombre: "Karito Chistama Reyes" },
        { nombre: "Melina Garate Guevara" },
        { nombre: "Joselito Antonio Saravia Saravia" },
        { nombre: "Teofila Juana Gutierrez Suyo" },
        { nombre: "Roberto Carlos Mirianda Horna" },
        { nombre: "Joel Bañico Huarcaya" },
        { nombre: "Alvaro Cesar Aniceto Granda" },
        { nombre: "Carla Elizabeth Herrera Cabanillas" },
        { nombre: "Jhonny Danilo Cacha Maguiña" },
        { nombre: "Presila Huaman Rodriguez" },
        { nombre: "María Elena Martinez Castro" },
        { nombre: "Eva Maria Pajuelo Medina" },
        { nombre: "Sergio Luis Ramos Quiroz" },
        { nombre: "Yalud Esperanza Moreno Chiroque" },
        { nombre: "Edgar Carlos Chuquilin Silva Eirl" },
        { nombre: "Milagros Del Carmen Linares Flores" },
        { nombre: "Juditza Maria Coronado Urbina" },
        { nombre: "Susy Mamani Huaypar" },
        { nombre: "Juan Carlos Chipana Quispe" },
        { nombre: "Marcia Fiorella Vasquez Goñe" },
        { nombre: "Ebeling Vila Rojas Alcedo" },
        { nombre: "Mila Aburto Carbajal" },
        { nombre: "Soledad Consuelo Velasquez Calvo" },
        { nombre: "Yakelin Valerio Cotrina" },
        { nombre: "Armando Fredy Depaz Dextre" },
        { nombre: "Sebastian Fredy Depaz Coral" },
        { nombre: "Rosa Aide Coral Jamanca" },
        { nombre: "Percy Jose Garcia Ore" },
        { nombre: "Yosmeri Azucena Meza Bazan Eirl" },
        { nombre: "Zully Patricia Abensur Espinoza" },
        { nombre: "Elsa Beatriz Culli Quito" },
        { nombre: "Cristina Rosa Lazo Cardenas" },
        { nombre: "Ruth Estefanny Farromeque Tamara" },
        { nombre: "Dante Hugo Ramírez Tuesta" },
        { nombre: "Eresbith Campos Piundo" },
        { nombre: "Shantal Jhocelyne Navarro Altamirano" },
        { nombre: "Nancy Bridalina Santa Cruz Sanchez" },
        { nombre: "Victoria Valentina Ruiz Navarro" },
        { nombre: "Rosario Leonor Isuiza Romero" },
        { nombre: "Yulay Paredes Arce" },
        { nombre: "Thais Robles Tucno" },
        { nombre: "Pio Max Alberto Carrillo Cuba" }
      ]
    },
    {
      id: "pro2",
      titulo: "Pro 2",
      descripcion: "Los Pro 2 del periodo.",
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
      descripcion: "Los Pro 3 del periodo.",
      personas: [],
      vacioTitulo: "Aún sin Pro 3",
      vacioTexto: ""
    }
  ],

  // Top de ingresos: SOLO posición y nombre, sin importes. Se actualiza cada semana.
  // No se publica mientras "personas" esté vacío.
  // { id: "ingresos", titulo: "Top de ingresos", personas: [ { nombre: "Nombre Apellido", posicion: 1 } ] }
  // Opcionales: periodo y anio (puede ir un periodo por detras tras un cierre) y actualizado.
  ingresos: {
    id: "ingresos",
    titulo: "Top de ingresos",
    periodo: "Periodo 12-2026",
    anio: 2026,
    actualizado: "31 dic 2026",
    personas: [
      { nombre: "Alberto Carlos Medina Caballero", posicion: 1 },
      { nombre: "Kevin Jasmany Meza Barrientos", posicion: 2 },
      { nombre: "Samir Hernan Villanueva Ramos", posicion: 3 },
      { nombre: "Changemaker E.I.R.L.", posicion: 4 },
      { nombre: "Adrian Ward Gorbitz", posicion: 5 },
      { nombre: "Sarais Flores Vasquez", posicion: 6 },
      { nombre: "Freddy Pinedo Vasquez", posicion: 7 },
      { nombre: "STL Network EIRL", posicion: 8 },
      { nombre: "Cesar Augusto Castro Rivas", posicion: 9 },
      { nombre: "Karina Margot Guerrero Rodriguez", posicion: 10 },
      { nombre: "Heiddy Pinedo Vasquez", posicion: 11 },
      { nombre: "Javier Herencia Zegarra", posicion: 12 },
      { nombre: "Carlos Cayo San Martin Pinedo", posicion: 13 },
      { nombre: "Bryan Roberth Bojorquez Maguiña", posicion: 14 },
      { nombre: "Jhony Mejia Janampa", posicion: 15 },
      { nombre: "Jesús Armando Depaz Coral", posicion: 16 },
      { nombre: "María Angeles Sánchez Figueroa", posicion: 17 },
      { nombre: "Edith Angélica Bojórquez Maguiña", posicion: 18 },
      { nombre: "María Luisa Delgado Sequeiros", posicion: 19 },
      { nombre: "Jeampier Cristopher Farromeque Ramirez", posicion: 20 }
    ]
  }
};

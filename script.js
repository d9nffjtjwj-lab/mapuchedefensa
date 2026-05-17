const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const cultureItems = [
  {
    id: "mapudungun",
    label: "Lengua",
    title: "Mapudungun",
    body: "Lengua mapuche y archivo vivo de una relación con el territorio. Nombrar ríos, plantas, parentescos y lugares es también conservar memoria.",
    details: [
      "Transmite historias familiares, conocimientos ecológicos y formas de orientación territorial.",
      "Su debilitamiento se relaciona con escolarización castellanizante, migración y discriminación.",
      "Su revitalización es una práctica de continuidad cultural."
    ]
  },
  {
    id: "lof",
    label: "Organización",
    title: "Lof, lonko y comunidad",
    body: "El lof organiza parentesco, territorio y decisión colectiva. El lonko cumple un papel político y comunitario, no simplemente administrativo.",
    details: [
      "La comunidad se define por vínculos familiares, memoria y uso territorial.",
      "La tierra no se entiende únicamente como propiedad individual.",
      "La pérdida de territorio fragmenta autoridad, economía y transmisión cultural."
    ]
  },
  {
    id: "machi",
    label: "Espiritualidad",
    title: "Machi, rehue y salud",
    body: "La machi es autoridad espiritual y sanadora. El rehue expresa un centro ceremonial que vincula cuerpo, comunidad y fuerzas del entorno.",
    details: [
      "La salud se comprende como equilibrio entre persona, comunidad y territorio.",
      "El lawen, o medicina, depende de biodiversidad y bosque nativo.",
      "La destrucción ambiental puede ser también una agresión espiritual."
    ]
  },
  {
    id: "ngen",
    label: "Naturaleza",
    title: "Ngen e itrofill mogen",
    body: "Los ngen son fuerzas o dueños espirituales de lugares naturales. Itrofill mogen expresa la diversidad de formas de vida.",
    details: [
      "Ríos, cerros, bosques y animales existen en relación.",
      "El monocultivo reduce diversidad biológica y empobrece relaciones culturales.",
      "Defender el bosque nativo es defender una forma de vivir."
    ]
  },
  {
    id: "nguillatun",
    label: "Ceremonia",
    title: "Nguillatún",
    body: "Ceremonia de rogativa, agradecimiento y cohesión comunitaria. Reúne palabra, alimento, danza, memoria y territorio.",
    details: [
      "La ceremonia reafirma vínculos entre generaciones.",
      "El territorio participa de la vida espiritual, no es solo escenario.",
      "La continuidad ceremonial exige caminos, agua, espacios y comunidad."
    ]
  }
];

const visualSources = {
  protest: "https://commons.wikimedia.org/wiki/Special:FilePath/Protestas%20Santiago%20Camilo%20Catrillanca%202018-11-15.jpg?width=1800",
  flag: "https://commons.wikimedia.org/wiki/Special:FilePath/Causa%20mapuche.jpg?width=1800",
  machi: "https://commons.wikimedia.org/wiki/Special:FilePath/Mapuche%20Machis.jpg?width=1600",
  machiCare: "https://commons.wikimedia.org/wiki/Special:FilePath/Mapuche%20medicine%20women%20treating%20a%20patient.jpg?width=1600",
  historicMapuche: "https://commons.wikimedia.org/wiki/Special:FilePath/Hombre%20%26%20mujer%20Mapuche.jpg?width=1500",
  junta: "https://commons.wikimedia.org/wiki/Special:FilePath/Junta%20de%20Gobierno%20de%20Chile%20-%201973.JPG?width=1700",
  araucaria: "https://commons.wikimedia.org/wiki/Special:FilePath/Araucarias%20en%20Sierra%20Nevada.jpg?width=1800",
  eucalyptus: "https://commons.wikimedia.org/wiki/Special:FilePath/Quinchao%20%E2%80%93%20plantaci%C3%B3n%20de%20eucaliptos%20cerca%20la%20carretera%20W-589%2C%202019.jpg?width=1800",
  memory: "https://commons.wikimedia.org/wiki/Special:FilePath/Somos%20mapuche.jpg?width=1600"
};

const timelineEvents = [
  {
    id: "precolonial",
    date: "Antes del siglo XVI",
    title: "Sociedad mapuche precolonial",
    bg: "linear-gradient(135deg,#1c6f61,#04112b)",
    image: visualSources.araucaria,
    summary: "Organización territorial y comunitaria anterior a la colonización.",
    context: "Las sociedades mapuche habitaban el Wallmapu mediante redes de lof, autoridades locales, prácticas agrícolas, recolección, movilidad y vínculos espirituales con ríos, bosques y montañas.",
    actors: "Lof, lonko, machi, familias, redes territoriales.",
    consequences: "Se consolida una memoria territorial donde identidad, autonomía y naturaleza son inseparables."
  },
  {
    id: "colonizacion",
    date: "Siglos XVI-XVII",
    title: "Colonización española y resistencia",
    bg: "linear-gradient(135deg,#d0574c,#04112b)",
    image: visualSources.historicMapuche,
    summary: "La frontera del Biobío y la resistencia prolongada.",
    context: "La conquista española encontró resistencia militar, política y diplomática. Durante siglos, el territorio mapuche sostuvo grados importantes de autonomía frente al poder colonial.",
    actors: "Comunidades mapuche, autoridades coloniales, parlamentos fronterizos.",
    consequences: "La resistencia se convierte en memoria política y en referencia central de dignidad histórica."
  },
  {
    id: "estado",
    date: "1810-1826",
    title: "Independencia y Estado nacional",
    bg: "linear-gradient(135deg,#005eb8,#04112b)",
    image: visualSources.historicMapuche,
    summary: "Los nuevos Estados reinterpretan la autonomía mapuche.",
    context: "Tras la independencia, Chile y Argentina proyectan soberanía sobre territorios indígenas. La autonomía mapuche empieza a ser vista como problema de integración nacional.",
    actors: "Estados chileno y argentino, comunidades mapuche.",
    consequences: "La frontera deja de ser negociación colonial y se transforma en objetivo de ocupación republicana."
  },
  {
    id: "pacificacion",
    date: "1861-1883",
    title: "Pacificación de la Araucanía",
    bg: "linear-gradient(135deg,#111827,#d0574c)",
    image: visualSources.historicMapuche,
    summary: "Ocupación militar, reducciones y despojo.",
    context: "La campaña militar chilena ocupó territorios mapuche. El resumen ejecutivo menciona quema de viviendas, destrucción de subsistencia y posterior entrega de tierras a colonos.",
    actors: "Ejército chileno, Estado, Cornelio Saavedra, Gregorio Urrutia, comunidades mapuche.",
    consequences: "Pérdida de autonomía, reducciones, Títulos de Merced y despojo de más del 90% de tierras ancestrales según el documento consultado."
  },
  {
    id: "radicacion",
    date: "1866-1920",
    title: "Radicación y reducciones",
    bg: "linear-gradient(135deg,#d79a4a,#063721)",
    image: visualSources.historicMapuche,
    summary: "La ley convierte territorio comunitario en propiedad reducida.",
    context: "Las tierras no reconocidas como ocupación continua fueron tratadas como baldías del Estado. Las familias quedaron confinadas a reducciones pequeñas.",
    actors: "Estado chileno, colonos, comunidades mapuche.",
    consequences: "Fragmentación territorial y origen jurídico de muchas demandas de restitución."
  },
  {
    id: "dictadura",
    date: "1973-1990",
    title: "Dictadura de Pinochet",
    bg: "linear-gradient(135deg,#020715,#005eb8)",
    image: visualSources.junta,
    summary: "Contrarreforma agraria, privatización y represión.",
    context: "Tras el golpe de 1973, la dictadura debilitó organizaciones sociales, favoreció privatizaciones y aplicó marcos de seguridad contra activistas y dirigentes.",
    actors: "Augusto Pinochet, gobierno militar, CONAF, empresas privatizadas, comunidades.",
    consequences: "Se sientan bases del modelo forestal intensivo y de la respuesta punitiva a la protesta."
  },
  {
    id: "dl701",
    date: "1974",
    title: "Ley forestal de 1974: Decreto Ley 701",
    bg: "linear-gradient(135deg,#063721,#7b421f)",
    image: visualSources.eucalyptus,
    summary: "Subsidios masivos para pino y eucalipto.",
    context: "El DL701 de Fomento Forestal entregó bonificaciones y exenciones para plantaciones. El resumen destaca subsidios de hasta 75% de costos y beneficio concentrado en grandes plantadores.",
    actors: "Estado, Ministerio de Agricultura, CONAF, Arauco, CMPC, Masisa.",
    consequences: "Expansión de monocultivos, concentración de tierra, presión sobre agua, suelo, biodiversidad y prácticas culturales."
  },
  {
    id: "derechos",
    date: "1993-2014",
    title: "Reconocimiento parcial y condena internacional",
    bg: "linear-gradient(135deg,#005eb8,#1c6f61)",
    image: visualSources.flag,
    summary: "Ley Indígena, Convenio 169 y límites del debido proceso.",
    context: "La Ley Indígena crea instituciones como CONADI, pero la restitución estructural sigue limitada. Organismos internacionales cuestionan la aplicación de leyes antiterroristas a causas mapuche.",
    actors: "Estado, CONADI, OIT, Corte Interamericana, organizaciones de derechos humanos.",
    consequences: "Reconocimiento incompleto, críticas al sistema judicial y presión internacional por garantías."
  },
  {
    id: "presente",
    date: "2018-hoy",
    title: "Presente: seguridad, restitución y memoria",
    bg: "linear-gradient(135deg,#04112b,#d0574c)",
    image: visualSources.protest,
    summary: "Estados de excepción, muerte de Catrillanca y debate público.",
    context: "La muerte de Camilo Catrillanca, los estados de excepción en la Macrozona Sur y promesas de restitución muestran un conflicto aún abierto.",
    actors: "Gobiernos democráticos posteriores, Gabriel Boric, comunidades, forestales, fuerzas de seguridad, opinión pública.",
    consequences: "La salida exige verdad histórica, restitución territorial, restauración ambiental y garantías contra la criminalización."
  }
];

const territoryData = {
  wallmapu: {
    label: "Wallmapu / Gulumapu",
    title: "Territorio histórico mapuche en el Chile centro-sur",
    text: "Wallmapu designa el territorio histórico mapuche a ambos lados de la cordillera. En Chile, el Gulumapu se asocia especialmente con el eje Biobío, La Araucanía, Los Ríos y Los Lagos, aunque hoy la población mapuche también vive en ciudades como Santiago.",
    points: ["territorio histórico, no frontera administrativa", "relación entre identidad, agua, bosque y memoria", "espacio atravesado por reducciones, títulos, predios y demandas de restitución"]
  },
  biobio: {
    label: "Biobío",
    title: "Frontera histórica y memoria de autonomía",
    text: "El río Biobío fue durante siglos una frontera política y simbólica entre el mundo colonial y el territorio mapuche autónomo. En la actualidad, Biobío conecta memoria histórica, industria forestal, comunidades lafkenche y conflictos por predios.",
    points: ["frontera colonial reconocida en parlamentos", "provincia de Arauco como zona de conflicto forestal", "relación entre costa, río y comunidades"]
  },
  araucania: {
    label: "La Araucanía",
    title: "Centro simbólico del conflicto contemporáneo",
    text: "La Araucanía concentra la memoria de la ocupación militar chilena de 1861-1883, la política de reducciones y una parte central del conflicto contemporáneo entre restitución territorial, seguridad pública y modelo forestal.",
    points: ["ocupación militar y Títulos de Merced", "alta presencia de comunidades reconocidas", "procesos judiciales, compra de tierras y estados de excepción"]
  },
  rios: {
    label: "Los Ríos / Los Lagos",
    title: "Bosque nativo, agua y continuidad cultural",
    text: "Hacia el sur, identidades mapuche huilliche vinculan bosque nativo, humedales, bordes lacustres, Chiloé y memoria territorial. La defensa del agua y de especies nativas es parte de la continuidad cultural.",
    points: ["territorios huilliche y lafkenche", "bosque nativo, humedales y borde costero", "restauración comunitaria y defensa del agua"]
  },
  forestal: {
    label: "Expansión forestal",
    title: "Pino y eucalipto como paisaje económico",
    text: "El modelo forestal chileno creció con incentivos estatales, especialmente desde el Decreto Ley 701 de 1974. En territorios reclamados por comunidades mapuche, las plantaciones pueden significar pérdida de bosque nativo, presión hídrica y cercamiento de comunidades.",
    points: ["subsidios a plantaciones de especies exóticas", "concentración en grandes empresas como Arauco, CMPC y Masisa", "impactos sobre agua, biodiversidad, lawen y prácticas ceremoniales"]
  }
};

const actorNodes = [
  { id: "forestales", label: "Empresas forestales", name: "Empresas forestales", icon: "F", group: "empresa", x: 50, y: 8, color: "#1c6f61", role: "Sector económico que explota plantaciones, celulosa, madera y exportación.", impact: "Presiona territorios por propiedad legal, rentabilidad y continuidad productiva.", details: ["Arauco, CMPC y Masisa aparecen como actores centrales del resumen ejecutivo.", "El modelo se apoya en plantaciones homogéneas de pino y eucalipto.", "El poder económico del sector influye en políticas públicas, empleo local y opinión pública."] },
  { id: "arauco", label: "Forestal Arauco", name: "Forestal Arauco (Grupo Angelini)", icon: "A", group: "empresa", x: 21, y: 18, color: "#1c6f61", role: "Una de las principales forestales chilenas, vinculada al Grupo Angelini/Copec.", impact: "Su escala territorial la vuelve actor central del conflicto entre propiedad empresarial y memoria comunitaria.", details: ["El resumen ejecutivo cita alrededor de 639.000 ha de plantaciones en 2022.", "Ha estado asociada a grandes superficies forestales y cadenas de exportación.", "Sus predios aparecen en debates sobre restitución, venta de tierras e inversión global."] },
  { id: "cmpc", label: "CMPC", name: "CMPC / Forestal Mininco (Grupo Matte)", icon: "C", group: "empresa", x: 50, y: 21, color: "#1c6f61", role: "Conglomerado forestal y papelero del Grupo Matte.", impact: "Representa concentración económica, plantaciones y disputas por predios reclamados.", details: ["El documento la presenta como segundo gran actor del sector.", "Su filial Forestal Mininco aparece en numerosos conflictos territoriales.", "Concentra producción papelera, plantaciones y poder de negociación."] },
  { id: "masisa", label: "Masisa", name: "Masisa", icon: "M", group: "empresa", x: 78, y: 18, color: "#1c6f61", role: "Empresa ligada a tableros, madera y plantaciones.", impact: "Muestra la dimensión corporativa y transnacional del modelo forestal.", details: ["El resumen menciona unas 48.600 ha de plantaciones dentro de una superficie forestal mayor.", "Su presencia muestra que el conflicto no depende de una sola empresa.", "Conecta producción local, capital privado y demanda internacional de madera."] },
  { id: "territorio", label: "Territorios mapuches", name: "Territorios mapuches / Wallmapu", icon: "T", group: "territorio", x: 50, y: 35, color: "#d79a4a", role: "Espacio histórico, cultural, espiritual y político del pueblo mapuche.", impact: "Recibe presiones por monocultivos, militarización, reducción y disputa jurídica.", details: ["No es solo superficie productiva.", "Contiene cementerios, rutas, agua, lawen, bosque y memoria.", "Su degradación impacta identidad y autonomía."] },
  { id: "pueblo", label: "Pueblo Mapuche", name: "Pueblo Mapuche", icon: "P", group: "mapuche", x: 50, y: 53, color: "#005eb8", role: "Sujeto histórico colectivo con demandas de restitución, autonomía y respeto cultural.", impact: "Articula resistencia, movilización, memoria, denuncia y proyectos de vida comunitaria.", details: ["Incluye posiciones diversas frente al modelo forestal.", "No es un actor homogéneo.", "Su memoria territorial sostiene demandas actuales."] },
  { id: "lof", label: "Comunidades (lof)", name: "Comunidades mapuche (lof)", icon: "L", group: "mapuche", x: 22, y: 62, color: "#005eb8", role: "Comunidades familiares y territoriales.", impact: "Sostienen memoria oral, recuperaciones, ceremonias y defensa cotidiana del territorio.", details: ["El resumen cita miles de comunidades registradas en el sur de Chile.", "El lof vincula familia, tierra, cementerios, agua, caminos y autoridad.", "Su fragmentación debilita economía local, transmisión cultural y continuidad ceremonial."] },
  { id: "lonko", label: "Lonko", name: "Lonko", icon: "Lo", group: "mapuche", x: 38, y: 68, color: "#005eb8", role: "Autoridad política y comunitaria.", impact: "Orienta decisiones, representa memoria territorial y articula demandas.", details: ["No equivale a un cargo administrativo occidental.", "Su legitimidad se construye en la comunidad.", "Puede mediar, movilizar o negociar."] },
  { id: "machi", label: "Machi", name: "Machi", icon: "Ma", group: "mapuche", x: 62, y: 68, color: "#005eb8", role: "Autoridad espiritual y sanadora.", impact: "Visibiliza que el daño ambiental también afecta salud, espiritualidad y lawen.", details: ["Su práctica depende de plantas, agua y equilibrio territorial.", "El rehue expresa una relación sagrada con el espacio.", "La pérdida de biodiversidad afecta prácticas medicinales."] },
  { id: "cam", label: "CAM", name: "Coordinadora Arauco-Malleco (CAM)", icon: "R", group: "mapuche", x: 78, y: 62, color: "#005eb8", role: "Organización mapuche asociada a recuperación territorial y resistencia directa.", impact: "Su presencia intensifica el debate entre reivindicación, sabotaje, seguridad y criminalización.", details: ["No representa a todo el pueblo mapuche.", "Es central en la narrativa mediática del conflicto.", "El Estado suele leer estas acciones desde seguridad."] },
  { id: "consejo", label: "Consejo Tierras", name: "Consejo de Todas las Tierras", icon: "CT", group: "mapuche", x: 14, y: 49, color: "#005eb8", role: "Organización mapuche con orientación política, jurídica y diplomática.", impact: "Ha formulado demandas de reconocimiento, territorio y participación.", details: ["Vinculada a estrategias legales y políticas.", "Ayuda a internacionalizar demandas.", "Contrasta con lecturas puramente policiales del conflicto."] },
  { id: "estado", label: "Estado chileno", name: "Estado chileno", icon: "E", group: "estado", x: 50, y: 80, color: "#d79a4a", role: "Actor institucional que define leyes, seguridad, subsidios y política indígena.", impact: "Puede reconocer derechos, financiar forestación, reprimir protesta o abrir procesos de restitución.", details: ["Su papel histórico incluye ocupación, reducción y reconocimiento parcial.", "Sostiene CONADI, tribunales y fuerzas públicas.", "Su legitimidad depende de reparación y garantías."] },
  { id: "agricultura", label: "Min. Agricultura", name: "Ministerio de Agricultura", icon: "Ag", group: "estado", x: 24, y: 84, color: "#d79a4a", role: "Área estatal vinculada a política forestal y productiva.", impact: "Participa en el diseño de incentivos, regulación y continuidad del modelo forestal.", details: ["Conecta desarrollo económico y manejo forestal.", "Su enfoque puede priorizar productividad sobre reparación.", "Influye en leyes de fomento."] },
  { id: "conaf", label: "CONAF", name: "CONAF", icon: "Co", group: "estado", x: 37, y: 91, color: "#d79a4a", role: "Corporación Nacional Forestal, clave en fomento forestal y regulación.", impact: "El resumen la vincula con facultades y políticas forestales desde la dictadura.", details: ["Implementa programas forestales y marcos de manejo.", "Históricamente conectada al Decreto Ley 701.", "Su acción puede orientar el equilibrio entre plantaciones, restauración y bosque nativo."] },
  { id: "seguridad", label: "Fuerzas seguridad", name: "Fuerzas de seguridad / policía / ejército", icon: "S", group: "estado", x: 63, y: 91, color: "#d79a4a", role: "Carabineros, policía, ejército y dispositivos de control territorial.", impact: "Su intervención puede producir represión, vigilancia, allanamientos y estados de excepción.", details: ["La militarización marca la Macrozona Sur.", "Organismos de derechos humanos cuestionan abusos.", "La seguridad puede desplazar el debate histórico."] },
  { id: "pinochet", label: "Pinochet", name: "Augusto Pinochet", icon: "Pi", group: "politica", x: 76, y: 84, color: "#d0574c", role: "Dictador chileno entre 1973 y 1990.", impact: "Bajo su régimen se consolidan privatizaciones, contrarreforma agraria y DL701.", details: ["Figura clave para entender el giro forestal.", "Su dictadura reprimió organizaciones sociales.", "El modelo productivo actual tiene raíces en ese periodo."] },
  { id: "democraticos", label: "Gobiernos democráticos", name: "Gobiernos democráticos posteriores", icon: "G", group: "politica", x: 87, y: 73, color: "#d0574c", role: "Gobiernos desde la transición hasta la actualidad.", impact: "Combinaron reconocimiento parcial, compra de tierras, seguridad, diálogo limitado y estados de excepción.", details: ["Crean instituciones como CONADI.", "Mantienen tensiones entre derechos y orden público.", "No resuelven completamente restitución y autonomía."] },
  { id: "boric", label: "Gabriel Boric", name: "Gabriel Boric", icon: "B", group: "politica", x: 90, y: 88, color: "#d0574c", role: "Presidente contemporáneo mencionado por promesas de restitución y contexto actual.", impact: "Representa el debate contemporáneo entre reparación, seguridad y gobernabilidad.", details: ["Ha reconocido la centralidad de la restitución.", "Su gobierno enfrenta presión pública y empresarial.", "El conflicto sigue abierto."] },
  { id: "opinion", label: "Opinión pública", name: "Opinión pública chilena", icon: "O", group: "externo", x: 50, y: 96, color: "#49bfe3", role: "Espacio de disputa simbólica entre solidaridad, miedo, indiferencia y apoyo estatal.", impact: "Los medios y discursos políticos pueden legitimar represión o abrir comprensión histórica.", details: ["El lenguaje 'terrorismo' o 'recuperación' cambia la lectura social.", "La opinión pública presiona políticas.", "Es un campo de memoria y poder."] },
  { id: "ong", label: "ONG DD. HH.", name: "ONG de derechos humanos", icon: "DD", group: "externo", x: 88, y: 43, color: "#49bfe3", role: "Organizaciones que documentan abusos y denuncian criminalización.", impact: "Convierten experiencias locales en evidencia pública e internacional.", details: ["Incluye informes de derechos humanos.", "Denuncian detenciones, allanamientos y uso de leyes antiterroristas.", "Presionan al Estado y a la opinión pública."] },
  { id: "internacionales", label: "Organismos internacionales", name: "Organismos internacionales", icon: "OI", group: "externo", x: 78, y: 34, color: "#49bfe3", role: "OIT, Corte Interamericana y sistemas internacionales de derechos.", impact: "Definen estándares de consulta, debido proceso, no discriminación y reparación.", details: ["El Convenio 169 exige consulta previa.", "La Corte Interamericana condenó a Chile en casos mapuche.", "Su presión limita el aislamiento del conflicto."] },
  { id: "inversores", label: "Inversores internacionales", name: "Inversores internacionales", icon: "$", group: "empresa", x: 12, y: 32, color: "#1c6f61", role: "Fondos y capitales que adquieren o financian activos forestales.", impact: "Internacionalizan propiedad, rentabilidad y dificultades para restitución.", details: ["El resumen menciona venta de tierras a fondos de inversión.", "Separan decisión financiera de memoria local.", "Conectan Wallmapu con mercados globales."] }
];

const connections = [
  ["forestales", "territorio", "impact"],
  ["arauco", "territorio", "impact"],
  ["cmpc", "territorio", "impact"],
  ["masisa", "territorio", "impact"],
  ["territorio", "pueblo", "impact"],
  ["pueblo", "estado", "conflict"],
  ["lof", "estado", "conflict"],
  ["cam", "seguridad", "conflict"],
  ["seguridad", "pueblo", "conflict"],
  ["estado", "forestales", "support"],
  ["agricultura", "forestales", "support"],
  ["conaf", "forestales", "support"],
  ["pinochet", "dl701", "support"],
  ["pinochet", "forestales", "support"],
  ["inversores", "forestales", "support"],
  ["ong", "estado", "external"],
  ["internacionales", "estado", "external"],
  ["ong", "opinion", "external"],
  ["internacionales", "opinion", "external"],
  ["opinion", "estado", "external"],
  ["consejo", "internacionales", "external"],
  ["democraticos", "estado", "support"],
  ["boric", "estado", "support"],
  ["estado", "opinion", "external"]
].filter(([from, to]) => actorNodes.some((node) => node.id === from) && actorNodes.some((node) => node.id === to));

const actorGroups = [
  {
    id: "mapuche",
    title: "Mundo mapuche",
    subtitle: "memoria, autoridad, comunidad y resistencia",
    icon: "M",
    color: "#005eb8",
    x: 18,
    y: 48,
    actors: ["pueblo", "lof", "lonko", "machi", "cam", "consejo"]
  },
  {
    id: "empresas",
    title: "Modelo forestal",
    subtitle: "propiedad, inversión, plantaciones y exportación",
    icon: "F",
    color: "#1c6f61",
    x: 82,
    y: 25,
    actors: ["forestales", "arauco", "cmpc", "masisa", "inversores"]
  },
  {
    id: "estado",
    title: "Estado y política",
    subtitle: "leyes, seguridad, subsidios y gobiernos",
    icon: "E",
    color: "#b93635",
    x: 78,
    y: 72,
    actors: ["estado", "agricultura", "conaf", "seguridad", "pinochet", "democraticos", "boric"]
  },
  {
    id: "externos",
    title: "Escena pública",
    subtitle: "derechos humanos, organismos y opinión pública",
    icon: "O",
    color: "#49bfe3",
    x: 28,
    y: 78,
    actors: ["ong", "internacionales", "opinion"]
  }
];

const actorNetworkLinks = [
  {
    id: "forestal-territorio",
    type: "impact",
    label: "monocultivo / agua / suelo",
    actors: ["forestales", "arauco", "cmpc", "masisa", "territorio"],
    clusters: ["empresas"],
    d: "M 820 170 C 705 190, 630 260, 520 338"
  },
  {
    id: "estado-forestales",
    type: "support",
    label: "subsidios / marco legal",
    actors: ["estado", "agricultura", "conaf", "pinochet", "forestales", "inversores"],
    clusters: ["estado", "empresas"],
    d: "M 760 500 C 900 420, 910 260, 815 184"
  },
  {
    id: "mapuche-territorio",
    type: "conflict",
    label: "restitución / despojo",
    actors: ["territorio", "pueblo", "lof", "cam", "consejo"],
    clusters: ["mapuche"],
    d: "M 455 342 C 330 310, 228 320, 168 360"
  },
  {
    id: "estado-mapuche",
    type: "conflict",
    label: "represión / criminalización",
    actors: ["estado", "seguridad", "pueblo", "lof", "cam"],
    clusters: ["estado", "mapuche"],
    d: "M 735 522 C 560 610, 335 590, 190 430"
  },
  {
    id: "denuncia",
    type: "external",
    label: "denuncia / presión internacional",
    actors: ["ong", "internacionales", "opinion", "consejo", "estado"],
    clusters: ["externos", "estado"],
    d: "M 318 548 C 450 640, 610 650, 750 545"
  },
  {
    id: "memoria-territorio",
    type: "impact",
    label: "territorio como memoria",
    actors: ["territorio", "machi", "lonko", "lof", "pueblo"],
    clusters: ["mapuche"],
    d: "M 445 374 C 340 430, 260 480, 190 510"
  }
];

const testimonies = [
  {
    quote: "La memoria no pide silencio absoluto: pide atención, contexto y respeto.",
    source: "Voz compuesta | memorial"
  },
  {
    quote: "Cuando el bosque nativo desaparece, también desaparecen palabras, medicinas y caminos antiguos.",
    source: "Voz compuesta | territorio"
  },
  {
    quote: "La justicia empieza cuando el conflicto deja de leerse solo como seguridad y vuelve a leerse como historia.",
    source: "Voz compuesta | derechos humanos"
  }
];

function setActive(buttons, active) {
  buttons.forEach((button) => button.classList.toggle("is-active", button === active));
}

function openSharedModal({ background, kicker, title, html }) {
  const modal = $("#timelineModal");
  const modalVisual = $("#modalVisual");
  const modalCopy = $("#modalCopy");
  const isImage = background && !background.startsWith("linear-gradient");

  modalVisual.style.setProperty(
    "--modal-bg",
    isImage ? `url("${background}")` : background || "linear-gradient(135deg,#005eb8,#04112b)"
  );
  modalCopy.innerHTML = `
    <p class="timeline-date">${kicker}</p>
    <h3 id="modalTitle">${title}</h3>
    ${html}
  `;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeSharedModal() {
  const modal = $("#timelineModal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function initModal() {
  $$("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", closeSharedModal);
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && $("#timelineModal").classList.contains("is-open")) closeSharedModal();
  });
}

function initHeader() {
  const header = $("[data-header]");
  const toggle = $(".menu-toggle");
  const nav = $("#site-nav");
  const links = $$(".site-nav a");

  function update() {
    header.classList.toggle("is-scrolled", window.scrollY > 16);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.documentElement.style.setProperty("--progress", `${max > 0 ? (window.scrollY / max) * 100 : 0}%`);
    let active = links[0];
    links.forEach((link) => {
      const section = $(link.getAttribute("href"));
      if (section && section.getBoundingClientRect().top < window.innerHeight * 0.4) active = link;
    });
    links.forEach((link) => link.classList.toggle("is-active", link === active));
  }

  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  items.forEach((item) => observer.observe(item));
}

function initCulture() {
  const stack = $("#cultureStack");
  const panel = $("#culturePanel");
  stack.innerHTML = cultureItems
    .map((item, index) => `
      <button class="culture-button ${index === 0 ? "is-active" : ""}" type="button" data-culture="${item.id}">
        <span>${item.label}</span>
        <strong>${item.title}</strong>
      </button>
    `)
    .join("");

  function show(id) {
    const item = cultureItems.find((entry) => entry.id === id) || cultureItems[0];
    setActive($$(".culture-button"), $(`[data-culture="${item.id}"]`));
    panel.innerHTML = `
      <p class="mini-label">${item.label}</p>
      <h3>${item.title}</h3>
      <p>${item.body}</p>
      <ul class="detail-list">${item.details.map((detail) => `<li>${detail}</li>`).join("")}</ul>
    `;
  }
  stack.addEventListener("click", (event) => {
    const button = event.target.closest("[data-culture]");
    if (button) show(button.dataset.culture);
  });
  show(cultureItems[0].id);
}

function initTimeline() {
  const container = $("#timelineCinema");

  container.innerHTML = timelineEvents
    .map((event) => `
      <button class="timeline-card" type="button" data-event="${event.id}" style="--bg:${event.bg};--card-img:url('${event.image || ""}')">
        <span>${event.date}</span>
        <strong>${event.title}</strong>
        <p>${event.summary}</p>
      </button>
    `)
    .join("");

  function openModal(id) {
    const event = timelineEvents.find((entry) => entry.id === id);
    if (!event) return;
    openSharedModal({
      background: event.image || event.bg,
      kicker: event.date,
      title: event.title,
      html: `
      <p>${event.context}</p>
      <dl>
        <div><dt>Actores implicados</dt><dd>${event.actors}</dd></div>
        <div><dt>Consecuencias</dt><dd>${event.consequences}</dd></div>
      </dl>
      `
    });
  }

  container.addEventListener("click", (event) => {
    const button = event.target.closest("[data-event]");
    if (button) openModal(button.dataset.event);
  });

}

function initTerritory() {
  const panel = $("#territoryPanel");
  const buttons = $$(".map-hotspot");
  function show(zone) {
    const data = territoryData[zone] || territoryData.wallmapu;
    setActive(buttons, $(`[data-zone="${zone}"]`));
    panel.innerHTML = `
      <p class="mini-label">${data.label}</p>
      <h3>${data.title}</h3>
      <p>${data.text}</p>
      <ul class="detail-list">${data.points.map((point) => `<li>${point}</li>`).join("")}</ul>
    `;
  }
  buttons.forEach((button) => button.addEventListener("click", () => show(button.dataset.zone)));
  show("wallmapu");
}

function initActors() {
  const nodeWrap = $("#actorNodes");
  const lineWrap = $("#connectionLines");
  const panel = $("#actorPanel");

  const groupMarkup = actorGroups
    .map((group) => {
      const chips = group.actors
        .map((id) => actorNodes.find((actor) => actor.id === id))
        .filter(Boolean)
        .map((actor) => `
          <button class="actor-chip" type="button" data-actor="${actor.id}" style="--node-color:${actor.color}">
            <span>${actor.icon}</span>${actor.label}
          </button>
        `)
        .join("");

      return `
        <section class="actor-orbit-node" data-cluster="${group.id}" style="--cluster-color:${group.color};--x:${group.x}%;--y:${group.y}%">
          <button class="actor-main" type="button" data-group="${group.id}" data-actor="${group.actors[0]}">
            <i>${group.icon}</i>
            <div>
              <h3>${group.title}</h3>
              <p>${group.subtitle}</p>
            </div>
          </button>
          <div class="actor-chip-ring">${chips}</div>
        </section>
      `;
    })
    .join("");

  const territory = actorNodes.find((actor) => actor.id === "territorio");
  nodeWrap.innerHTML = `
    <div class="actor-network">
      <button class="actor-core" type="button" data-actor="territorio" style="--cluster-color:${territory.color}">
        <div>
          <i>${territory.icon}</i>
          <h3>${territory.label}</h3>
          <p>centro del sistema: tierra, agua, memoria y conflicto</p>
        </div>
      </button>
      ${groupMarkup}
    </div>
  `;

  lineWrap.innerHTML = actorNetworkLinks
    .map((line) => {
      const marker = line.type === "conflict" ? "Conflict" : line.type === "support" ? "Support" : line.type === "impact" ? "Impact" : "External";
      const actors = line.actors.join(" ");
      const clusters = line.clusters.join(" ");
      return `
        <path id="rel-${line.id}" class="connection-line ${line.type}" data-actors="${actors}" data-clusters="${clusters}" d="${line.d}" marker-end="url(#arrow${marker})"></path>
        <text class="connection-label" data-actors="${actors}" data-clusters="${clusters}">
          <textPath href="#rel-${line.id}" startOffset="48%">${line.label}</textPath>
        </text>
      `;
    })
    .join("");

  function show(id) {
    const actor = actorNodes.find((entry) => entry.id === id) || actorNodes[0];
    const actorCluster = actorGroups.find((group) => group.actors.includes(actor.id));
    $$(".actor-chip, .actor-main, .actor-core").forEach((item) => {
      item.classList.toggle("is-active", item.dataset.actor === actor.id);
    });
    $$(".actor-orbit-node").forEach((node) => {
      node.classList.toggle("is-focused", actorCluster && node.dataset.cluster === actorCluster.id);
      node.classList.toggle("is-dimmed", actorCluster && node.dataset.cluster !== actorCluster.id);
    });
    $$(".connection-line, .connection-label").forEach((line) => {
      const activeByActor = line.dataset.actors?.split(" ").includes(actor.id);
      const activeByCluster = actorCluster && line.dataset.clusters?.split(" ").includes(actorCluster.id);
      line.classList.toggle("is-muted", !(activeByActor || activeByCluster));
      if (line.classList.contains("connection-line")) {
        line.style.strokeWidth = activeByActor ? "4.8" : activeByCluster ? "3.8" : "2.2";
      }
    });
    panel.innerHTML = `
      <p class="mini-label">${actor.group}</p>
      <h3>${actor.name}</h3>
      <p><strong>Rol:</strong> ${actor.role}</p>
      <p><strong>Impacto:</strong> ${actor.impact}</p>
      <div class="pill-row">${actor.details.map((detail) => `<span>${detail}</span>`).join("")}</div>
    `;
  }

  nodeWrap.addEventListener("click", (event) => {
    const button = event.target.closest("[data-actor]");
    if (button) show(button.dataset.actor);
  });
  nodeWrap.addEventListener("pointerover", (event) => {
    const button = event.target.closest("[data-actor]");
    if (button) show(button.dataset.actor);
  });
  show("territorio");
}

function initTestimonials() {
  const target = $("#testimonyText");
  let index = 0;
  function render() {
    const item = testimonies[index];
    target.innerHTML = `<blockquote>“${item.quote}”</blockquote><p>${item.source}</p>`;
  }
  $$("[data-testimony]").forEach((button) => {
    button.addEventListener("click", () => {
      index += button.dataset.testimony === "next" ? 1 : -1;
      index = (index + testimonies.length) % testimonies.length;
      render();
    });
  });
  render();
}

function initImageTiles() {
  $$(".image-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      openSharedModal({
        background: tile.dataset.image,
        kicker: "Archivo visual",
        title: tile.dataset.title || "Imagen del archivo",
        html: `<p>${tile.dataset.body || "Imagen utilizada como apoyo documental y memorial dentro del recorrido."}</p>`
      });
    });
  });
}

function initCinematicEffects() {
  const root = document.documentElement;
  window.addEventListener("pointermove", (event) => {
    root.style.setProperty("--mouse-x", `${(event.clientX / Math.max(window.innerWidth, 1)) * 100}%`);
    root.style.setProperty("--mouse-y", `${(event.clientY / Math.max(window.innerHeight, 1)) * 100}%`);
  }, { passive: true });

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    root.style.setProperty("--scroll-shift", `${Math.min(y * 0.05, 80)}px`);
  }, { passive: true });

  $$(".showcase-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--card-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      card.style.setProperty("--card-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    });
  });
}

function initHeroCanvas() {
  const canvas = $("#heroCanvas");
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let ratio = 1;
  let frame = 0;
  let last = 0;
  const pointer = { x: 0.72, y: 0.28 };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function mountain(base, amp, color, speed) {
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width; x += 26) {
      const y = base + Math.sin(x * 0.01 + frame * speed) * amp + Math.sin(x * 0.022) * amp * 0.45;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function draw(time = 0) {
    if (!reduced.matches && time - last < 50) {
      window.requestAnimationFrame(draw);
      return;
    }
    last = time;
    frame += 1;

    const sky = ctx.createLinearGradient(0, 0, width, height);
    sky.addColorStop(0, "#020715");
    sky.addColorStop(0.45, "#082b68");
    sky.addColorStop(1, "#020715");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(247,241,230,.075)";
    ctx.lineWidth = 1;
    for (let y = 110; y < height * 0.68; y += 46) {
      ctx.beginPath();
      for (let x = 0; x <= width; x += 30) {
        const wave = Math.sin(x * 0.012 + y * 0.01 + frame * 0.014) * 14;
        x === 0 ? ctx.moveTo(x, y + wave) : ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(width * pointer.x, height * pointer.y);
    ctx.rotate(frame * 0.002);
    ctx.strokeStyle = "rgba(231,187,80,.28)";
    ctx.lineWidth = 2;
    const r = Math.min(width, height) * 0.15;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.moveTo(-r, 0);
    ctx.lineTo(r, 0);
    ctx.moveTo(0, -r);
    ctx.lineTo(0, r);
    ctx.stroke();
    ctx.restore();

    mountain(height * 0.5, 44, "rgba(0,94,184,.34)", 0.014);
    mountain(height * 0.62, 58, "rgba(32,130,75,.46)", -0.012);
    mountain(height * 0.74, 38, "rgba(2,7,21,.88)", 0.018);

    ctx.strokeStyle = "rgba(76,200,230,.44)";
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let x = width * 0.06; x < width * 0.78; x += 26) {
      const y = height * 0.8 - x * 0.08 + Math.sin(x * 0.018 + frame * 0.02) * 14;
      x === width * 0.06 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();

    if (!reduced.matches) window.requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX / Math.max(window.innerWidth, 1);
    pointer.y = event.clientY / Math.max(window.innerHeight, 1);
  }, { passive: true });
  resize();
  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  initModal();
  initHeader();
  initReveal();
  initCulture();
  initTimeline();
  initTerritory();
  initActors();
  initTestimonials();
  initImageTiles();
  initCinematicEffects();
  initHeroCanvas();
});

/* =====================================================================
   CONFIGURACIÓN DE LA APP DE ÓRDENES DE TRABAJO
   Para cada empresa o proyecto solo se cambia ESTE archivo
   (y el logo.png). No hace falta tocar index.html.
   ===================================================================== */
window.CFG = {
  // --- Identidad ---
  empresa: 'CONSORCIO SAN FERNANDO',            // sale en la app y en el PDF
  proyecto: 'CORREDOR VIAL 19',           // sale debajo del título
  logo: 'logo.png',                    // logo principal (izquierda del PDF). Vacío = sin logo
  logo2: '',                           // segundo logo opcional (derecha del PDF), ej. del cliente
  color: '#1d3f6e',                    // color principal de la app

  // --- Dónde se guardan las OT ---
  // 'demo'      : se guardan solo en el celular (para mostrar la app)
  // 'google'    : Google Sheets + Drive (Apps Script). Pegar la URL que termina en /exec
  // 'microsoft' : Excel en OneDrive/SharePoint vía Power Automate. Pegar la URL del flujo HTTP
  backend: { tipo: 'google', url: 'https://script.google.com/macros/s/AKfycbxZIhzkbTOnZE0Cb-4hd5YdLIYFV-SHdjRZvobhFPjo8ZMjsfBZCbztbzhW51ImA6_k/exec' },

  // --- Para los KPIs ---
  horasDia: 10,                        // horas programadas por día de cada equipo (para DM y MTBF)
  metaDM: 0.85,                        // meta de disponibilidad mecánica
  tarifaHH: 35,                        // costo de 1 hora hombre (para el costo de mano de obra)
  hhSemana: 0,                         // HH disponibles por semana del taller (0 = técnicos × 48 h)
  ventanaPM: [-3, 7],                  // un PM se cuenta cumplido si se hace entre 3 días antes y 7 días después
  // Programa de preventivos: en la base va en la hoja PROGRAMA (CODIGO, PM, FECHA).
  // En modo demo se arma solo: un PM cada 'cadaDias' por equipo.
  programaDemo: { cadaDias: 30 },

  // --- Listas ---
  tipos: ['PREVENTIVO', 'CORRECTIVO', 'PREDICTIVO', 'INSPECCION', 'ENGRASE', 'LAVADO', 'OTRO'],
  frentes: ["TRAMO 1", "TRAMO 2", "TRAMO 3", "TRAMO 4", "TRAMO 5", "TRAMO 6", "TRAMO 7", "TRAMO 8", "TRAMO 9", "TRAMO 10", "TRAMO 11", "TRAMO 12", "TRAMO 13", "TRAMO 14", "HUAYLILLAS", "TAYABAMBA", "DELICIANA", "BELLA AURORA", "BUENOS AIRES", "TALLER"],
  supervisores: ['HENRY EDSEL BAUDAT HERNANDEZ – SUPERVISOR DE EQUIPOS'],
  tecnicos: [ // [nombre, código]
    ['MIGUEL ANGULO EDWIN', 'MECÁNICO'], ['ANDIA RODRIGUEZ JOSÉ', 'SOLDADOR']
  ],
  sistemas: {
    'MOTOR': ['BOMBA DE AGUA', 'TURBO', 'INYECTORES', 'RADIADOR', 'ALTERNADOR', 'ARRANCADOR', 'FILTROS', 'FAJAS'],
    'TREN DE FUERZA / TRANSMISION': ['TRANSMISION', 'CONVERTIDOR', 'DIFERENCIAL', 'MANDOS FINALES', 'CARDAN'],
    'SISTEMA HIDRAULICO': ['BOMBA HIDRAULICA', 'CILINDRO', 'MANGUERA', 'VALVULA DE CONTROL', 'MOTOR HIDRAULICO'],
    'SISTEMA ELECTRICO': ['BATERIA', 'CABLEADO', 'LUCES', 'SENSOR', 'TABLERO', 'FUSIBLES'],
    'FRENOS': ['PASTILLAS / ZAPATAS', 'DISCO / TAMBOR', 'CAMARA DE AIRE', 'VALVULA DE FRENO'],
    'DIRECCION': ['BOMBA DE DIRECCION', 'CAJA DE DIRECCION', 'TERMINALES'],
    'TREN DE RODAJE / NEUMATICOS': ['NEUMATICO', 'ARO', 'ORUGA', 'RODILLOS', 'SPROCKET'],
    'ESTRUCTURA / CHASIS': ['CHASIS', 'PLUMA / BRAZO', 'LAMPON / CUCHARON', 'CABINA'],
    'AIRE ACONDICIONADO': ['COMPRESOR A/C', 'CONDENSADOR', 'EVAPORADOR'],
    'ACCESORIOS / SEGURIDAD': ['EXTINTOR', 'ALARMA DE RETROCESO', 'CIRCULINA', 'CINTURON', 'ESPEJOS'],
    'OTRO': []
  },
  modosFalla: ['DESGASTE', 'FUGA', 'ROTURA / FRACTURA', 'RECALENTAMIENTO', 'FALLA ELECTRICA', 'DESAJUSTE / AFLOJAMIENTO',
               'OBSTRUCCION / CONTAMINACION', 'CORROSION', 'RUIDO / VIBRACION', 'NO ENCIENDE / NO FUNCIONA', 'OTRO'],
  causasRaiz: ['DESGASTE NORMAL (FIN DE VIDA UTIL)', 'FALTA O DEFICIENCIA DE MANTENIMIENTO', 'OPERACION INCORRECTA',
               'CONDICIONES DE TRABAJO SEVERAS', 'DEFECTO DE FABRICA / MONTAJE', 'REPUESTO DE MALA CALIDAD',
               'ACCIDENTE / GOLPE', 'OTRO'],

  // --- Materiales: catálogo con precio para el costeo ---
  // [descripción, unidad, N° de parte, precio unitario]. Si un material no está aquí, igual se registra (sin costo).
  moneda: 'S/',
  unidades: ['UND', 'GLN', 'LT', 'KG', 'M', 'M2', 'PAR', 'JGO', 'KIT', 'CJA', 'RLL', 'BLS', 'PZA'],
  materiales: [
    ['ACEITE MOTOR 15W40', 'GLN', '', 85],
    ['ACEITE HIDRAULICO ISO 68', 'GLN', '', 70],
    ['ACEITE TRANSMISION 30W', 'GLN', '', 80],
    ['GRASA MULTIPROPOSITO EP2', 'KG', '', 22],
    ['REFRIGERANTE 50/50', 'GLN', '', 45],
    ['FILTRO DE ACEITE MOTOR', 'UND', '1R-0750', 95],
    ['FILTRO DE COMBUSTIBLE', 'UND', '1R-0762', 110],
    ['FILTRO DE AIRE PRIMARIO', 'UND', '6I-2501', 240],
    ['FILTRO HIDRAULICO', 'UND', '1G-8878', 180],
    ['TRAPO INDUSTRIAL', 'KG', '', 8],
    ['DESENGRASANTE', 'GLN', '', 35],
    ['BOMBA DE AGUA', 'UND', '', 1450],
    ['FAJA DEL ALTERNADOR', 'UND', '', 120],
    ['MANGUERA HIDRAULICA 1/2"', 'M', '', 65],
    ['PASTILLAS DE FRENO', 'JGO', '', 380]
  ],

  // --- Equipos (si la base no tiene hoja MASTER, se usa esta lista) ---
  // [equipo, N° de bien / código, placa, serie, marca, modelo]
  equipos: [
    ['CARGADOR FRONTAL', 'CAR-003', '', 'HM5K08300', 'CATERPILLAR', '950GC'],
    ['EXCAVADORA', 'EXC-004', '', 'HFF30125', 'CATERPILLAR', '326GC'],
    ['MOTONIVELADORA', 'MOT-003', '', 'EW9F00600', 'CATERPILLAR', '140GC'],
    ['RETROEXCAVADORA', 'RET-001', '', 'L9T00892', 'CATERPILLAR', '420'],
    ['RETROEXCAVADORA', 'RET-006', '', '60227438', 'SANY', 'BHL75'],
    ['RODILLO LISO VIBRATORIO', 'ROD-004', '', 'CRK803865', 'CATERPILLAR', 'CS11GC'],
    ['CAMION VOLQUETE', 'VOLQ-013', 'CLC-919', 'W1FKHLAD6T0862748', 'MERCEDES BENZ', 'AROCS 3345K'],
    ['CAMION VOLQUETE', 'VOLQ-014', 'CLD-837', 'W1FKHLAD9T0861237', 'MERCEDES BENZ', 'AROCS 3345K'],
    ['CAMION VOLQUETE', 'VOLQ-016', 'CLD-933', 'W1FKHLAD9T0860122', 'MERCEDES BENZ', 'AROCS 3345K'],
    ['CAMION VOLQUETE', 'VOLQ-019', 'CLE-767', 'W1FKHLAD3T0860360', 'MERCEDES BENZ', 'AROCS 3345K'],
    ['CISTERNA DE AGUA', 'CIST-005', 'AHV - 732', 'WD3KKCCMXJB990947', 'MERCEDES BENZ', 'AXOR 2633/45'],
    ['CISTERNA DE AGUA', 'CIST-007', 'CLL - 889', '9BM951514TB434542', 'MERCEDES BENZ', 'NEW ATEGO 2730/48'],
    ['CISTERNA COMBUSTIBLE', 'C.COMB-001', 'A1X-938', '9BWCK82T13R313335', 'VOLKSWAGWEN', '17.210TSP.CERV.ANDINO'],
    ['CAMION BARANDA', 'C.BAR-003', 'CLM - 857', '9BM951104TB434943', 'MERCEDES BENZ', 'NEW ACCELO 1116'],
    ['CAMIONETA', 'CAM-014', 'CFY - 924', '8AJKA3CD9T3153872', 'TOYOTA', 'HI LUX'],
    ['CAMIONETA', 'CAM-015', 'BVX - 930', '8AJKA3CD6P3107938', 'TOYOTA', 'HI LUX'],
    ['CAMIONETA', 'CAM-017', 'BNF -914', '8AJBA3CD5N3092894', 'TOYOTA', 'HI LUX'],
    ['CAMIONETA', 'CAM-019', 'CFJ-859', '8AJKA3CDXT3152794', 'TOYOTA', 'HI LUX'],
    ['MICROBUS', 'MINIV-009', 'M6C - 178', 'JTFEB6CW5R6042149', 'TOYOTA', 'HIACE'],
    ['MOTOSOLDADORA', 'M.SOL-001', '', 'U1140310032', 'LINCOLN', 'VANTAGE 500'],
    ['GRUPO ELECTROGENO', 'G.ELECT-01', '', 'HYD192FE', 'HYUNDAI', 'HYD8500SE']
  ]
};

/* Programa de PM de ejemplo (solo modo demo). No hace falta tocarlo. */
window.CFG_PROG_DEMO = function () {
  const C = window.CFG, out = [], hoy = new Date(), cada = (C.programaDemo && C.programaDemo.cadaDias) || 30;
  const ini = new Date(hoy.getFullYear(), hoy.getMonth() - 5, 1);
  (C.equipos || []).forEach((e, i) => {
    for (let d = new Date(ini.getTime() + (i * 2) * 864e5); d <= new Date(hoy.getTime() + 60 * 864e5); d = new Date(d.getTime() + cada * 864e5)) {
      const f = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      out.push({ id: 'PM-' + e[1] + '-' + f, bien: e[1], equipo: e[0], pm: 'PM ' + (cada * 10) + ' H', fecha: f });
    }
  });
  return out;
};

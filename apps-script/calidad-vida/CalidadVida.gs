/**
 * Captura del EQ-5D · Programa de Enfermedades Huérfanas, HPTU
 *
 * Aplicación web para que el gestor aplique el EQ-5D en una tableta.
 * Va ligada (Extensiones → Apps Script) a la hoja «Calidad de vida · EQ-5D», que vive en el
 * Drive institucional y está compartida solo con el equipo del programa.
 *
 * Pestañas de esa hoja (las crea configurar()):
 *   REGISTRO     una fila por aplicación
 *   TEXTOS       textos oficiales de EuroQol por versión (se pegan aquí; no van en el código
 *                ni en GitHub, porque son material licenciado)
 *   AUTORIZADOS  correos @hptu.org.co que pueden usar la aplicación
 *   AJUSTES      enfermedades del programa, edades por versión, hoja de la cohorte
 *
 * Instalación: ver LEAME en la carpeta del repositorio (apps-script/calidad-vida/LEAME.md).
 */

const VERSIONES = {
  '5L': { nombre: 'EQ-5D-5L · adultos, autodiligenciado', niveles: 5 },
  '5L-ENTREV': { nombre: 'EQ-5D-5L · adultos, lo aplica el entrevistador', niveles: 5, entrevista: true },
  '5L-PROXY': { nombre: 'EQ-5D-5L · proxy 1 (cuidador de un adulto)', niveles: 5 },
  'Y3L': { nombre: 'EQ-5D-Y-3L · niños y adolescentes, autodiligenciado', niveles: 3 },
  'Y3L-PROXY': { nombre: 'EQ-5D-Y-3L · proxy 1 (cuidador de un niño)', niveles: 3 }
  // El EQ-5D-Y-5L no tiene versión en español para Colombia (nov. 2026). Si sale, agregar 'Y5L' y 'Y5L-PROXY' con niveles: 5.
};
const DIMENSIONES = [['MOBILITY', 'MB'], ['SELF-CARE', 'SC'], ['USUAL ACTIVITIES', 'UA'], ['PAIN / DISCOMFORT', 'PD'], ['ANXIETY / DEPRESSION', 'AD']];

/** Claves obligatorias de cada versión: son las de la columna B de los archivos digitales de EuroQol. */
function claves_(version) {
  const v = VERSIONES[version];
  let c = ['Health Questionnaire'];
  DIMENSIONES.forEach(function (d) {
    c.push(d[0]);
    for (let n = 1; n <= v.niveles; n++) c.push(d[1] + n);
  });
  c = c.concat(['VAS Line 1', 'VAS Line 2', 'VAS Line 3a', 'VAS Line 3b', 'VAS Line 4',
    'Top Thermometer', 'Bottom Thermometer', 'Healthbox', "Button 'Previous'", "Button 'Next'", 'Error message', 'Copyright Line']);
  if (v.entrevista) c = c.concat(['Note 1', 'Note 2', 'INTRODUCTION HEADER', 'Introduction 1', 'Introduction 2',
    'Introduction 3', 'Introduction 4', 'Introduction 5', 'VAS Note 1', 'VAS Note 2', 'Thank You Note']);
  else c.push('Instruction');
  return c;
}

const EQUIVALENCIAS_INICIALES = [
  ['Acromegalia', 'ACROMEGALIA|GIGANTISMO'],
  ['Enfermedad de Cushing', 'CUSHING'],
  ['Lipodistrofias', 'LIPODISTROFIA'],
  ['Raquitismo hipofosfatémico (XLH)', 'HIPOFOSFAT|RAQUITISMO'],
  ['Dislipidemias familiares', 'HIPERCOLESTEROLEMIA|DISLIPIDEMIA|HIPERLIPOPROTEINEMIA|HIPERQUILOMICRONEMIA|LIPOPROTEINLIPASA'],
  ['Amiloidosis', 'AMILOID|TRANSTIRRETINA|TRANSTIRETINA'],
  ['Fibrosis quística', 'FIBROSIS QUISTICA'],
  ['Epidermólisis bullosa', 'EPIDERMOLISIS'],
  ['Ictiosis', 'ICTIOSIS'],
  ['Enfermedad de Crohn', 'CROHN'],
  ['Falla intestinal (intestino corto)', 'INTESTINO CORTO|FALLA INTESTINAL'],
  ['Atrofia muscular espinal', 'ATROFIA MUSCULAR ESPINAL|WERDNIG'],
  ['Distrofia muscular de Duchenne', 'DUCHENNE|BECKER'],
  ['Mucopolisacaridosis (Morquio, tipos 1 a 4)', 'MUCOPOLISACARIDOSIS|MORQUIO'],
  ['Errores del metabolismo intermediario', 'FENILCETONURIA|HOMOCISTINURIA|HIPERGLICINEMIA|ACIDEMIA|ACIDURIA|TIROSINEMIA|JARABE DE ARCE|CICLO DE LA UREA'],
  ['Neurofibromatosis', 'NEUROFIBROMATOSIS']
];

const COLUMNAS_REGISTRO = [
  'Registrado', 'Gestor', 'Identificación', 'Enfermedad del programa', 'Enfermedad (cohorte)',
  'Edad (años)', 'Momento', 'Versión', 'Modo de aplicación', 'Quién responde', 'Autorización de datos',
  'Movilidad', 'Autocuidado', 'Actividades habituales', 'Dolor / malestar', 'Ansiedad / depresión',
  'Perfil', 'EVA', 'Duración (s)', 'Observaciones', 'Id', 'CAHPS'
];

const AJUSTES_INICIALES = [
  ['ENFERMEDADES', 'Acromegalia|Enfermedad de Cushing|Lipodistrofias|Raquitismo hipofosfatémico (XLH)|Dislipidemias familiares|Amiloidosis|Fibrosis quística|Epidermólisis bullosa|Ictiosis|Enfermedad de Crohn|Falla intestinal (intestino corto)|Atrofia muscular espinal|Distrofia muscular de Duchenne|Mucopolisacaridosis (Morquio, tipos 1 a 4)|Errores del metabolismo intermediario|Neurofibromatosis', 'Lista separada por |'],
  ['MOMENTOS', 'Primera medición|Anual|Otro', 'Lista separada por |. Si la persona no tiene aplicaciones previas se sugiere la que contiene «primera»; si ya tiene, la que contiene «anual»'],
  ['EDAD_MIN_ADULTO', 16, 'Desde esta edad se ofrece la versión de adultos'],
  ['EDAD_MIN_Y_AUTO', 8, 'Desde esta edad (y hasta antes de la de adultos) el niño responde la versión Y'],
  ['VERSION_Y', 'Y3L', 'Versión Y que se sugiere a los niños'],
  ['DIAS_DUPLICADO', 30, 'Aviso si la misma identificación se registró hace menos de estos días'],
  ['CAHPS_ACTIVO', 'Sí', 'Ofrecer la encuesta de experiencia CAHPS 3.1 después del EQ-5D (Sí/No)'],
  ['CAHPS_MESES', 6, 'Frecuencia del CAHPS: la casilla viene marcada si la persona no tiene un CAHPS en los últimos estos meses'],
  ['CAHPS_EDAD_ADULTO', 18, 'Desde esta edad se usa el CAHPS de adultos; antes, el de niños (lo responde el acudiente)'],
  ['CAHPS_PROFESIONAL', 'Equipo del Programa de Enfermedades Huérfanas · Hospital Pablo Tobón Uribe', 'Texto que aparece en la pregunta 1 («el profesional médico cuyo nombre aparece a continuación»); el gestor puede cambiarlo en cada aplicación'],
  ['COHORTE_ID', '', 'Opcional: ID de la hoja de la cohorte (Consolidado) para verificar la identificación'],
  ['COHORTE_PESTANA', 'Consolidado', ''],
  ['COHORTE_COL_ID', 'Documento', 'Columna con la que se busca a la persona'],
  ['COHORTE_COL_ENF', 'EnfermedadHuérfana #1|EnfermedadHuérfana #2|EnfermedadHuérfana #3|EnfermedadHuérfana #4', 'Columnas de enfermedad (separar con |)'],
  ['COHORTE_COL_NAC', 'Fecha_Nacimiento', 'Columna de la fecha de nacimiento']
];

// ---------------------------------------------------------------- instalación

/** Ejecutar una vez desde el editor: crea las pestañas y sus encabezados. */
function configurar() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const hoja = function (nombre) { return ss.getSheetByName(nombre) || ss.insertSheet(nombre); };

  const reg = hoja('REGISTRO');
  // Siempre deja los títulos al día (el orden de las columnas no cambia).
  reg.getRange(1, 1, 1, COLUMNAS_REGISTRO.length).setValues([COLUMNAS_REGISTRO]).setFontWeight('bold');
  reg.setFrozenRows(1);
  reg.getRange('C:C').setNumberFormat('@');

  const tex = hoja('TEXTOS');
  if (tex.getLastRow() === 0) {
    // Los textos se importan desde TEXTOS.csv (Archivo → Importar → Reemplazar hoja actual).
    const filas = [['Versión', 'Clave', 'Texto oficial (EuroQol, versión colombiana)']];
    tex.getRange(1, 1, filas.length, 3).setValues(filas);
    tex.getRange(1, 1, 1, 3).setFontWeight('bold');
    tex.setFrozenRows(1);
    tex.setColumnWidth(3, 600);
    tex.getRange('C:C').setWrap(true);
  }

  const aut = hoja('AUTORIZADOS');
  if (aut.getLastRow() === 0) {
    aut.getRange(1, 1, 2, 2).setValues([['Correo', 'Nombre (opcional)'],
      [Session.getEffectiveUser().getEmail(), '']]).setFontWeight('normal');
    aut.getRange(1, 1, 1, 2).setFontWeight('bold');
  }

  const aj = hoja('AJUSTES');
  if (aj.getLastRow() === 0) {
    aj.getRange(1, 1, 1, 3).setValues([['Clave', 'Valor', 'Nota']]).setFontWeight('bold');
    aj.setColumnWidth(2, 420);
  }
  // Agrega las claves nuevas sin tocar las que ya existen (salvo valores de versiones anteriores).
  const actuales = {};
  if (aj.getLastRow() > 1) aj.getRange(2, 1, aj.getLastRow() - 1, 2).getValues().forEach(function (f, i) { actuales[String(f[0]).trim()] = { fila: i + 2, valor: f[1] }; });
  const viejos = { MOMENTOS: 'Ingreso al programa|Anual|Otro', COHORTE_COL_ENF: 'EnfermedadHuérfana #1' };
  AJUSTES_INICIALES.forEach(function (f) {
    const a = actuales[f[0]];
    if (!a) aj.appendRow(f);
    else if (viejos[f[0]] !== undefined && String(a.valor) === viejos[f[0]]) aj.getRange(a.fila, 2, 1, 2).setValues([[f[1], f[2]]]);
  });

  [['CAHPS_ADULTOS', 'adulto'], ['CAHPS_NINOS', 'nino']].forEach(function (x) {
    const h = hoja(x[0]);
    h.getRange(1, 1, 1, h.getMaxColumns()).clearContent();
    const cols = ['Registrado', 'Id aplicación', 'Enfermedad del programa', 'Versión', 'Profesional evaluado']
      .concat(CAHPS_COLUMNAS[x[1]]).concat(['Completa', 'Preguntas respondidas']);
    h.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold');
    h.setFrozenRows(1);
  });

  const eq = hoja('EQUIVALENCIAS');
  if (eq.getLastRow() === 0) {
    eq.getRange(1, 1, 1, 2).setValues([['Enfermedad del programa', 'La enfermedad de la cohorte contiene alguno de estos textos (separar con |; sin importar mayúsculas ni tildes)']]).setFontWeight('bold');
    eq.getRange(2, 1, EQUIVALENCIAS_INICIALES.length, 2).setValues(EQUIVALENCIAS_INICIALES);
    eq.setColumnWidth(1, 280); eq.setColumnWidth(2, 520);
    eq.setFrozenRows(1);
  }

  const vacia = ss.getSheetByName('Hoja 1') || ss.getSheetByName('Sheet1');
  if (vacia && vacia.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(vacia);
  ss.setActiveSheet(tex);
}

// ---------------------------------------------------------------- web

function doGet() {
  return HtmlService.createHtmlOutputFromFile('CalidadVida')
    .setTitle('Calidad de vida · EQ-5D')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}

/** Datos para arrancar la pantalla del gestor. */
function inicio() {
  const correo = verificarGestor_();
  const aj = ajustes_();
  const textos = textos_();
  const completas = {};
  Object.keys(VERSIONES).forEach(function (v) {
    const faltan = claves_(v).filter(function (k) { return !textos[v] || !textos[v][k]; });
    completas[v] = { nombre: VERSIONES[v].nombre, faltan: faltan.length, niveles: VERSIONES[v].niveles,
      entrevista: !!VERSIONES[v].entrevista, nombrePaciente: /escriba el nombre/i.test(JSON.stringify(textos[v] || {})) };
  });
  return {
    gestor: correo,
    versiones: completas,
    enfermedades: lista_(aj.ENFERMEDADES),
    momentos: lista_(aj.MOMENTOS),
    edadAdulto: Number(aj.EDAD_MIN_ADULTO) || 16,
    edadY: Number(aj.EDAD_MIN_Y_AUTO) || 8,
    dias: Number(aj.DIAS_DUPLICADO) || 30,
    versionY: String(aj.VERSION_Y || 'Y3L').trim(),
    cahps: /^s[ií]/i.test(String(aj.CAHPS_ACTIVO || '')),
    cahpsEdadAdulto: Number(aj.CAHPS_EDAD_ADULTO) || 18,
    cahpsMeses: Number(aj.CAHPS_MESES) || 6,
    cahpsProfesional: String(aj.CAHPS_PROFESIONAL || ''),
    cohorte: !!String(aj.COHORTE_ID || '').trim()
  };
}

/** Busca a la persona en la cohorte (si está configurada). Devuelve solo enfermedades, la sugerida del programa y la edad. */
function buscarHistoria(idPersona) {
  verificarGestor_();
  const id = normalId_(idPersona);
  if (!id) return { encontrado: false };
  const aj = ajustes_();
  const hojaId = String(aj.COHORTE_ID || '').trim();
  const previas = previas_(id);
  if (!hojaId) return { encontrado: null, previas: previas };
  const pestana = "'" + String(aj.COHORTE_PESTANA || 'Consolidado').replace(/'/g, "''") + "'";
  const r = Sheets.Spreadsheets.Values.get(hojaId, pestana,
    { valueRenderOption: 'UNFORMATTED_VALUE', dateTimeRenderOption: 'SERIAL_NUMBER' });
  const v = r.values || [];
  const enc = (v[0] || []).map(function (h) { return String(h).split('\n')[0].trim(); });
  const jId = enc.indexOf(String(aj.COHORTE_COL_ID).trim());
  const jsEnf = lista_(aj.COHORTE_COL_ENF).map(function (c) { return enc.indexOf(c); }).filter(function (j) { return j >= 0; });
  const jNac = enc.indexOf(String(aj.COHORTE_COL_NAC).trim());
  if (jId < 0) throw new Error('No encuentro la columna «' + aj.COHORTE_COL_ID + '» en la cohorte. Revise AJUSTES.');
  for (let i = 1; i < v.length; i++) {
    if (normalId_(v[i][jId]) !== id) continue;
    let edad = '';
    const s = jNac >= 0 ? v[i][jNac] : '';
    if (typeof s === 'number' && s > 0) {
      const nac = new Date(Math.round((s - 25569) * 86400000));
      const hoy = new Date();
      edad = hoy.getFullYear() - nac.getFullYear() -
        ((hoy.getMonth() < nac.getMonth() || (hoy.getMonth() === nac.getMonth() && hoy.getDate() < nac.getDate())) ? 1 : 0);
    }
    const enfermedades = jsEnf.map(function (j) { return String(v[i][j] || '').trim(); }).filter(String);
    return { encontrado: true, enfermedad: enfermedades.join(' · '), programa: programaDe_(enfermedades), edad: edad, previas: previas };
  }
  return { encontrado: false, previas: previas };
}

/** Enfermedades del programa que corresponden a las de la cohorte, según la pestaña EQUIVALENCIAS. */
function programaDe_(enfermedades) {
  const h = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('EQUIVALENCIAS');
  const filas = h && h.getLastRow() > 1 ? h.getRange(2, 1, h.getLastRow() - 1, 2).getValues() : EQUIVALENCIAS_INICIALES;
  const textos = enfermedades.map(sinTildes_);
  const out = [];
  filas.forEach(function (f) {
    const nombre = String(f[0]).trim();
    const pats = lista_(f[1]).map(sinTildes_);
    if (nombre && pats.some(function (p) { return textos.some(function (t) { return t.indexOf(p) >= 0; }); }) && out.indexOf(nombre) < 0) out.push(nombre);
  });
  return out;
}

/** Textos oficiales de una versión, para mostrar las pantallas del paciente. */
function textosVersion(version) {
  verificarGestor_();
  if (!VERSIONES[version]) throw new Error('Versión desconocida');
  const t = textos_()[version] || {};
  // «-» en los archivos de EuroQol significa «sin texto».
  Object.keys(t).forEach(function (k) { if (t[k] === '-') t[k] = ''; });
  const faltan = claves_(version).filter(function (k) { return !t[k]; });
  if (faltan.length) throw new Error('Faltan ' + faltan.length + ' textos oficiales de ' + version + ' en la pestaña TEXTOS (por ejemplo: ' + faltan.slice(0, 3).join(', ') + ').');
  return t;
}

/** Definición del CAHPS (adulto o nino) para las pantallas. */
function cahpsDef(version) {
  verificarGestor_();
  if (!CAHPS[version]) throw new Error('Versión CAHPS desconocida');
  return CAHPS[version];
}

/** Guarda una aplicación. */
function guardar(a) {
  const correo = verificarGestor_();
  const hc = normalId_(a.hc);
  if (!hc) throw new Error('Falta la identificación.');
  if (!VERSIONES[a.version]) throw new Error('Versión desconocida.');
  if (!a.autorizacion) throw new Error('Falta la autorización de tratamiento de datos.');
  const r = (a.respuestas || []).map(Number);
  const niv = VERSIONES[a.version].niveles;
  if (r.length !== DIMENSIONES.length || r.some(function (x) { return !(x >= 1 && x <= niv); })) throw new Error('Respuestas incompletas.');
  const eva = Number(a.eva);
  if (!(eva >= 0 && eva <= 100)) throw new Error('Falta la EVA.');

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('REGISTRO');
    const id = Utilities.getUuid();
    const fila = [new Date(), correo, "'" + hc, a.enfermedad || '', a.enfermedadCohorte || '',
      a.edad === '' || a.edad == null ? '' : Number(a.edad), a.momento || '', a.version, a.modo || '', a.responde || '',
      'Sí'].concat(r).concat(["'" + r.join(''), eva, Number(a.duracion) || '', a.observaciones || '', id,
      a.cahps && CAHPS[a.cahps.version] ? (a.cahps.completa ? 'Completa' : 'Incompleta') : '']);
    hoja.appendRow(fila.map(limpiar_));
    if (a.cahps && CAHPS[a.cahps.version]) {
      const c = a.cahps, cols = CAHPS_COLUMNAS[c.version];
      const resp = c.respuestas || {};
      const valores = cols.map(function (k) {
        const v = resp[k.slice(1)];
        return v == null ? '' : (Array.isArray(v) ? v.join(';') : v);
      });
      const nResp = valores.filter(function (v) { return v !== ''; }).length;
      const hc = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(c.version === 'nino' ? 'CAHPS_NINOS' : 'CAHPS_ADULTOS');
      hc.appendRow([new Date(), id, a.enfermedad || '', 'CG-CAHPS 3.1 ' + (c.version === 'nino' ? 'niños' : 'adultos'), c.profesional || '']
        .concat(valores).concat([c.completa ? 'Sí' : 'No', nResp]).map(limpiar_));
    }
    return { ok: true, id: id, perfil: r.join('') };
  } finally {
    lock.releaseLock();
  }
}

// ---------------------------------------------------------------- utilidades

function verificarGestor_() {
  const correo = String(Session.getActiveUser().getEmail() || '').toLowerCase();
  if (!correo) throw new Error('No se pudo identificar su cuenta. Entre con su correo @hptu.org.co.');
  const h = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('AUTORIZADOS');
  const lista = h && h.getLastRow() > 1 ? h.getRange(2, 1, h.getLastRow() - 1, 1).getValues().map(function (f) { return String(f[0]).trim().toLowerCase(); }) : [];
  if (lista.indexOf(correo) < 0) throw new Error('La cuenta ' + correo + ' no está autorizada para registrar el EQ-5D.');
  return correo;
}

function ajustes_() {
  const h = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('AJUSTES');
  const o = {};
  AJUSTES_INICIALES.forEach(function (f) { o[f[0]] = f[1]; });
  if (h && h.getLastRow() > 1) h.getRange(2, 1, h.getLastRow() - 1, 2).getValues().forEach(function (f) {
    if (String(f[0]).trim()) o[String(f[0]).trim()] = f[1];
  });
  return o;
}

function textos_() {
  const h = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('TEXTOS');
  const o = {};
  if (h && h.getLastRow() > 1) h.getRange(2, 1, h.getLastRow() - 1, 3).getValues().forEach(function (f) {
    const v = String(f[0]).trim(), k = String(f[1]).trim(), t = String(f[2]).trim();
    if (!v || !k) return;
    (o[v] = o[v] || {})[k] = t;
  });
  return o;
}

/** Aplicaciones anteriores de la misma persona (fecha y momento), para avisar duplicados. */
function previas_(id) {
  const h = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('REGISTRO');
  if (!h || h.getLastRow() < 2) return [];
  const v = h.getRange(2, 1, h.getLastRow() - 1, COLUMNAS_REGISTRO.length).getValues();
  const iC = COLUMNAS_REGISTRO.indexOf('CAHPS');
  return v.filter(function (f) { return normalId_(f[2]) === id; })
    .map(function (f) { return { fecha: f[0] instanceof Date ? f[0].toISOString() : String(f[0]), momento: f[6], version: f[7], cahps: String(f[iC] || '') }; })
    .slice(-8);
}

function lista_(s) { return String(s || '').split('|').map(function (x) { return x.trim(); }).filter(String); }
function normalId_(x) { return String(x == null ? '' : x).replace(/^'/, '').replace(/[\s.\-]/g, '').trim().toUpperCase(); }
function sinTildes_(x) { return String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase(); }

function limpiar_(v) {
  if (v instanceof Date || typeof v === 'number') return v;
  let s = v == null ? '' : String(v).slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

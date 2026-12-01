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
  'Y3L-PROXY': { nombre: 'EQ-5D-Y-3L · proxy 1 (cuidador de un niño)', niveles: 3 },
  'Y5L': { nombre: 'EQ-5D-Y-5L · niños y adolescentes, autodiligenciado', niveles: 5 },
  'Y5L-PROXY': { nombre: 'EQ-5D-Y-5L · proxy 1 (cuidador de un niño)', niveles: 5 }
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

const COLUMNAS_REGISTRO = [
  'Registrado', 'Gestor', 'Historia clínica', 'Enfermedad del programa', 'Enfermedad (cohorte)',
  'Edad (años)', 'Momento', 'Versión', 'Modo de aplicación', 'Quién responde', 'Autorización de datos',
  'Movilidad', 'Autocuidado', 'Actividades habituales', 'Dolor / malestar', 'Ansiedad / depresión',
  'Perfil', 'EVA', 'Duración (s)', 'Observaciones', 'Id'
];

const AJUSTES_INICIALES = [
  ['ENFERMEDADES', 'Acromegalia|Enfermedad de Cushing|Lipodistrofias|Raquitismo hipofosfatémico (XLH)|Dislipidemias familiares|Amiloidosis|Fibrosis quística|Epidermólisis bullosa|Ictiosis|Enfermedad de Crohn|Falla intestinal (intestino corto)|Atrofia muscular espinal|Distrofia muscular de Duchenne|Mucopolisacaridosis (Morquio, tipos 1 a 4)|Errores del metabolismo intermediario|Neurofibromatosis', 'Lista separada por |'],
  ['MOMENTOS', 'Ingreso al programa|Anual|Otro', 'Lista separada por |'],
  ['EDAD_MIN_ADULTO', 16, 'Desde esta edad se ofrece la versión de adultos'],
  ['EDAD_MIN_Y_AUTO', 8, 'Desde esta edad (y hasta antes de la de adultos) el niño responde la versión Y'],
  ['VERSION_Y', 'Y3L', 'Versión Y que se sugiere: Y3L o Y5L (cuando estén sus textos)'],
  ['DIAS_DUPLICADO', 30, 'Aviso si la misma historia y momento se registraron hace menos de estos días'],
  ['COHORTE_ID', '', 'Opcional: ID de la hoja de la cohorte (Consolidado) para verificar la historia clínica'],
  ['COHORTE_PESTANA', 'Consolidado', ''],
  ['COHORTE_COL_HC', 'HISTORIA CLÍNICA HPTU', 'Columna de la historia clínica'],
  ['COHORTE_COL_ENF', 'EnfermedadHuérfana #1', 'Columna de la enfermedad'],
  ['COHORTE_COL_NAC', 'Fecha_Nacimiento', 'Columna de la fecha de nacimiento']
];

// ---------------------------------------------------------------- instalación

/** Ejecutar una vez desde el editor: crea las pestañas y sus encabezados. */
function configurar() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const hoja = function (nombre) { return ss.getSheetByName(nombre) || ss.insertSheet(nombre); };

  const reg = hoja('REGISTRO');
  if (reg.getLastRow() === 0) {
    reg.getRange(1, 1, 1, COLUMNAS_REGISTRO.length).setValues([COLUMNAS_REGISTRO]).setFontWeight('bold');
    reg.setFrozenRows(1);
    reg.getRange('C:C').setNumberFormat('@');
  }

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
    aj.getRange(2, 1, AJUSTES_INICIALES.length, 3).setValues(AJUSTES_INICIALES);
    aj.setColumnWidth(2, 420);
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
    cohorte: !!String(aj.COHORTE_ID || '').trim()
  };
}

/** Busca la historia clínica en la cohorte (si está configurada). Devuelve solo enfermedad y edad. */
function buscarHistoria(hc) {
  verificarGestor_();
  hc = normalHc_(hc);
  if (!hc) return { encontrado: false };
  const aj = ajustes_();
  const id = String(aj.COHORTE_ID || '').trim();
  const previas = previas_(hc);
  if (!id) return { encontrado: null, previas: previas };
  const pestana = "'" + String(aj.COHORTE_PESTANA || 'Consolidado').replace(/'/g, "''") + "'";
  const r = Sheets.Spreadsheets.Values.get(id, pestana,
    { valueRenderOption: 'UNFORMATTED_VALUE', dateTimeRenderOption: 'SERIAL_NUMBER' });
  const v = r.values || [];
  const enc = (v[0] || []).map(function (h) { return String(h).split('\n')[0].trim(); });
  const jHc = enc.indexOf(aj.COHORTE_COL_HC), jEnf = enc.indexOf(aj.COHORTE_COL_ENF), jNac = enc.indexOf(aj.COHORTE_COL_NAC);
  if (jHc < 0) throw new Error('No encuentro la columna «' + aj.COHORTE_COL_HC + '» en la cohorte. Revise AJUSTES.');
  for (let i = 1; i < v.length; i++) {
    if (normalHc_(v[i][jHc]) === hc) {
      let edad = '';
      const s = jNac >= 0 ? v[i][jNac] : '';
      if (typeof s === 'number' && s > 0) {
        const nac = new Date(Math.round((s - 25569) * 86400000));
        const hoy = new Date();
        edad = hoy.getFullYear() - nac.getFullYear() -
          ((hoy.getMonth() < nac.getMonth() || (hoy.getMonth() === nac.getMonth() && hoy.getDate() < nac.getDate())) ? 1 : 0);
      }
      return { encontrado: true, enfermedad: jEnf >= 0 ? String(v[i][jEnf] || '') : '', edad: edad, previas: previas };
    }
  }
  return { encontrado: false, previas: previas };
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

/** Guarda una aplicación. */
function guardar(a) {
  const correo = verificarGestor_();
  const hc = normalHc_(a.hc);
  if (!hc) throw new Error('Falta la historia clínica.');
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
      'Sí'].concat(r).concat(["'" + r.join(''), eva, Number(a.duracion) || '', a.observaciones || '', id]);
    hoja.appendRow(fila.map(limpiar_));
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

/** Aplicaciones anteriores de la misma historia (fecha y momento), para avisar duplicados. */
function previas_(hc) {
  const h = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('REGISTRO');
  if (!h || h.getLastRow() < 2) return [];
  const v = h.getRange(2, 1, h.getLastRow() - 1, 8).getValues();
  return v.filter(function (f) { return normalHc_(f[2]) === hc; })
    .map(function (f) { return { fecha: f[0] instanceof Date ? f[0].toISOString() : String(f[0]), momento: f[6], version: f[7] }; })
    .slice(-5);
}

function lista_(s) { return String(s || '').split('|').map(function (x) { return x.trim(); }).filter(String); }
function normalHc_(x) { return String(x == null ? '' : x).replace(/^'/, '').replace(/\s+/g, '').trim(); }

function limpiar_(v) {
  if (v instanceof Date || typeof v === 'number') return v;
  let s = v == null ? '' : String(v).slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

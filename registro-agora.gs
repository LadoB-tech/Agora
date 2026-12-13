/**
 * ÁGORA · Registro de jugadores
 * Recibe los datos que manda el juego y los anota en las pestañas
 * Visitas, Partidas y Jugadores de esta planilla.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var ahora = new Date();
    var id = limpiar(d.id, 40);
    var nombre = limpiar(d.nombre, 40);
    if (!id || !nombre) return listo();

    if (d.tipo === 'visita') {
      ss.getSheetByName('Visitas').appendRow([ahora, nombre, limpiar(d.disp, 20), id]);
    }
    if (d.tipo === 'partida') {
      ss.getSheetByName('Partidas').appendRow([ahora, nombre, limpiar(d.momento, 120), limpiar(d.anio, 20),
        limpiar(d.personaje, 80), limpiar(d.pensador, 60), limpiar(d.postura, 300), id]);
    }

    // Jugadores: una fila por persona, se actualiza sola
    var hoja = ss.getSheetByName('Jugadores');
    var ultima = hoja.getLastRow();
    var ids = ultima > 1 ? hoja.getRange(2, 1, ultima - 1, 1).getValues().map(function (r) { return r[0]; }) : [];
    var i = ids.indexOf(id);
    if (i >= 0) {
      var fila = hoja.getRange(i + 2, 1, 1, 7).getValues()[0];
      hoja.getRange(i + 2, 1, 1, 7).setValues([[id, nombre, fila[2], ahora,
        Math.max(Number(fila[4]) || 0, Number(d.jugados) || 0),
        Math.max(Number(fila[5]) || 0, Number(d.medallas) || 0),
        Math.max(Number(fila[6]) || 0, Number(d.decisiones) || 0)]]);
    } else {
      hoja.appendRow([id, nombre, ahora, ahora, Number(d.jugados) || 0, Number(d.medallas) || 0, Number(d.decisiones) || 0]);
    }
  } finally {
    lock.releaseLock();
  }
  return listo();
}

function limpiar(v, max) {
  var t = String(v == null ? '' : v).slice(0, max);
  return /^[=+\-@]/.test(t) ? "'" + t : t;  // evita que un texto se tome como fórmula
}

function listo() {
  return ContentService.createTextOutput('ok');
}

/**
 * Binventory — Google Apps Script backend (free, no server)
 * Database: this Google Sheet. Photos: a Google Drive folder.
 *
 * SETUP (full numbered steps in SETUP-GOOGLE-SHEETS.md):
 * 1. Make a copy of the Binventory Sheet template (or create a blank Sheet).
 * 2. Extensions > Apps Script — delete what's there, paste this whole file.
 * 3. Run setupBinventory() once and approve permissions (creates tabs + Drive folder).
 * 4. Deploy > New deployment > Web app — Execute as: Me — Who has access: Anyone with the link.
 * 5. Copy the Web App URL into Binventory > Settings > Apps Script URL.
 * Note: every code change needs a NEW deployment version to go live.
 */

var PHOTO_FOLDER_NAME = 'Binventory Photos';

function setupBinventory() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureSheet_(ss, 'Bins', ['bin_id','name','category','zone','location','notes','photo_urls','updated_at','kind']);
  ensureSheet_(ss, 'Items', ['bin_id','item_name','qty','tags']);
  ensureSheet_(ss, 'Config', ['key','value']);
  DriveApp.getFoldersByName(PHOTO_FOLDER_NAME).hasNext() ||
    DriveApp.createFolder(PHOTO_FOLDER_NAME);
}

function getConfig_(ss, key) {
  var sh = ss.getSheetByName('Config');
  if (!sh || sh.getLastRow() < 2) return null;
  var rows = sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues();
  for (var i = 0; i < rows.length; i++) if (rows[i][0] === key) return rows[i][1];
  return null;
}

function setConfig_(ss, key, value) {
  var sh = ensureSheet_(ss, 'Config', ['key','value']);
  var rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues() : [];
  for (var i = 0; i < rows.length; i++) {
    if (rows[i][0] === key) { sh.getRange(i + 2, 2).setValue(value); return; }
  }
  sh.appendRow([key, value]);
}

function ensureSheet_(ss, name, headers) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) sh.appendRow(headers);
  return sh;
}

// Photos: get the Drive folder, creating it if setup never ran or it was deleted.
function photoFolder_() {
  var it = DriveApp.getFoldersByName(PHOTO_FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER_NAME);
}

function bytesToHex_(bytes) {
  // Plain loop on purpose: computeDigest returns a Java byte array, and
  // Array.prototype.map is not reliable on it in Apps Script.
  var hex = '';
  for (var i = 0; i < bytes.length; i++) {
    var v = (bytes[i] + 256) % 256;
    hex += ('0' + v.toString(16)).slice(-2);
  }
  return hex;
}

// Upload one data: photo to Drive, idempotently: the file is named by the
// SHA-256 of its bytes, so pushing the same photo twice creates one file,
// and a later push finds the existing file instead of duplicating it.
// Returns the Drive thumbnail URL, or '' if the data URL is unusable.
function uploadDataPhoto_(folder, binId, dataUrl) {
  try {
    if (!dataUrl || String(dataUrl).indexOf('data:image/') !== 0) return '';
    var parts = String(dataUrl).split(',');
    if (parts.length < 2 || !parts[1]) return '';
    var bytes = Utilities.base64Decode(parts[1]);
    var hash = bytesToHex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, bytes));
    var name = binId + '-' + hash + '.jpg';
    var existing = folder.getFilesByName(name);
    if (existing.hasNext()) {
      return 'https://drive.google.com/thumbnail?id=' + existing.next().getId() + '&sz=w1000';
    }
    var file = folder.createFile(Utilities.newBlob(bytes, 'image/jpeg', name));
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return 'https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w1000';
  } catch (err) { return ''; }
}

function doGet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var binsById = {};
  var order = [];
  var bsh = ss.getSheetByName('Bins');
  if (bsh && bsh.getLastRow() > 1) {
    var width = Math.max(8, bsh.getLastColumn());
    bsh.getRange(2, 1, bsh.getLastRow() - 1, width).getValues().forEach(function(r) {
      if (!r[0]) return;
      binsById[r[0]] = { id: r[0], name: r[1], category: r[2] || 'Other', zone: r[3] || 'Unassigned',
        location: r[4], notes: r[5], photos: r[6] ? String(r[6]).split('\n').filter(String) : [], items: [], kind: r[8] || 'Bin' };
      order.push(r[0]);
    });
  }
  var ish = ss.getSheetByName('Items');
  if (ish && ish.getLastRow() > 1) {
    ish.getRange(2, 1, ish.getLastRow() - 1, 4).getValues().forEach(function(r) {
      if (binsById[r[0]] && r[1]) binsById[r[0]].items.push({ name: r[1], qty: Number(r[2]) || 1, tags: r[3] || '' });
    });
  }
  // Always return a full 20-bin frame so a fresh Sheet still works.
  for (var i = 1; i <= 20; i++) {
    var id = 'BIN-' + ('0' + i).slice(-2);
    if (!binsById[id]) { binsById[id] = { id: id, kind: 'Bin', name: '', category: 'Other', zone: 'Unassigned', location: '', notes: '', photos: [], items: [] }; order.push(id); }
  }
  order.sort();
  var zones = [];
  try { zones = JSON.parse(getConfig_(ss, 'zones') || '[]'); } catch (err) { zones = []; }
  return json_({ bins: order.map(function(id) { return binsById[id]; }), zones: zones });
}

function doPost(e) {
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad json' }); }

  if (body.action === 'saveAll' && Array.isArray(body.bins)) {
    saveAll_(body.bins);
    if (Array.isArray(body.zones)) setConfig_(SpreadsheetApp.getActiveSpreadsheet(), 'zones', JSON.stringify(body.zones));
    return json_({ ok: true });
  }

  if (body.action === 'uploadPhoto' && body.bin_id && body.dataUrl) {
    var url = uploadDataPhoto_(photoFolder_(), body.bin_id, body.dataUrl);
    return json_({ ok: !!url, url: url });
  }
  return json_({ ok: false, error: 'unknown action' });
}

function saveAll_(bins) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var bsh = ensureSheet_(ss, 'Bins', ['bin_id','name','category','zone','location','notes','photo_urls','updated_at','kind']);
  var ish = ensureSheet_(ss, 'Items', ['bin_id','item_name','qty','tags']);
  bsh.clear(); ish.clear();
  bsh.appendRow(['bin_id','name','category','zone','location','notes','photo_urls','updated_at','kind']);
  ish.appendRow(['bin_id','item_name','qty','tags']);
  bins.forEach(function(b) {
    // Photos: http links pass through; data: photos (taken on the phone) are
    // uploaded to Drive here, once each — the filename is a content hash, so
    // a re-push of the same photo finds the existing file instead of
    // duplicating it. The Drive URL is what lands in the Sheet, and the
    // app's next Pull swaps the local data: copy for that Drive link.
    var folder = null;
    var photos = [];
    (b.photos || []).forEach(function(p) {
      p = String(p);
      if (p.indexOf('http') === 0) { if (photos.indexOf(p) < 0) photos.push(p); return; }
      if (p.indexOf('data:image/') === 0) {
        if (!folder) folder = photoFolder_();
        var url = uploadDataPhoto_(folder, b.id, p);
        if (url && photos.indexOf(url) < 0) photos.push(url);
      }
    });
    bsh.appendRow([b.id, b.name || '', b.category || 'Other', b.zone || 'Unassigned', b.location || '', b.notes || '', photos.join('\n'), b.updated || new Date().toISOString(), b.kind || 'Bin']);
    (b.items || []).forEach(function(it) { ish.appendRow([b.id, it.name, it.qty || 1, it.tags || '']); });
  });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

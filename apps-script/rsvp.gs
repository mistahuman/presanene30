// RSVP receiver. Paste into the Apps Script editor of a Google Sheet, then
// Deploy > New deployment > Web app, "Execute as: me", "Who has access: anyone".

const COLUMNS = [
	'name',
	'surname',
	'stage_name',
	'attending',
	'plusone_name',
	'plusone_stars',
	'dj',
	'dj_genre',
	'dedica',
	'id'
];
const HEADER = [
	'Quando',
	'Nome',
	'Cognome',
	"Nome d'arte",
	'Ci sarà?',
	'+1 richiesto',
	'Simpatia +1',
	'Fa il DJ?',
	'Genere',
	'Dedica',
	'Id'
];

function doPost(e) {
	const data = e.parameter;
	// Honeypot filled in: a bot. Pretend everything went fine.
	if (data.website) return reply({ ok: true });
	if (!data.name || !data.surname || !data.attending) return reply({ ok: false, error: 'missing' });

	const lock = LockService.getScriptLock();
	lock.waitLock(10000);
	try {
		const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
		if (sheet.getLastRow() === 0) sheet.appendRow(HEADER);
		const row = [new Date(), ...COLUMNS.map((key) => clean(data[key]))];
		const existing = findRow(sheet, row.length, row[row.length - 1]);
		// The same guest sending again (changed their mind): update their row, no duplicate.
		if (existing) sheet.getRange(existing, 1, 1, row.length).setValues([row]);
		else sheet.appendRow(row);
	} finally {
		lock.releaseLock();
	}
	return reply({ ok: true });
}

// Row number of the guest with this id, or 0. The id sits in the last column.
function findRow(sheet, column, id) {
	if (!/^[\w-]{8,64}$/.test(id) || sheet.getLastRow() < 2) return 0;
	const found = sheet
		.getRange(2, column, sheet.getLastRow() - 1, 1)
		.createTextFinder(id)
		.matchEntireCell(true)
		.findNext();
	return found ? found.getRow() : 0;
}

// A value starting with = + - @ would run as a formula in the sheet.
function clean(value) {
	const text = String(value || '').slice(0, 200);
	return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(body) {
	return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
		ContentService.MimeType.JSON
	);
}

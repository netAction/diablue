// Diablue-Originalgenerator: https://www.diablue.de/wp-content/plugins/presentation-pdf-generator/script-diabetesplan.js?v=2
function stringDivider(str, width) {
	// https://stackoverflow.com/a/14502311/589531
	if (str.length>width) {
		var p=width
		for (;p>0 && str[p]!=' ';p--) {
		}
		if (p>0) {
			var left = str.substring(0, p);
			var right = str.substring(p+1);
			return left + "\n" + stringDivider(right, width, "\n");
		}
	}
	return str;
}

function wraptexts(text, width) {
	// Wrap texts to multiple lines but keep existing line breaks
	if (text === undefined) {
		console.log('Text nicht gegeben, kann nicht auf Breite wrappen:', width);
	}
	text = text.split( "\n" );
	for (var k=0; k<text.length; k++) {
		text[k] = stringDivider( text[k], width );
	}
	text = text.join( "\n" );
	return text;
}

export function slugify(string) {
	// https://medium.com/@mhagemann/the-ultimate-way-to-slugify-a-url-string-in-javascript-b8e4a0d849e1
	const a = 'àáâäæãåāăąçćčđďèéêëēėęěğǵḧîïíīįìłḿñńǹňôöòóœøōõőṕŕřßśšşșťțûüùúūǘůűųẃẍÿýžźż·/_,:;'
	const b = 'aaaaaaaaaacccddeeeeeeeegghiiiiiilmnnnnoooooooooprrsssssttuuuuuuuuuwxyyzzz------'
	const p = new RegExp(a.split('').join('|'), 'g')

	return string.toString().toLowerCase()
	.replace(/\s+/g, '-') // Replace spaces with -
	.replace(p, c => b.charAt(a.indexOf(c))) // Replace special characters
	.replace(/&/g, '-and-') // Replace & with 'and'
	.replace(/[^\w\-]+/g, '') // Remove all non-word characters
	.replace(/\-\-+/g, '-') // Replace multiple - with single -
	.replace(/^-+/, '') // Trim - from start of text
	.replace(/-+$/, '') // Trim - from end of text
}

/**
 * @param {Record<string, string>} customTexts
 * @param {string} einheit
 * @param {string} diabetesplantemplate
 * @returns {import('pdfmake/interfaces').TDocumentDefinitions}
 */
export function originalDefinition(customTexts, einheit, diabetesplantemplate) {
var zielbereich = '';
	zielbereich += 'Vor den Mahlzeiten: ' + customTexts['1-zielbereich-vor'] + ' ' + einheit + "\n";
	zielbereich += 'Nach den Mahlzeiten: ' + customTexts['1-zielbereich-nach'] + ' ' + einheit + "\n\n";
	zielbereich += 'Vor dem Sport mindestens: ' + customTexts['1-zielbereich-sport'] + ' ' + einheit + "\n";
	zielbereich += customTexts['1-zielbereich-sport-text'] + "\n\n";
	zielbereich += 'Vor dem Schwimmen mindestens: ' + customTexts['1-zielbereich-schwimmen'] + ' ' + einheit + "\n";
	zielbereich += customTexts['1-zielbereich-schwimmen-text'] + "\n";

	var docDefinition = {
		// a string or { width: number, height: number }
		pageSize: 'A4',

		// [left, top, right, bottom] or [horizontal, vertical] or just a number for equal margins
		//pageMargins: [0, 26, 0, 0], // bottom aligned
		pageMargins: [45, 60, 45, 0],

		info: {
			title: 'Edukids Diabetesplan',
		},

		defaultStyle: {
			fontSize: 30,
			//bold: true
		},

		content: [
			{
				svg: diabetesplantemplate,
				width: 520
			},
			{
				text: customTexts['1-name-1'],
				absolutePosition: {x:0, y:98},
				alignment: 'right',
				fontSize: 20,
			},
			{
				text: customTexts['1-name-2'],
				absolutePosition: {x:0, y:125},
				alignment: 'right',
				fontSize: 12,
			},
			{
				text: wraptexts( customTexts['1-therapie-1'], 25 ),
				absolutePosition: {x:45, y:260},
				fontSize: 12,
			},
			{
				text: wraptexts( customTexts['1-therapie-2'], 25 ),
				absolutePosition: {x:221, y:260},
				fontSize: 12,
			},
			{
				text: wraptexts( customTexts['1-therapie-3'], 25 ),
				absolutePosition: {x:397, y:260},
				fontSize: 12,
			},
			{
				text: wraptexts( zielbereich, 50 ),
				absolutePosition: {x:45, y:370},
				fontSize: 12,
			},

			{
				text: customTexts['1-unterzucker-grenze'],
				absolutePosition: {x:77, y:637},
				fontSize: 20,
			},
			{
				text: wraptexts( customTexts['1-unterzucker-text'], 23 ),
				absolutePosition: {x:140, y:620},
				fontSize: 12,
			},
			{
				text: customTexts['1-ueberzucker-grenze'],
				absolutePosition: {x:343, y:637},
				fontSize: 20,
			},
			{
				text: wraptexts( customTexts['1-ueberzucker-text'], 23 ),
				absolutePosition: {x:408, y:620},
				fontSize: 12,
			},

			{
				text: wraptexts( customTexts['1-unterschrift-links'], 40 ),
				absolutePosition: {x:45, y:770},
				fontSize: 12,
			},

			{
				text: wraptexts( customTexts['1-unterschrift-rechts'], 40 ),
				absolutePosition: {x:315, y:770},
				fontSize: 12,
			},

		]
	};
	return docDefinition;
}

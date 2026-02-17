const pdf = require('pdf-parse');
console.log('TYPE:', typeof pdf);
console.log('KEYS:', Object.keys(pdf));
if (pdf.default) {
    console.log('DEFAULT TYPE:', typeof pdf.default);
}
if (typeof pdf === 'function') {
    console.log('SUCCESS: pdf is a function');
} else if (pdf.default && typeof pdf.default === 'function') {
    console.log('SUCCESS: pdf.default is a function');
} else {
    console.log('FAILURE: No function found');
}

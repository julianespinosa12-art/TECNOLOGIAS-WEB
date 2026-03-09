const fs = require('fs');
const pdf = require('pdf-parse');

let dataBuffer = fs.readFileSync('Caso_de_Estudio-1.pdf');

pdf(dataBuffer).then(function(data) {
    fs.writeFileSync('caso_estudio_texto.txt', data.text);
    console.log("Texto extraído a caso_estudio_texto.txt");
}).catch(err => {
    console.error("Error al procesar PDF:", err);
});
